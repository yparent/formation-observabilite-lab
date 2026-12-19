#!/usr/bin/env bash
# Case 19 : affiche qui est d'astreinte maintenant (ou à une date donnée).
#
# Usage : bash qui-est-d-astreinte.sh [planning.csv] ["AAAA-MM-JJ HH:MM"]
# Sortie : la personne, son téléphone et la remarque. Code de sortie 1 si personne n'est d'astreinte.
#
# À mettre en première ligne du runbook (case 06) : la première question pendant un incident,
# c'est « qui j'appelle ? ».
set -euo pipefail

PLANNING="${1:-planning.csv}"
QUAND="${2:-$(TZ=Europe/Paris date '+%Y-%m-%d %H:%M')}"

if [[ ! -r "$PLANNING" ]]; then
  echo "Planning introuvable : $PLANNING" >&2
  exit 2
fi

if ! [[ "$QUAND" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}\ [0-9]{2}:[0-9]{2}$ ]]; then
  echo "Date invalide : '$QUAND' (format attendu AAAA-MM-JJ HH:MM)" >&2
  exit 2
fi

trouve=0
# Les dates au format AAAA-MM-JJ HH:MM se comparent comme du texte.
while IFS=';' read -r debut fin qui tel remarque; do
  [[ -z "$debut" || "$debut" == \#* ]] && continue
  if [[ ! "$QUAND" < "$debut" && "$QUAND" < "$fin" ]]; then
    echo "Le $QUAND, d'astreinte : $qui ($tel)${remarque:+ : $remarque}"
    trouve=1
  fi
done < "$PLANNING"

if [[ $trouve -eq 0 ]]; then
  echo "Le $QUAND : personne d'astreinte. Pas d'intervention avant la prochaine plage ouvrée." >&2
  exit 1
fi
