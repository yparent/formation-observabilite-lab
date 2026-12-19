# Charte d'astreinte : Quiche & Clic

Validée par Hubert (gérant) et Nico (technique), le 19 décembre 2026.

## 1. Ce qui est couvert

- Les alertes critiques de la boutique en ligne (case 16) : boutique en panne, aucune commande pendant les heures d'ouverture, disque plein dans moins de 24 h, serveur injoignable.
- Ce qui n'est PAS couvert : les demandes de Kévin, les imprimantes, les mots de passe oubliés, les avertissements (ils attendent le matin).

## 2. Quand

| Plage | Couverture | Délai de réponse |
| --- | --- | --- |
| Lundi au vendredi, 8h-18h | normale | 30 min |
| Soirs de semaine, 18h-22h | au mieux, sans engagement | aucun |
| Nuits 22h-8h | aucune, sauf alerte critique pendant une période d'astreinte | 1 h |
| Week-ends de décembre (rush) | astreinte, selon le planning | 1 h |
| Autres week-ends | au mieux, sans engagement | aucun |
| Congés de Nico, Noël et Nouvel An | prestataire, selon le planning | 1 h |

« Au mieux » veut dire : Nico intervient s'il est disponible. Hubert accepte qu'une panne un samedi soir hors décembre puisse durer jusqu'au lundi matin. C'est écrit, donc ce n'est plus une surprise.

## 3. Qui

- Le planning est dans `planning.csv`, à côté des runbooks, publié au moins 15 jours à l'avance. Exception pour ce premier planning de décembre : décidé avec Nico le 19, il l'a accepté.
- Niveau 1 : Josiane, pendant les heures de bureau seulement. Elle suit le runbook « Redémarrer la boutique » (case 06) et appelle Nico si ça ne suffit pas.
- Niveau 2 : Nico, ou le prestataire selon le planning.
- Le prestataire a un compte SSH à son nom, les runbooks, les tableaux de bord, et pas les secrets de paiement.
- Si personne ne répond au bout de 30 minutes : Hubert est prévenu et décide d'afficher le message « Boutique en maintenance ».

## 4. Compensation

- Période d'astreinte de Nico : compensation définie avec l'expert-comptable, selon la convention collective.
- Intervention : payée comme du temps de travail, trajet compris.
- Après une intervention entre 22h et 6h : Nico ne reprend pas avant 11 heures de repos.

## 5. Garde-fous

- Plus de 2 nuits réveillées dans le même mois : point avec Hubert, post-mortem sur les alertes en cause.
- Chaque alerte qui a réveillé quelqu'un pour rien est corrigée ou supprimée dans la semaine.
- Hors astreinte : pas d'appel d'Hubert ni de Kévin. Un message peut attendre le lundi.

## 6. Revue

- Fin mars 2027, avec les chiffres de Prometheus : alertes critiques, réveils, durée des interventions.
