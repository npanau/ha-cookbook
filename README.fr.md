<img src="custom_components/cookbook/brand/icon@2x.png" alt="" width="96" align="right">

# Cookbook pour Home Assistant

*[English version](README.md)*

Un gestionnaire de recettes intégré à Home Assistant, dans un panneau de la barre latérale. Pas de compte supplémentaire : il utilise les utilisateurs Home Assistant.

> Première version (0.1) : retours et signalements de bugs bienvenus dans les tickets.

## Captures d'écran

<img src="https://raw.githubusercontent.com/npanau/ha-cookbook/main/docs/screenshots/fr-list.jpg" alt="Liste des recettes et filtres par catégorie" width="100%">

<img src="https://raw.githubusercontent.com/npanau/ha-cookbook/main/docs/screenshots/fr-recipe.jpg" alt="Fiche recette avec ingrédients et étapes" width="62%"> <img src="https://raw.githubusercontent.com/npanau/ha-cookbook/main/docs/screenshots/fr-mobile.jpg" alt="Recette sur téléphone, thème sombre" width="30%">

<details>
<summary>Éditeur</summary>

<img src="https://raw.githubusercontent.com/npanau/ha-cookbook/main/docs/screenshots/fr-editor.jpg" alt="Éditeur de recette" width="100%">

</details>

## Installation (dépôt personnalisé HACS)

[![Ouvrir ce dépôt dans HACS sur votre Home Assistant.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=npanau&repository=ha-cookbook&category=integration)

1. Cliquer sur le bouton ci-dessus (il ajoute le dépôt à HACS), ou HACS → ⋮ → *Dépôts personnalisés* → ajouter
   `https://github.com/npanau/ha-cookbook` (type *Intégration*).
2. Installer **Cookbook**, puis redémarrer Home Assistant.
3. *Paramètres → Appareils et services → Ajouter une intégration → Cookbook*.

## Importer une recette depuis une URL

*Nouvelle recette* commence par un encart *Importer depuis un site* : collez l'adresse d'une page de
recette, l'éditeur est rempli avec, pour la vérifier et la corriger avant de l'enregistrer. Rien n'est
enregistré tant que vous ne le faites pas.

- L'analyse est faite par [recipe-scrapers](https://github.com/hhursev/recipe-scrapers), qui connaît
  [des centaines de sites](https://docs.recipe-scrapers.com/getting-started/supported-sites/), dont
  Marmiton. Les autres sites fonctionnent quand leurs pages décrivent la recette avec des données
  schema.org, ce que font la plupart des sites et blogs de cuisine ; le résultat peut alors être moins
  complet.
- **Premier démarrage après installation ou mise à jour** : Home Assistant télécharge recipe-scrapers et
  ses dépendances (une quinzaine de paquets, dont `lxml`). Cela peut prendre une minute.
- **La page est téléchargée par votre Home Assistant**, pas par votre navigateur : le site voit l'adresse
  de votre Home Assistant. Les adresses du réseau local (`192.168.x.x`, `localhost`…) sont refusées, pour
  que l'intégration ne puisse pas servir à sonder votre réseau.
- Les sites modifient leurs pages de temps en temps, ce qui peut casser leur import jusqu'à une mise à
  jour de recipe-scrapers : gardez l'intégration à jour.

## Photos

Une photo par recette, prise ou choisie depuis l'éditeur (ou importée avec la recette). Les photos sont
redimensionnées et stockées dans votre Home Assistant (`/config/cookbook/images/`, inclus dans les
sauvegardes), **sans aucune métadonnée** : une photo de téléphone peut contenir la position GPS de l'endroit
où elle a été prise. Elles ne sont visibles que par les utilisateurs connectés à Home Assistant.

## Garder l'écran allumé en cuisine

Sur une recette, *Garder l'écran allumé* empêche le téléphone ou la tablette de se mettre en veille.
En **HTTPS**, le panneau utilise le verrouillage d'écran du navigateur (Screen Wake Lock). Avec une adresse
`http://` (souvent l'*URL interne* sur laquelle passe l'application Home Assistant sur le Wi-Fi de la
maison), les navigateurs ne le proposent pas : le panneau lit alors une minuscule vidéo invisible et silencieuse,
qui garde l'écran allumé de la même façon. Sur Android, cela peut interrompre la musique d'une autre application.

## Développement

Voir la section *Development* du [README anglais](README.md#development).

## Licence

[MIT](LICENSE)
