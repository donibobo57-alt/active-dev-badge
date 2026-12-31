# VoxLab — Animation Audio Studio

VoxLab est une application Android en préparation, pensée d'abord pour les vidéos animées (anime, dessins animés et animation).

## Version actuelle
- Interface mobile responsive.
- Prévisualisation locale d'une vidéo importée.
- Profils de personnages manuels et zone de transcription éditable.
- Choix de pays et de langues cibles dans l'interface.
- Première intégration Android avec Capacitor.
- Génération automatique d'un APK debug via GitHub Actions.

## Récupérer l'APK
1. Ouvrir l'onglet **Actions** du dépôt GitHub.
2. Ouvrir le workflow **Build VoxLab Android APK**.
3. Sélectionner la dernière exécution réussie.
4. Télécharger l'artefact **VoxLab-Android-APK**.
5. Extraire l'archive ZIP : elle contient `app-debug.apk`, installable sur Android.

Le workflow se lance automatiquement après un push sur `main`, ou manuellement depuis l'onglet Actions.

## Lancer le serveur de développement
```bash
npm install
npm start
```

## Limites fonctionnelles actuelles
L'APK embarque pour l'instant l'interface et l'aperçu vidéo local. La séparation IA des voix, l'identification automatique des personnages, la transcription et traduction automatiques, la préservation intelligente des effets sonores, le mixage/export et les mini-jeux ne sont pas encore implémentés. Les choix de langues présents dans l'interface ne signifient pas qu'un moteur de traduction est déjà connecté.

## Identité Android
- Nom : VoxLab
- Identifiant : `app.voxlab.studio`
- Format produit par le workflow : APK debug (non signé pour publication Play Store).
