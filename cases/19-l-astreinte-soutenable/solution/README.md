# Solution de la case 19

La charte complète est dans `CHARTE-ASTREINTE.md`, le planning d'exemple dans `../planning.exemple.csv`.

## Ce que Nico a répondu à Hubert

> Joignable à Noël, oui, mais pas « au cas où ». Je te propose qu'on écrive qui est de garde, quand, et ce que ça couvre. Pour le 24 et le 25, je voudrais un prestataire avec nos runbooks : j'ai passé 23 week-ends cette année le téléphone dans la poche, et je voudrais passer Noël avec ma famille. Ça coûte moins qu'une journée de boutique fermée pendant le rush.

## Pourquoi ça a marché

- **Nico a apporté un chiffre**, 23 week-ends, et pas une plainte.
- **Il a parlé du risque pour Hubert** : un seul nom sur l'astreinte, c'est un bus factor de 1 (case 06). Et une astreinte non écrite ni compensée, c'est aussi un risque juridique pour l'employeur.
- **Il a proposé un coût à comparer** : un prestataire quelques jours par an, contre une boutique fermée pendant le rush.
- **Il a accepté du « au mieux »** pour le reste de l'année. Tout ne doit pas être couvert 24h/24 : ce qui compte, c'est que ce soit écrit et accepté.

## Les chiffres qui comptent

- Le nombre d'alertes critiques sur 30 jours (requête du README).
- Le nombre de nuits réveillées par mois.
- La durée des interventions, pour la compensation.
- Le nombre d'alertes qui ont réveillé pour rien. L'objectif : zéro.

Depuis la case 16, une nuit normale ne déclenche aucun message. C'est ce qui rend l'astreinte tenable : on ne partage pas un planning où le téléphone sonne trois fois par nuit.

## Les pièges

- **L'astreinte implicite.** Si personne ne l'a écrite, elle n'existe pas pour la paie, mais elle existe pour celui qui la fait. Le jour où il part, elle disparaît avec lui.
- **Le planning à une seule ligne.** Un seul nom, c'est le bus factor de la case 06. Même à une personne, prévois qui prend le relais pendant tes congés.
- **Couvrir 24h/24 ce qui ne le mérite pas.** Une boutique de quiches peut fermer un dimanche à 3h du matin. Une chambre de compensation bancaire, non. Le niveau de couverture se décide avec le métier.
- **Le prestataire sans les runbooks.** Il ne connaît pas ton système. Sans runbook à jour, il appellera Nico, et l'astreinte n'aura servi à rien.
- **Oublier le repos après une nuit d'intervention.** Un admin qui a réparé la boutique de 2h à 4h ne doit pas faire une mise en prod à 9h.
