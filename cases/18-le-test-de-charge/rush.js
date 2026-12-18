// Case 18 : le test de charge de la boutique avec k6.
//
// Deux profils :
//   PROFIL=rush     (défaut) le dimanche de la newsletter, avec une marge de x3
//   PROFIL=rupture  on monte jusqu'à ce que ça casse, pour connaître le plafond
//
// Lancement (sur la VM de test, JAMAIS sur la prod) :
//   docker run --rm -i --network host -e BASE_URL=http://127.0.0.1:8000 \
//     -v "$PWD:/scripts" grafana/k6:2.4.0 run /scripts/rush.js
//
// Le script crée de vraies commandes : lance-le sur une copie de la base.

import http from "k6/http";
import { check, sleep } from "k6";
import exec from "k6/execution";

const BASE_URL = __ENV.BASE_URL || "http://127.0.0.1:8000";
const PROFIL = __ENV.PROFIL || "rush";
const PALIERS = 10;

// Le calcul de Nico pour le dimanche 20 (voir le README) :
// 4 000 abonnés, 25 % qui ouvrent dans la première demi-heure = 1 000 visiteurs en 30 min.
// Avec un pic à 5 fois la moyenne, ça fait environ 3 visiteurs par seconde.
// On teste à 3 fois ce pic : 9 visiteurs par seconde, pendant 5 minutes.
const profils = {
  rush: {
    executor: "ramping-arrival-rate",
    startRate: 1,
    timeUnit: "1s",
    preAllocatedVUs: 50,
    maxVUs: 300,
    stages: [
      { target: 9, duration: "1m" }, // la newsletter part, les clients arrivent
      { target: 9, duration: "5m" }, // le pic tient 5 minutes
      { target: 0, duration: "30s" },
    ],
  },
  // En mode rupture, on monte par paliers d'une minute : 100, 200, ... 1 000 visiteurs par seconde.
  // Les visiteurs ne prennent plus le temps de lire (pas de pause) : on teste le serveur,
  // pas le comportement humain. Sinon, c'est k6 qui manque de visiteurs virtuels
  // avant que la boutique ne cède (c'est arrivé à Nico).
  rupture: {
    executor: "ramping-arrival-rate",
    startRate: 10,
    timeUnit: "1s",
    preAllocatedVUs: 100,
    maxVUs: 1500,
    stages: Array.from({ length: PALIERS }, (_, i) => [
      { target: (i + 1) * 100, duration: "5s" },
      { target: (i + 1) * 100, duration: "55s" },
    ]).flat(),
  },
};

function seuilsParPalier() {
  const seuils = {};
  for (let i = 1; i <= PALIERS; i++) {
    const p = String(i * 100).padStart(4, "0");
    seuils[`http_req_failed{palier:${p}}`] = ["rate<0.01"];
    seuils[`http_req_duration{palier:${p}}`] = ["p(95)<500"];
  }
  return seuils;
}

// Le palier en cours (100, 200...), calculé à partir du temps écoulé.
function palierEnCours() {
  const minute = Math.floor(exec.instance.currentTestRunDuration / 60000);
  return String(Math.min(minute + 1, PALIERS) * 100).padStart(4, "0");
}

export const options = {
  scenarios: { clients: profils[PROFIL] },

  // Ce que la boutique doit tenir. Si un seuil est franchi, k6 sort en erreur.
  thresholds: {
    // Moins de 1 % de requêtes en erreur.
    http_req_failed: ["rate<0.01"],
    // 95 % des pages en moins de 500 ms.
    http_req_duration: ["p(95)<500"],
    // Et les commandes, ce qui rapporte, en moins d'1 s.
    "http_req_duration{etape:commande}": ["p(95)<1000"],
    // En mode rupture, les mêmes seuils minute par minute : une moyenne sur tout le test
    // cache le moment où ça casse. C'est ce tableau qui donne le plafond.
    ...(PROFIL === "rupture" ? seuilsParPalier() : {}),
  },
};

const entetes = { headers: { "Content-Type": "application/json" } };

// Pause « humaine » en mode rush, aucune pause en mode rupture.
function pause(min, max) {
  if (PROFIL === "rush") sleep(Math.random() * (max - min) + min);
}

// Un visiteur : il arrive sur la boutique, regarde le catalogue,
// et 1 fois sur 5, il commande.
export default function () {
  const accueil = http.get(`${BASE_URL}/`, { tags: { etape: "accueil", palier: palierEnCours() } });
  check(accueil, { "accueil en 200": (r) => r.status === 200 });
  pause(1, 3);

  const catalogue = http.get(`${BASE_URL}/api/produits`, { tags: { etape: "catalogue", palier: palierEnCours() } });
  const ok = check(catalogue, { "catalogue en 200": (r) => r.status === 200 });
  if (!ok) return;
  pause(2, 5);

  if (Math.random() < 0.2) {
    const produits = catalogue.json();
    const choix = produits[Math.floor(Math.random() * produits.length)];
    const commande = http.post(
      `${BASE_URL}/api/commandes`,
      JSON.stringify({ produit_id: choix.id, quantite: Math.ceil(Math.random() * 3) }),
      { ...entetes, tags: { etape: "commande", palier: palierEnCours() } },
    );
    check(commande, { "commande enregistrée": (r) => r.status === 201 });
  }
}
