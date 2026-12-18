# Case 18 · Trouver le plafond avant les clients

Durée : 30 minutes (dont 20 où k6 travaille pendant que tu regardes).

## L'histoire

Vendredi matin, Kévin passe la tête dans le bureau :

> Au fait, la newsletter Quiche XXL part dimanche à 10h. 4 000 abonnés. Ça va tenir, hein ?

Hubert regarde Nico. Nico n'en sait rien. Il n'a jamais mesuré combien de clients la boutique encaisse. Personne ne l'a jamais fait, en fait.

La réponse honnête, ce soir, c'est « je ne sais pas ». L'objectif, c'est de pouvoir répondre avec un chiffre avant dimanche.

## Le défi

1. **Estimer la charge de dimanche**, sur une feuille de papier.
2. **La rejouer avec k6** sur la VM de test, avec une marge.
3. **Chercher le plafond** : monter jusqu'à ce que ça casse, pour savoir à quelle distance on est du mur.

## Règle numéro un

On ne fait jamais un test de charge sur la production. Et chez Quiche & Clic, la politique de gel de la case 12 commence ce soir à 18h.

Le test se fait sur la VM de test, avec une copie de la base : le script crée de vraies commandes.

## Les étapes

1. **Fais le calcul de dimanche** (5 min). Celui de Nico :

   | | |
   | --- | --- |
   | Abonnés | 4 000 |
   | Qui ouvrent dans la première demi-heure (hypothèse) | 25 %, soit 1 000 visiteurs |
   | Moyenne sur 30 min | 1 000 / 1 800 s, environ 0,6 visiteur/s |
   | Pic (hypothèse : 5 fois la moyenne) | environ 3 visiteurs/s |
   | Marge de sécurité | x3, soit 9 visiteurs/s |

   Les deux hypothèses sont discutables. Le but n'est pas d'avoir le bon chiffre, c'est d'avoir un ordre de grandeur et de le dire.

2. **Lance le test « rush »** (7 min). Le script `rush.js` simule des visiteurs qui arrivent sur la boutique, regardent le catalogue, et commandent une fois sur cinq, avec des pauses de lecture comme un humain.

   ```bash
   cd cases/18-le-test-de-charge
   docker run --rm -i --network host -e BASE_URL=http://127.0.0.1:8000 \
     -v "$PWD:/scripts" grafana/k6:2.4.0 run /scripts/rush.js
   ```

   À la fin, k6 affiche les seuils : chaque ligne avec ✓ est tenue.

3. **Regarde tes tableaux de bord pendant le test.** Grafana (cases 14 à 17) : CPU, commandes par heure, journal de la boutique. C'est l'occasion de voir s'ils montrent vraiment quelque chose quand la boutique travaille.

4. **Lance le test « rupture »** (11 min). Il monte par paliers d'une minute, de 100 à 1 000 visiteurs par seconde, sans pause de lecture.

   ```bash
   docker run --rm -i --network host -e BASE_URL=http://127.0.0.1:8000 -e PROFIL=rupture \
     -v "$PWD:/scripts" grafana/k6:2.4.0 run /scripts/rush.js
   ```

   Dans le résumé, les seuils sont affichés palier par palier (`palier:0100`, `palier:0200`...). Le premier palier avec un ✗, c'est ton plafond.

5. **Écris la réponse à Kévin**, en une phrase, avec un chiffre.

## Lire les résultats sans se tromper

- **Les moyennes mentent.** Sur un test qui monte jusqu'à la rupture, le taux d'erreur global peut rester sous 1 % alors que les deux dernières minutes sont catastrophiques. C'est pour ça que le profil rupture découpe les seuils par palier.
- **Le p95 compte plus que la moyenne.** « 95 % des pages en moins de 500 ms » parle des clients qui attendent. La moyenne cache ceux qui partent.
- **k6 peut caler avant la boutique.** Avec des pauses de lecture, chaque visiteur virtuel occupe k6 pendant plusieurs secondes. Si tu vois « Insufficient VUs », c'est k6 qui a atteint sa limite, pas ta boutique.
- **k6 sur la même machine fausse un peu le résultat.** Il prend du CPU à la boutique. Pour un ordre de grandeur, c'est suffisant. Pour un chiffre précis, lance k6 depuis une autre machine.

## L'IA en renfort

L'IA est bonne pour écrire un scénario k6 à partir d'une description :

```
Écris un script k6 (version 2) qui simule un visiteur :
il charge la page d'accueil, attend 1 à 3 s, charge /api/produits,
attend 2 à 5 s, et une fois sur cinq poste une commande en JSON.
Exécuteur ramping-arrival-rate, seuils sur le p95 et le taux d'erreur.
```

Les limites :

- Elle écrit souvent pour k6 0.x : vieilles options, modules expérimentaux disparus. Lance le script, k6 te dira tout de suite ce qui n'existe plus.
- Elle n'a aucune idée de ton trafic réel. Les hypothèses du calcul (taux d'ouverture, pic), c'est ton travail, et c'est la partie qui compte.

## Pour aller plus loin

- Lance le test « rush » pendant que Grafana est ouvert sur le tableau d'Hubert : le panneau « Dernière commande » doit rester vert, et les commandes par heure doivent grimper.
- Garde `rush.js` dans le pipeline (case 10) : un test court à chaque version empêche de découvrir une lenteur le jour J.
- Demain, case 19 : l'astreinte. Nico ne peut pas être de garde tous les week-ends jusqu'à sa retraite.

La solution est dans `solution/`.
