# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

Relévé de la charte « Éditorial sobre » sur Figma (palette papier crème, accent rouge, filets fins, typographie) et intégration des demandes du client : section Bourse aux vélos (issue #2) et agrandissement des photos sur les fiches ateliers (issue #3).

## Le HTML

Structuration sémantique des pages (`index.html`, `ateliers.html`, `atelier-crevaison.html`, `atelier-freins.html`, `association.html`, `contact.html`, `mentions-legales.html` et `404.html`), ajout des attributs `alt`, puis des sous-titres `.vtt` sur la vidéo de l’association et de l’option « Bourse aux vélos » dans le formulaire de contact.

## Le CSS

Remplacement du reset global trop large par un reset ciblé et des variables CSS, ainsi qu'une mise en page mobile-first puis responsive, styles de la modale lightbox, du carrousel d’accueil et des cartes partenaires.

## Le défi de ma charte

Mise en place de la lettrine sur le chapô (`::first-letter` / `initial-letter`), de l’équilibrage des titres (`text-wrap: balance`) puis de la césure (`hyphens: auto`), en vérifiant la lisibilité et le contraste.

## L’accessibilité

Gestion de `aria-expanded` et du texte du bouton menu, fermeture à la touche Échap, retour du focus et de la position de défilement à la fermeture de la lightbox, attribut `lang="fr"` et contrastes vérifiés.

## Le poids des pages

Contrôle des fichiers dans `medias/` (photos, vidéo et sous-titres) ainsi qu'un allègement des SVG intégrés directement dans le code pour les logos des partenaires fictifs.

## Le JavaScript

Le fichier CONTENU.md ne fournit que les 6 ateliers de janvier 2027, et aucune donnée pour février. J'ai donc fait le choix de garder l'option « Février 2027 » fonctionnelle dans le filtre pour qu'elle affiche « 0 atelier en février » lorsque aucun atelier ne correspond.

## L’IA

J'ai utilisé l’IA pour structurer et déboguer certains scripts (`src/js/menu.js`, `src/js/lightbox.js`, `src/js/carrousel.js`, `src/js/filtres.js`) et rédiger des brouillons de notes. J’ai pu vérifier chaque rendu dans le navigateur (mobile, Échap, légendes, filtres) et ajusté ce qui devait l’être.
