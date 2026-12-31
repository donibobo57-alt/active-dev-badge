# VoxLab — Animation Audio Studio

Application web responsive dédiée au travail audio et aux dialogues de vidéos animées.

## Aperçu v0.1
- Interface sombre responsive, mobile et ordinateur.
- Prévisualisation vidéo locale dans le navigateur.
- Sélecteur de pays au premier lancement avec 50 pays.
- 50 langues proposées comme langues cibles de traduction.
- Gestion manuelle des personnages et couleurs.
- Zone de transcription et choix de langues.
- Présentation des pistes musique, effets sonores et dialogues.
- Serveur Express et route /api/health.

## Lancer
```bash
npm install
npm start
```
Ouvrir http://localhost:3000.

## État technique
Cette version est une base d'interface. La séparation IA des voix, la reconnaissance des locuteurs, la détection des noms, la transcription et traduction automatiques, la synchronisation des sous-titres, la sauvegarde et l'export ne sont pas encore connectés. Ne pas présenter ces fonctions comme opérationnelles avant intégration et tests.

## Étapes suivantes
1. Analyse média et détection de langue.
2. Transcription horodatée et diarisation.
3. Profils de personnages confirmés par l'utilisateur.
4. Séparation vocale et traitement distinct des effets sonores.
5. Traductions, sous-titres et timeline.
6. Mixage et export.
7. Mini-jeux avec extraits animés autorisés.

Les vidéos de l'aperçu restent locales au navigateur.
