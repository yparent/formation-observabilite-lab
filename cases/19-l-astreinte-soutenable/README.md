# Case 19 · L'astreinte soutenable

Durée : 30 minutes. Presque pas de terminal.

## L'histoire

Samedi matin, Hubert, en passant :

> Nico, tu restes joignable à Noël, hein ? Au cas où.

Nico ouvre son agenda de l'année. 23 week-ends sur 52, il a gardé le téléphone dans la poche « au cas où ». Personne ne lui a jamais demandé officiellement. Personne ne l'a jamais payé pour ça. C'est arrivé tout seul, parce qu'il était le seul à savoir.

Ça a un nom : une astreinte. Et celle de Nico n'existe nulle part, sauf dans sa tête.

## Le défi

Transformer le « au cas où » en un engagement écrit, que Nico peut tenir et qu'Hubert a validé :

1. **Mesurer** ce que l'astreinte coûte vraiment.
2. **Réduire** ce qui doit réveiller quelqu'un.
3. **Partager** : Nico ne peut pas être le seul nom du planning.
4. **Écrire** la charte, une page, signée par les deux.

## Les étapes

1. **Mesure** (5 min). Combien de messages t'ont été envoyés ces 30 derniers jours ? Dans Prometheus (cases 14 et 16), Alertmanager compte ses envois :

   ```promql
   increase(alertmanager_notifications_total{integration="telegram"}[30d])
   ```

   Et combien de temps chaque alerte critique est restée active, en minutes :

   ```promql
   sum by (alertname) (
     count_over_time(ALERTS{alertstate="firing", gravite="critique"}[30d])
   ) * 15 / 60
   ```

   (15 secondes entre deux évaluations, d'où le `* 15 / 60`.) Puis compte, honnêtement, les week-ends où tu as gardé ton ordinateur avec toi.

2. **Réduis** (5 min). Relis les routes Alertmanager de la case 16. Chaque alerte qui réveille doit répondre « oui » à : « si personne ne fait rien avant demain 8h, on perd de l'argent ou des clients ? ». Les autres attendent le matin.

3. **Partage** (10 min). Trois façons, pour une équipe d'une personne :
   - **L'astreinte « au mieux », écrite.** Hors heures ouvrées, Nico intervient s'il peut, sans engagement. Hubert l'accepte noir sur blanc, avec ce que ça veut dire : une panne le samedi soir peut durer jusqu'au lundi.
   - **Un niveau 1 en interne.** Josiane sait redémarrer la boutique avec le runbook de la case 06. Elle traite ce qui est écrit, et appelle Nico pour le reste.
   - **Un prestataire pour les week-ends et les congés**, avec accès limité et les runbooks. C'est ce qu'ont choisi Hubert et Nico pour Noël.

4. **Écris la charte** (10 min). Le modèle est dans `CHARTE-ASTREINTE.modele.md`. Le planning est un simple fichier CSV, et `qui-est-d-astreinte.sh` répond à la première question de tout incident :

   ```bash
   cp planning.exemple.csv planning.csv     # puis mets tes vrais créneaux
   bash qui-est-d-astreinte.sh planning.csv
   bash qui-est-d-astreinte.sh planning.csv "2026-12-25 03:00"
   ```

## Ce que dit le droit (en France, pour un salarié)

Je ne suis pas juriste, et ta convention collective peut prévoir mieux. Les bases du Code du travail :

- L'astreinte, c'est être joignable et prêt à intervenir, sans être à son poste. **Elle doit être compensée, en argent ou en repos** (article L3121-9).
- **Le temps d'intervention, trajet compris, est du temps de travail effectif.** Il se paie comme tel.
- Le planning doit être communiqué à l'avance : **15 jours** en principe, un jour franc en cas de circonstances exceptionnelles, sauf accord collectif qui prévoit autre chose.
- Une astreinte avec des contraintes trop fortes (répondre en 5 minutes, ne pas pouvoir quitter son domicile) peut être requalifiée en temps de travail.

Un « au cas où » non écrit, non compensé et sans planning ne coche aucune de ces cases. Pour Hubert, c'est aussi un risque juridique.

## L'IA en renfort

L'IA aide bien à rédiger la charte :

```
Je suis le seul admin d'une PME de 12 personnes (boutique en ligne).
Aide-moi à rédiger une charte d'astreinte d'une page : plages couvertes,
délais de réponse, ce qui est couvert ou non, escalade, compensation,
règles de repos après une intervention de nuit.
Pose-moi d'abord les questions dont tu as besoin.
```

Les limites :

- Elle ne connaît pas ta convention collective. Pour la compensation, vérifie avec la personne qui fait la paie, ou un juriste.
- Elle écrira une charte « idéale », avec trois niveaux d'escalade et une équipe de six. Ramène-la à ta réalité : qui existe vraiment pour décrocher ?

## Pour aller plus loin

- Le chapitre « Being On-Call » du livre Site Reliability Engineering de Google, gratuit sur sre.google. L'idée centrale : une astreinte doit laisser le temps de traiter chaque incident correctement, post-mortem compris, sinon elle use les gens.
- Demain, case 20 : la case votée par vous.

La solution est dans `solution/`.
