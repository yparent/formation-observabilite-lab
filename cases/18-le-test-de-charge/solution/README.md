# Solution de la case 18

Les deux résumés k6 complets sont dans `resultats-rush.txt` et `resultats-rupture.txt`. Ils viennent d'un vrai test, sur une petite machine de 2 processeurs, avec k6 et la boutique sur la même machine. Tes chiffres seront différents : c'est l'ordre de grandeur qui compte.

## Le test « rush » : 9 visiteurs par seconde pendant 5 minutes

| Seuil | Objectif | Mesuré |
| --- | --- | --- |
| Requêtes en erreur | moins de 1 % | 0 % (0 sur 6 878) |
| Temps de réponse, 95 % des pages | moins de 500 ms | 2,25 ms |
| Temps de réponse, 95 % des commandes | moins de 1 s | 3,29 ms |

626 commandes passées en 6 minutes 30. La boutique ne remarque même pas le dimanche de Kévin, marge comprise.

## Le test « rupture » : de 100 à 1 000 visiteurs par seconde

| Palier (visiteurs/s) | Erreurs | 95 % des pages en moins de |
| --- | --- | --- |
| 100 | 0 % | 1,4 ms |
| 200 | 0 % | 1,5 ms |
| 300 | 0 % | 2,1 ms |
| 400 | 0 % | 4,2 ms |
| 500 | 0 % | 9,2 ms |
| 600 | 0,56 % | 219 ms |
| **700** | **1,50 %** ✗ | 494 ms |
| 800 | 1,23 % ✗ | 461 ms |
| 900 | 1,30 % ✗ | 437 ms |
| 1 000 | 0,55 % | 425 ms |

Le plafond est entre 500 et 600 visiteurs par seconde sans pause, soit environ 1 250 requêtes par seconde. À partir de 600, le nombre de requêtes traitées par minute n'augmente plus : la boutique est saturée, les nouvelles connexions attendent puis échouent.

Le palier 1 000 a l'air meilleur que le 700 : ne t'y fie pas. k6 avait atteint ses 1 500 visiteurs virtuels et n'arrivait plus à envoyer toute la charge demandée.

## Ce que ça donne pour dimanche

- Charge estimée au pic : 3 visiteurs par seconde.
- Plafond mesuré : plus de 500 visiteurs par seconde.
- Marge : plus de 150 fois.

## La réponse de Nico à Kévin

> Ça tient. J'ai simulé trois fois ton pic de dimanche pendant 5 minutes : zéro erreur, réponses en 2 ms. La boutique ne commence à souffrir qu'au-delà de 150 fois ce qu'on attend. Si un jour tu passes au JT de 20h, on en reparle.

## Ce que Nico a appris

- **Le risque de dimanche n'est pas la charge.** C'est un bug dans la promo, un disque plein, un robot comme celui de la case 17. Le test de charge a surtout servi à arrêter de s'inquiéter du mauvais sujet.
- **Le premier test « rupture » n'a rien cassé.** Avec des pauses de lecture, k6 a manqué de visiteurs virtuels (« Insufficient VUs ») avant que la boutique ne cède. Nico a enlevé les pauses en mode rupture.
- **Le deuxième test « rupture » a tout validé à tort.** Les seuils calculés sur tout le test affichaient 0,41 % d'erreurs, donc ✓, alors que les quatre dernières minutes étaient en échec. D'où les seuils par palier dans la version finale.
- **La limite vient du serveur Python intégré**, qui traite les requêtes sur un seul cœur et garde peu de connexions en attente. Pour aller au-delà, il faudrait un vrai serveur d'application. Ce n'est pas un problème à régler avant 2027.

## Les pièges

- **Tester la prod.** Même « juste 5 minutes ». Le test de rupture a fait échouer des connexions pendant 5 minutes : en prod, ce sont 5 minutes de vraies commandes perdues.
- **Oublier que le test écrit.** 626 commandes de test en 6 minutes. Sur une base de prod, c'est autant de fausses commandes à préparer.
- **Croire au chiffre exact.** Le plafond dépend de la machine, de l'emplacement de k6, du réseau. Ce qui compte : 3 contre 500.
- **Tester une seule page.** Le scénario enchaîne accueil, catalogue et commande, comme un vrai client. Tester seulement la page d'accueil aurait donné un plafond beaucoup trop optimiste.
