# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

Figma demande une connexion : comparaison visuelle directe indisponible. La mise en page suit le relevé mobile 360 px fourni (couleurs, typographies, espacements, cartes inclinées et grilles responsives).

## Le HTML

Textes conservés. Les sources photo des cartes, de l’accroche et des galeries pointent vers les exports AVIF réels, avec leurs dimensions. `role="list"` a été ajouté à la liste ordonnée des étapes pour préserver son annonce avec `list-style: none`. Les icônes/footer disposent de versions adaptées au contraste crème/violet.

## Le CSS

Feuille mobile-first organisée en variables, bases, blocs dans l’ordre des pages puis media queries. Les neuf couleurs de charte, les six tailles de texte et l’échelle d’espacement sont centralisées dans `:root`. Les polices latines Grandstander et Lexend sont auto-hébergées au format WOFF2.

## Le défi de ma charte

Les cartes alternent une inclinaison de ±1,5°, se redressent au survol et au focus clavier, et restent droites sans animation si la réduction des mouvements est activée. Les étapes utilisent un compteur CSS et gardent leur sémantique de liste.

## L’accessibilité

Focus visible à double contraste, champs et cibles tactiles de 48 px, textes secondaires sur surfaces claires, adaptation à la réduction des mouvements et contenu qui peut se replier au zoom.
Contrastes calculés : texte secondaire 7,57:1 sur crème et 6,74:1 sur pêche ; texte accentué crème/violet 6,83:1. La coche verte est un repère non textuel (3,49:1 minimum) et le texte de chaque étape porte le sens.

## Le poids des pages

Les onze photos fournies sont exportées en AVIF qualité 58 : accroche 1280 px maximum, cartes et galeries 640 px maximum, ratio d’origine conservé. Le lot exporté pèse environ 248 Kio (hors polices).

Images attendues mais absentes de `medias/` : poster de la vidéo et plan d’accès. La vidéo MP4/VTT n’est pas non plus fournie. Elles n’ont pas été inventées.

## Le JavaScript

## L’IA
