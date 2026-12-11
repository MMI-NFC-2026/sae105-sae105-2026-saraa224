# Marque-Page — le contenu du site

Tous les textes des sept pages, **exactement tels qu’ils sont dans ta maquette Figma** : copie-les sans les retaper, la typographie est déjà juste (apostrophes, espaces insécables avant « : », « ; », « ? »…).

Ce fichier donne aussi ce que les wireframes ne montrent pas en entier : toutes les cartes de la liste, les options des filtres, et pour chaque photo le fichier de `medias/` et ce qu’elle montre (de quoi écrire son `alt`). Les crédits des photos sont dans `CREDITS.md`.

## Les pages

| Page | Fichier | Dans la navigation |
|---|---|---|
| Accueil | `index.html` | Accueil |
| Liste | `rencontres.html` | Les rencontres |
| Fiche 1 | `rencontre-helene-varenne.html` | — |
| Fiche 2 | `club-premiers-romans.html` | — |
| Présentation | `la-librairie.html` | La librairie |
| Contact | `contact.html` | Contact |
| Mentions légales | `mentions-legales.html` | Mentions légales |

## Sur toutes les pages

**En-tête**
- Logo : Marque-Page (son pictogramme est dans la page Composants de ta maquette)
- Navigation : Les rencontres · La librairie · Contact · Mentions légales

**Pied de page**
- Marque-Page
- Librairie indépendante et café
- 21 rue des Tilleuls, 25200 Montbéliard
- du mardi au samedi, 9 h 30 – 19 h · dimanche, 10 h – 13 h
- Courriel : lire@librairie-marquepage.fr
- Téléphone : 03 53 01 00 88
- Liens : Les rencontres · La librairie · Contact · Mentions légales
- © 2027 Marque-Page

## Accueil — `index.html`

**Accroche**
- Étiquette : Librairie-café
- Titre : Un livre, un café, et quelqu’un pour en parler.
- Chapô : Une librairie indépendante de 12 000 livres, un comptoir où l’on sert le meilleur chocolat chaud de la ville, et chaque semaine une rencontre, un club de lecture ou une lecture pour les enfants.
- Bouton : Voir les rencontres
- Photo : `medias/accroche.jpg` — l’intérieur chaleureux d’une librairie, des étagères et une tasse de café.

**La liste**
- Titre : Les prochaines rencontres
- Intro : Entrée libre dans la limite des places. Pour les rencontres d’auteurs, réservez : la salle est petite et se remplit vite.
- Trois cartes :
  - **Rencontre avec Hélène Varenne**
    - Étiquette : Rencontre
    - Ligne 1 : Ven. 8 janv. · 19 h
    - Ligne 2 : Sur réservation · 40 places
    - Photo : `medias/item-1-rencontre-avec-helene-varenne.jpg` — une pile de romans neufs sur une table
  - **Club de lecture : premiers romans**
    - Étiquette : Club de lecture
    - Ligne 1 : Mar. 12 janv. · 18 h 30
    - Ligne 2 : Entrée libre · 15 places
    - Photo : `medias/item-2-club-de-lecture-premiers-romans.jpg` — des lecteurs autour d’une table, livres ouverts
  - **Contes au coin du feu**
    - Étiquette : Lecture jeunesse
    - Ligne 1 : Mer. 13 janv. · 15 h
    - Ligne 2 : Dès 4 ans · gratuit
    - Photo : `medias/item-3-contes-au-coin-du-feu.jpg` — un album illustré ouvert, des mains d’enfant
- Bouton : Tout le programme de l’hiver

**Venir à une rencontre**
1. **Vous réservez** — Par le formulaire, par téléphone ou au comptoir. C’est gratuit.
2. **Vous arrivez un peu avant** — Le café est servi dès 18 h 30. Les places ne sont pas numérotées.
3. **Vous rencontrez l’auteur** — Une heure d’échange, puis les dédicaces. Le livre est en vente sur place.

**Témoignage**
- Citation : « Je suis venue pour un café. Je suis repartie avec trois romans et une place au club de lecture. Ça fait quatre ans. »
- Auteur : Danielle, lectrice fidèle

**Appel final**
- Titre : Le club de lecture vous attend
- Texte : Deux mardis par mois, une quinzaine de lecteurs parlent d’un livre choisi ensemble. Pas besoin de l’avoir aimé : il faut juste l’avoir lu. Gratuit, sans engagement.
- Bouton : Réserver une place

## Les rencontres — `rencontres.html`

- Fil d’Ariane : Accueil  /  Les rencontres
- Titre : Les rencontres de l’hiver
- Intro : Rencontres d’auteurs, clubs de lecture, lectures pour les enfants : le programme de l’hiver. Toutes les rencontres ont lieu dans la salle du fond, accessible en fauteuil.

**Les filtres** — légende : Filtrer les rencontres
- Type ▾ : Tous · Rencontre · Club de lecture · Lecture jeunesse · Atelier
- Mois ▾ : Janvier 2027 · Février 2027
- Bouton : Filtrer

- Compteur : 6 rendez-vous cet hiver

**Les 6 cartes** (la maquette n’en montre que trois)
- **Rencontre avec Hélène Varenne**
  - Étiquette : Rencontre
  - Ligne 1 : Ven. 8 janv. · 19 h
  - Ligne 2 : Sur réservation · 40 places
  - Photo : `medias/item-1-rencontre-avec-helene-varenne.jpg` — une pile de romans neufs sur une table
- **Club de lecture : premiers romans**
  - Étiquette : Club de lecture
  - Ligne 1 : Mar. 12 janv. · 18 h 30
  - Ligne 2 : Entrée libre · 15 places
  - Photo : `medias/item-2-club-de-lecture-premiers-romans.jpg` — des lecteurs autour d’une table, livres ouverts
- **Contes au coin du feu**
  - Étiquette : Lecture jeunesse
  - Ligne 1 : Mer. 13 janv. · 15 h
  - Ligne 2 : Dès 4 ans · gratuit
  - Photo : `medias/item-3-contes-au-coin-du-feu.jpg` — un album illustré ouvert, des mains d’enfant
- **Rencontre avec Samuel Kerbrat**
  - Étiquette : Rencontre
  - Ligne 1 : Sam. 23 janv. · 17 h
  - Ligne 2 : Sur réservation · 40 places
  - Photo : `medias/item-4-rencontre-avec-samuel-kerbrat.jpg` — une table de dédicace, un stylo et un livre
- **Club de lecture : polars**
  - Étiquette : Club de lecture
  - Ligne 1 : Mar. 26 janv. · 18 h 30
  - Ligne 2 : Entrée libre · 15 places
  - Photo : `medias/item-5-club-de-lecture-polars.jpg` — un roman policier et une tasse de café
- **Atelier d’écriture : la nouvelle**
  - Étiquette : Atelier
  - Ligne 1 : Sam. 6 févr. · 10 h
  - Ligne 2 : Sur réservation · 10 places · 15 €
  - Photo : `medias/item-6-atelier-d-ecriture.jpg` — un carnet et un stylo sur une table en bois

## Fiche 1 — `rencontre-helene-varenne.html`

- Fil d’Ariane : Accueil  /  Les rencontres  /  Rencontre avec Hélène Varenne
- Étiquette : Rencontre
- Titre : Rencontre avec Hélène Varenne
- Chapô : Après deux romans salués par la critique, Hélène Varenne revient avec Les Rives, l’histoire d’une famille d’horlogers du Haut-Doubs sur trois générations. Elle sera à la librairie pour en parler.
- Photo : `medias/item-1-rencontre-avec-helene-varenne.jpg` — une pile de romans neufs sur une table
  - Légende : Les Rives, en vitrine de la librairie depuis sa sortie.

**Infos pratiques**
- Date : vendredi 8 janvier 2027, 19 h
- Invitée : Hélène Varenne, romancière
- Durée : une heure d’échange, puis dédicaces
- Entrée : libre, sur réservation
- Places : 40, il en reste 12
- Bouton : Réserver ma place

**Au programme**
- Lecture d’un extrait par l’autrice
- Échange animé par Lucie, libraire
- Questions du public
- Dédicaces autour d’un verre

**Le livre**

Les Rives, Éditions du Pont-Levis, 320 pages, 21 €. Disponible à la librairie, et à réserver dès maintenant pour la dédicace.

**En images**
- Photo : `medias/fiche-1-galerie-1.jpg` — un public assis dans une librairie
- Photo : `medias/fiche-1-galerie-2.jpg` — une autrice qui dédicace un livre (de dos ou de loin)

**Un autre rendez-vous ?**
- **Club de lecture : premiers romans**
  - Étiquette : Club de lecture
  - Ligne 1 : Mar. 12 janv. · 18 h 30
  - Ligne 2 : Entrée libre · 15 places
  - Photo : `medias/item-2-club-de-lecture-premiers-romans.jpg` — des lecteurs autour d’une table, livres ouverts

## Fiche 2 — `club-premiers-romans.html`

- Fil d’Ariane : Accueil  /  Les rencontres  /  Club de lecture : premiers romans
- Étiquette : Club de lecture
- Titre : Club de lecture : premiers romans
- Chapô : Chaque mois, le club lit un premier roman paru dans l’année. Ce mois-ci : Le Silence des forges, de Mathis Roy, un huis clos dans une usine désaffectée de la vallée.
- Photo : `medias/item-2-club-de-lecture-premiers-romans.jpg` — des lecteurs autour d’une table, livres ouverts
  - Légende : Le club se retrouve autour de la grande table du café.

**Infos pratiques**
- Date : mardi 12 janvier 2027, 18 h 30
- Animation : Malik, libraire
- Durée : 1 h 30
- Entrée : libre, boisson offerte
- Places : 15, il en reste 6
- Bouton : Réserver une place

**Au programme**
- Un tour de table : ce que chacun a pensé du livre
- Une discussion autour de trois passages choisis par le club
- Le vote du livre du mois suivant
- 5 % de remise sur le livre choisi

**Le livre**

Le Silence des forges, Éditions de l’Établi, 192 pages, 18 €. Pas encore lu ? Venez quand même écouter.

**En images**
- Photo : `medias/fiche-2-galerie-1.jpg` — des tasses et des livres sur une grande table
- Photo : `medias/fiche-2-galerie-2.jpg` — une étagère de romans en gros plan

**Un autre rendez-vous ?**
- **Rencontre avec Hélène Varenne**
  - Étiquette : Rencontre
  - Ligne 1 : Ven. 8 janv. · 19 h
  - Ligne 2 : Sur réservation · 40 places
  - Photo : `medias/item-1-rencontre-avec-helene-varenne.jpg` — une pile de romans neufs sur une table

## La librairie — `la-librairie.html`

- Fil d’Ariane : Accueil  /  La librairie
- Titre : La librairie
- Chapô : Marque-Page a ouvert en 2018 dans une ancienne mercerie du centre-ville. Trois libraires, 12 000 livres, et une conviction : une librairie est un lieu où l’on reste.
- Vidéo : Une rencontre d’autrice — extrait fourni de 12 secondes, sous-titres descriptifs

**Notre histoire**

Quand la mercerie de Mme Goux a fermé, après cinquante ans, ses tiroirs en bois sont restés. Ils rangent aujourd’hui les livres de poche, et les enfants y cherchent encore des boutons oubliés.

Le café est arrivé deux ans plus tard, pour que les lecteurs puissent rester. Depuis, la librairie accueille plus de soixante rencontres par an et trois clubs de lecture, dont un réservé aux adolescents.

**Citation**
- « Un libraire, ce n’est pas quelqu’un qui vend des livres. C’est quelqu’un qui vous en fait lire un que vous n’auriez jamais ouvert. »
- — Lucie Ferrand, libraire et fondatrice

**L’équipe**
- Lucie Ferrand — Libraire, fondatrice
- Malik Diop — Libraire, rayon polar et bande dessinée
- Emma Grandjean — Libraire jeunesse

**Nos partenaires** (des partenaires fictifs : leurs logos sont à dessiner)
- Torréfaction du Faubourg
- Éditions du Pont-Levis
- Festival Les Mots de l’Hiver
- Imprimerie Lambert

## Contact — `contact.html`

- Fil d’Ariane : Accueil  /  Contact
- Titre : Contact
- Intro : Un livre à commander, une rencontre à réserver, une idée de club ? Écrivez-nous, ou passez nous voir : le café est toujours chaud.

**Le formulaire**
- Nom
- Courriel — aide : Pour vous répondre — jamais transmis.
- Téléphone (facultatif)
- Objet ▾ : Réserver une rencontre · Commander un livre · Club de lecture · Autre
- Message
- Case à cocher : J’accepte que mes données servent uniquement à traiter ma demande.
- Bouton : Envoyer le message

**Nous trouver**
- 21 rue des Tilleuls, 25200 Montbéliard
- du mardi au samedi, 9 h 30 – 19 h · dimanche, 10 h – 13 h
- lire@librairie-marquepage.fr
- 03 53 01 00 88
- Plan d’accès : une image à fournir

## Mentions légales — `mentions-legales.html`

- Fil d’Ariane : Accueil  /  Mentions légales
- Titre : Mentions légales

**Éditeur du site**

Marque-Page, SARL au capital de 10 000 €, 21 rue des Tilleuls, 25200 Montbéliard. RCS : [numéro fictif]. Directrice de la publication : Lucie Ferrand, gérante.

**Hébergement**

Netlify

**Données personnelles**

Les données du formulaire de contact servent uniquement à répondre à votre demande. Elles ne sont ni cédées ni conservées au-delà d’un an. Vous pouvez demander leur suppression à lire@librairie-marquepage.fr.

**Crédits**

Site réalisé par Sara Olhot, étudiant·e en BUT MMI, dans le cadre d’une SAÉ — client fictif. Photographies :[BanhKem 236](https://unsplash.com/@yutaka_toshiro_236?utm_source=sae105_kit&utm_medium=referral) sur [Unsplash](https://unsplash.com/photos/cozy-cafe-interior-with-bookshelves-and-seating-areas-xoKbH8VERR0?utm_source=sae105_kit&utm_medium=referral) |
| `item-1-rencontre-avec-helene-varenne.jpg` | Item 1 · Rencontre avec Hélène Varenne (et fiche 1) | Photo de [Andres Molina](https://unsplash.com/@nomadicfitlust?utm_source=sae105_kit&utm_medium=referral) sur [Unsplash](https://unsplash.com/photos/a-wooden-table-topped-with-books-and-a-globe-wzA_KBk-Elk?utm_source=sae105_kit&utm_medium=referral) |
| `item-2-club-de-lecture-premiers-romans.jpg` | Item 2 · Club de lecture : premiers romans (et fiche 2) | Photo de [Ninthgrid](https://unsplash.com/@ninthgrid_?utm_source=sae105_kit&utm_medium=referral) sur [Unsplash](https://unsplash.com/photos/three-women-sitting-on-a-couch-reading-a-book-Dos4d3uIs1U?utm_source=sae105_kit&utm_medium=referral) |
| `item-3-contes-au-coin-du-feu.jpg` | Item 3 · Contes au coin du feu | Photo de [Michał Parzuchowski](https://unsplash.com/@mparzuchowski?utm_source=sae105_kit&utm_medium=referral) sur [Unsplash](https://unsplash.com/photos/child-reading-book-at-wooden-table-BPXSTl_HBhk?utm_source=sae105_kit&utm_medium=referral) |
| `item-4-rencontre-avec-samuel-kerbrat.jpg` | Item 4 · Rencontre avec Samuel Kerbrat | Photo de [Martin Baron](https://unsplash.com/@elmartinbaron?utm_source=sae105_kit&utm_medium=referral) sur [Unsplash](https://unsplash.com/photos/a-woman-writing-on-a-notebook-with-a-pen-Sdu_-nbBl1A?utm_source=sae105_kit&utm_medium=referral) |
| `item-5-club-de-lecture-polars.jpg` | Item 5 · Club de lecture : polars | Photo de [Debby Hudson](https://unsplash.com/@hudsoncrafted?utm_source=sae105_kit&utm_medium=referral) sur [Unsplash](https://unsplash.com/photos/white-paper-beside-white-ceramic-mug-RbzUpePwH4A?utm_source=sae105_kit&utm_medium=referral) |
| `item-6-atelier-d-ecriture.jpg` | Item 6 · Atelier d'écriture | Photo de [Clay Banks](https://unsplash.com/@claybanks?utm_source=sae105_kit&utm_medium=referral) sur [Unsplash](https://unsplash.com/photos/open-notebook-with-pen-and-pencils-on-desk-n9AaeihA9HI?utm_source=sae105_kit&utm_medium=referral) |
| `fiche-1-galerie-1.jpg` | Fiche 1 · galerie | Photo de [Metin Ozer](https://unsplash.com/@metinozer?utm_source=sae105_kit&utm_medium=referral) sur [Unsplash](https://unsplash.com/photos/person-sits-on-chair-near-tables-wSGt8zYd-qA?utm_source=sae105_kit&utm_medium=referral) |
| `fiche-1-galerie-2.jpg` | Fiche 1 · galerie | Photo de [Jingxi Lau](https://unsplash.com/@imajingation?utm_source=sae105_kit&utm_medium=referral) sur [Unsplash](https://unsplash.com/photos/man-in-white-dress-shirt-sitting-on-chair-iEirSAd7sk4?utm_source=sae105_kit&utm_medium=referral) |
| `fiche-2-galerie-1.jpg` | Fiche 2 · galerie | Photo de [Priscilla Du Preez 🇨🇦](https://unsplash.com/@priscilladupreez?utm_source=sae105_kit&utm_medium=referral) sur [Unsplash](https://unsplash.com/photos/woman-in-brown-long-sleeve-shirt-sitting-by-the-window-GgtxccOjIXE?utm_source=sae105_kit&utm_medium=referral) |
| `fiche-2-galerie-2.jpg` | Fiche 2 · galerie | Photo de [Angelina](https://unsplash.com/@anges360?utm_source=sae105_kit&utm_medium=referral) sur [Unsplash](https://unsplash.com/photos/bookshelves-and-cafe-counter-interior-iiPnUo-zOr8?utm_source=sae105_kit&utm_medium=referral)

 . Vidéo : Büşra Yaman
 https://www.pexels.com/fr-fr/download/video/9115655/
 
 . Polices : Grandstander et Lexend, sous licence SIL Open Font License 1.1 (OFL).
 
 . Icônes : Lucide (licence ISC).
