# Aplat

Un style graphique pour le web : grands aplats de couleur, titres très gras, personnages géométriques aux gros yeux. Vif, net, un peu drôle. Sans dégradé ni flou.

Ouvre `index.html` pour tout voir, et `exemples/atelier.html` pour un site complet.

## Utiliser

```html
<link rel="stylesheet" href="aplat.css">
<script src="regard.js"></script> <!-- facultatif : les yeux suivent la souris -->
```

Copie `aplat.css` dans le projet. Thème clair ou sombre selon l'appareil, ou forcé avec `data-theme="light"` ou `"dark"` sur `<html>`. Les polices viennent de Google Fonts ; héberge-les toi-même si le site ne doit rien charger de l'extérieur.

| Fichier | Rôle |
|---|---|
| `aplat.css` | Seule source des couleurs, polices, formes et composants |
| `illustrations/` | Six dessins réutilisables, et modèles pour les suivants |
| `regard.js` | Le mouvement des yeux, pour un SVG écrit dans la page |
| `scripts/check.mjs` | Contrastes et couleurs hors palette |

## Composer une page

- **Le dessin porte la page.** Un grand dessin dans le premier écran, sinon le style devient banal.
- **Des bandes pleine largeur** : `fond`, `fond-2`, puis au moins un grand `bloc` indigo.
- **Un seul élément géant par écran** : un chiffre ou un titre. Le reste est calme.
- **Le rouge `action` est réservé** à l'action principale et à de petites touches dans les dessins.
- **Les pastels** ne servent qu'aux cartes et aux fonds de dessin, toujours avec le texte `sur-pastel`.
- **Les formes** : petits arrondis (3 à 5 px), filets de 2 px, ombre décalée de 7 px sans flou.

## Dessiner

Tout est en SVG, en formes simples, avec les couleurs de la palette et quelques teintes voisines pour la peau, le métal et les ombres.

1. **Fond** `ciel`, avec un pan plus foncé à droite (`#a6d3e2`) et deux reflets blancs obliques à 28 %.
2. **Silhouette** de face, coupée par le bas du cadre, qui remplit presque toute la hauteur. Ni contour général, ni dégradé.
3. **Lumière à gauche** : chaque volume a sa couleur de base et une seule ombre franche, sur son côté droit.
4. **Yeux** : cercle blanc, pupille indigo deux fois plus petite. Ils sont trop grands, c'est voulu. Classe `pu` sur la pupille pour `regard.js`.
5. **Bouche** : un trait court. L'expression vient surtout des sourcils et des paupières.
6. **Un accessoire** dit qui est le personnage : cravate, monocle, clé, pile de papiers. Une touche rouge ou jaune y attire l'œil.

Varier les âges, les peaux et les allures. Ne pas dessiner une personne réelle sans son accord.

## À éviter

- Dégradés, flous, verre dépoli, ombres douces, émojis à la place des dessins.
- Une page sans personnage ni objet dessiné.
- `repere` pour du texte : il n'est pas assez contrasté. Une erreur s'écrit en `alerte`.
- Un sujet grave ou très haut de gamme : la palette est trop joyeuse.

## Avant de livrer

- [ ] `node scripts/check.mjs` rend 0.
- [ ] Vu en clair, en sombre, sur ordinateur et à 390 px de large, sans débordement.
- [ ] Le premier écran a son dessin, et un seul élément géant.

## Licence

[MIT No Attribution](LICENSE) (MIT-0), code et illustrations compris : tu peux tout utiliser, modifier et vendre, sans citer la source.

Les polices Overpass, Courier Prime et Doto ne sont pas incluses. Elles viennent de Google Fonts et gardent leur propre licence.
