# VoxLab — Animation Audio Studio

Application web responsive dédiée au travail audio et aux dialogues de vidéos animées.

## Aperçu v0.1
- Interface sombre, responsive, pensée pour mobile et ordinateur.
- Prévisualisation vidéo locale dans le navigateur.
- Sélecteur de pays avec 50 options de localisation.
- Gestion manuelle de personnages, couleurs et noms.
- Zone de transcription et choix des langues.
- Présentation des pistes musique, effets sonores et dialogues.
- Serveur Express et route de santé /api/health.

## Lancer
```bash
npm install
npm start
```
Puis ouvrir http://localhost:3000.

## État technique honnête
Cette première version constitue la base de l'interface. La séparation IA des voix, la reconnaissance des locuteurs, la détection des noms de personnages, la transcription automatique, la traduction automatique, la synchronisation des sous-titres, la sauvegarde de projets et l'export ne sont pas encore connectés. L'application ne doit pas prétendre avoir analysé une vidéo tant que ces moteurs ne sont pas installés.

## Feuille de route
1. Analyse des médias et détection de langue.
2. Transcription horodatée et diarisation des locuteurs.
3. Profils de personnages confirmés par l'utilisateur.
4. Séparation vocale et traitement distinct des effets sonores.
5. Traductions, sous-titres et éditeur de timeline.
6. Mixage et export.
7. Mini-jeux avec extraits animés disposant des droits nécessaires.

Les vidéos importées dans l'aperçu restent locales au navigateur.
