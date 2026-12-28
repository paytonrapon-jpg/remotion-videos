# Vidéo du matin : design Remotion

Procédure suivie par la tâche planifiée « Vidéo Nath Claude du matin » une fois la vidéo HeyGen
terminée. Modèle à copier : `src/talking/jour-brief.ts` (ou `jour-bilan.ts`, `jour-recycle.ts`,
`jour-bio.ts`).

## 1. Préparer le projet

```bash
npm install
pip install faster-whisper   # si `python3 -c "import faster_whisper"` échoue
```

## 2. Télécharger la vidéo SANS sous-titres HeyGen

Prendre `video_url` (et non `captioned_video_url`) : Remotion ajoute ses propres sous-titres.

```bash
curl -sS "<video_url>" -o public/jour-<sujet>.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 public/jour-<sujet>.mp4
```

`public/*.mp4` n'est pas versionné : c'est normal.

## 3. Transcrire mot par mot

```bash
python3 scripts/transcribe.py public/jour-<sujet>.mp4 src/talking/jour-<sujet>-words.json
```

Corriger dans le JSON les mots mal reconnus en les comparant au script envoyé à HeyGen
(ex. « astucie à » → « astuce IA », « prône » → « prompt », « poste » → « post »), et mettre le
MOT-CLÉ de l'appel à l'action en majuscules.

## 4. Écrire `src/talking/jour-<sujet>.ts`

Copier un modèle et adapter, en se calant sur les temps du JSON (en secondes) :

- `title` (0,1 s → fin de la 1re phrase) : l'accroche en 2-3 lignes courtes, `highlight` = ligne en orange.
- `chips` / `illustration` / `keyword` : une carte par idée du problème et du bénéfice, sans
  chevauchement. Icônes disponibles : voir `IllustrationName` dans `src/talking/types.ts`.
- `screen` : l'écran Claude pendant que Nath dicte le prompt. `start` = juste avant la dictée ;
  `typing` = morceaux du prompt avec des temps RELATIFS au début de l'écran, calés sur la voix ;
  `sendAt` juste après la fin de la dictée ; `response` = courte réponse d'exemple générique
  (pas de faits inventés). Mettre la plage de dictée dans `dictation` pour masquer les sous-titres.
- Dernière carte : `illustration` `comment-heart` avec « Écris « MOT-CLÉ » en commentaire »,
  jusqu'à la fin de la vidéo.
- `durationInSeconds` = durée ffprobe ; `handle: "@taliaroyales"` (incrusté en haut, masqué
  pendant l'écran Claude).

Ajouter la composition dans `src/Root.tsx` (id `Jour<Sujet>`, même bloc que `JourBrief`), puis
`npx tsc --noEmit`.

## 5. Vérifier puis rendre

```bash
npx remotion still Jour<Sujet> /tmp/check.png --frame=30 --scale=0.33   # regarder aussi une image pendant l'écran
npx remotion render Jour<Sujet> out/jour-<sujet>-hd.mp4
```

## 6. Version légère pour l'iPhone (≈ 5 Mo)

```bash
ffmpeg -y -i out/jour-<sujet>-hd.mp4 -vf scale=720:1280 -c:v libx264 -profile:v main -level 3.1 \
  -pix_fmt yuv420p -preset medium -crf 26 -c:a aac -b:a 128k -movflags +faststart \
  claude-jour-AAAA-MM-JJ-<sujet>.mp4
```

C'est ce fichier léger qu'on envoie avec SendUserFile.

## 7. Sauvegarder

Commit de `src/talking/jour-<sujet>.ts`, du JSON des mots et de `src/Root.tsx` sur `main`, puis push.
