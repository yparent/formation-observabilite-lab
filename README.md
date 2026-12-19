# Sortir de la salle serveur

25 cases, du 1er au 25 décembre 2026, pour passer d'admin sys à leader tech DevOps.
Chaque jour : un problème concret, un défi de 15 à 30 minutes, un coup de main de l'IA avec ses limites, et une leçon de leadership.

Le calendrier de l'Avent de Yohan Parent, publié chaque jour à 18h sur LinkedIn avec le hashtag `#SortirDeLaSalleServeur`.

## L'histoire

Nico est le seul sysadmin de Quiche & Clic, une PME nancéienne (fictive) qui vend des quiches lorraines en ligne, livrées en 24h.

Au Black Friday, à 9h04, la boutique tombe. Nico met 3 heures à trouver pourquoi, parce que personne, même pas lui, ne sait vraiment ce qui tourne.

Hubert, le patron, est clair : Noël, c'est 40 % du chiffre. Si ça retombe le 24, on ferme.

Nico a 25 jours pour que le rush passe sans lui. Et pour devenir le leader tech de la boîte.

Les personnages :

| Personnage | Rôle |
| --- | --- |
| Nico | Seul sysadmin, 8 ans de maison. Il sait tout, rien n'est écrit. |
| Hubert | Le patron. Veut des nouveautés en prod le 20 décembre. |
| Josiane | Comptable. Voit les problèmes avant le monitoring. |
| Kévin | Commercial. Lance des emailings sans prévenir. |
| QUICHE-PROD-01 | Le serveur qui fait tout. 1 400 jours d'uptime. Personne n'ose le redémarrer. |

## Comment participer

1. Prépare ton terrain de jeu : voir [PREREQUIS.md](PREREQUIS.md). Jamais sur une prod qui n'est pas la tienne.
2. Chaque soir à 18h, une nouvelle case s'ouvre ici et sur LinkedIn.
3. Fais le défi. Chaque case a un critère de réussite vérifiable.
4. Poste ta case réussie sur LinkedIn avec `#SortirDeLaSalleServeur`. Une capture, une phrase sur ce que tu as appris.
5. Une question, un blocage ? Ouvre une Discussion dans ce dépôt.

Les solutions de référence sont dans un dossier `solution/` de chaque case. Essaie avant de regarder.

La boutique fictive que tu déploies au fil des cases est dans [quiche-app/](quiche-app/).

## Le calendrier

| Case | Date | Défi | Statut |
| --- | --- | --- | --- |
| 01 | mar. 1er déc. | [La carte de ce qui tourne](cases/01-la-carte/) | Ouverte |
| 02 | mer. 2 déc. | [Tout dans Git](cases/02-tout-dans-git/) | Ouverte |
| 03 | jeu. 3 déc. | [Le script qu'on ose relancer](cases/03-script-idempotent/) | Ouverte |
| 04 | ven. 4 déc. | [Brûler le post-it (SSH propre)](cases/04-bruler-le-post-it/) | Ouverte |
| 05 | sam. 5 déc. | [La sauvegarde qui prouve](cases/05-la-sauvegarde-qui-prouve/) | Ouverte |
| 06 | dim. 6 déc. | [Le bus factor](cases/06-le-bus-factor/) | Ouverte |
| 07 | lun. 7 déc. | [Le playbook](cases/07-le-playbook/) | Ouverte |
| 08 | mar. 8 déc. | [Sortir les secrets de Git](cases/08-sortir-les-secrets/) | Ouverte |
| 09 | mer. 9 déc. | [Une image qui ne fait pas honte](cases/09-une-image-propre/) | Ouverte |
| 10 | jeu. 10 déc. | [Le pipeline](cases/10-le-pipeline/) | Ouverte |
| 11 | ven. 11 déc. | [L'infra en code](cases/11-infra-en-code/) | Ouverte |
| 12 | sam. 12 déc. | [Savoir dire non](cases/12-savoir-dire-non/) | Ouverte |
| 13 | dim. 13 déc. | [Le post-mortem sans coupable](cases/13-post-mortem-sans-coupable/) | Ouverte |
| 14 | lun. 14 déc. | [Voir avant Josiane](cases/14-voir-avant-josiane/) | Ouverte |
| 15 | mar. 15 déc. | [Le dashboard que le patron comprend](cases/15-le-dashboard-du-patron/) | Ouverte |
| 16 | mer. 16 déc. | [L'alerte qui ne réveille pas pour rien](cases/16-l-alerte-qui-ne-reveille-pas/) | Ouverte |
| 17 | jeu. 17 déc. | [Tous les logs, une seule fenêtre](cases/17-tous-les-logs/) | Ouverte |
| 18 | ven. 18 déc. | [Trouver le plafond avant les clients](cases/18-le-test-de-charge/) | Ouverte |
| 19 | sam. 19 déc. | [L'astreinte soutenable](cases/19-l-astreinte-soutenable/) | Ouverte |
| 20 | dim. 20 déc. | La case votée par la communauté (vote en cours : A Vault/OpenBao, B Caddy, C WireGuard) | 20 déc. à 18h |
| 21 | lun. 21 déc. | Faut-il Kubernetes ? | 21 déc. à 18h |
| 22 | mar. 22 déc. | La prod qui se déploie sans toi | 22 déc. à 18h |
| 23 | mer. 23 déc. | L'IA de garde, en laisse | 23 déc. à 18h |
| 24 | jeu. 24 déc. | Le rush, et les 5 chiffres qui le prouvent | 24 déc. à 18h |
| 25 | ven. 25 déc. | Nico, leader tech | 25 déc. à 18h |

## L'auteur

Yohan Parent, architecte cloud et formateur DevOps à Nancy. 15 ans d'infra, de Kubernetes et d'IA.
Retrouve les cases chaque soir sur LinkedIn.

## Licence

MIT. Utilise, adapte, partage. Une mention fait toujours plaisir.
