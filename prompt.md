━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PROMPT LOVABLE — 3.14 ATELIER LOMÉ
L'endroit où Lomé mange, boit et vit · Café • Restaurant • Lounge · Togo
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

---

— VISION GLOBALE —

Le visiteur arrive sur ce site comme on pousse la porte du 3.14 en fin d'après-midi : la lumière est chaude, l'air sent les braises et les épices, et quelque part dans la salle, une conversation animée éclate de rire. Le site ne vend pas un restaurant — il transmet une sensation. Chaque scroll est un pas de plus à l'intérieur : d'abord la façade sombre et élégante, puis les plats qui brillent dans l'obscurité comme des portraits sous éclairage de scène, puis la chaleur humaine du lieu, ses soirées karaoké et ses BBQ du dimanche à Hanoukopé. Le design est d'encre et d'or — le fond presque noir porte les couleurs des plats avec une intensité photographique. C'est Lomé la nuit : vivante, chaude, africaine et moderne.

---

— ARCHITECTURE GLOBALE — MÊME CODEBASE REACT —

```
━ PUBLIC (navigation principale) ━
  /           → Home     : hero immersif, ambiance, CTA "Voir le menu"
  /about      → À propos : histoire, deux univers, équipe, valeurs
  /contact    → Contact  : WhatsApp, adresse, horaires, carte
  /menu       → Menu     : catalogue complet, panier, commande WhatsApp

━ ACCÈS RESTREINT (aucun lien dans la navigation) ━
  /admin      → Dashboard admin   : mot de passe hardcodé
  /menu/scan  → Menu sur place    : modal numéro de table bloquant + suivi commande
  /cuisine    → Interface brigade : Kanban commandes en temps réel, son

NAVIGATION PUBLIQUE :
  Mobile  : bottom navigation bar fixe (Home | Menu | À propos | Contact)
            → icônes lucide-react, labels 11px, onglet actif couleur or #D4AF37
  Desktop : top navbar 72px, fond #0D0A06 avec backdrop-blur 12px, semi-transparent
            → logo "3.14" à gauche, liens à droite + bouton CTA "Commander"
  Aucun lien vers /admin, /menu/scan ou /cuisine dans la navigation publique.
```

---

— DIRECTION ESTHÉTIQUE —

Nom de la direction : "Éditorial gastronomique africain nocturne — Lomé Fine Casual"

Ce que le site N'EST PAS :
- Pas un site de fast-food avec fond blanc criard et couleurs primaires saturées
- Pas un site "africain cliché" avec wax, masques ou typographie hand-lettered approximative
- Pas un dark mode générique tech avec grilles de cards identiques et sans âme

Ce que le site EST :
- Un éditorial de mode gastronomique après le coucher du soleil — Kinfolk meets Lagos Noire
- La chaleur tactile du bois brûlé, du métal patiné, des bougies sur des tables en pierre
- Un lieu hybride qui assume sa dualité : restaurant le jour, lounge festif la nuit — et le design le montre

Comportement de la grille : asymétrique et éditorial — colonnes inégales, images débordantes, typographies en tension. Jamais une grille de cards toutes identiques. Chaque section a sa propre logique visuelle, sa propre respiration.

Caractère général : Fond quasi-noir `#0D0A06`, très sombre, profond comme une nuit sans lune à Lomé. Éléments lumineux (plats, titres, accents or) qui émergent de l'obscurité. Dense en haut, aéré en bas. Animé avec sobriété.

---

— PALETTE —

```
Fond nuit / Base          | Encre de Lomé — presque noir, pas froid    | #0D0A06 | Fond de toutes les pages
Fond medium / Cartes      | Charbon chaud — légèrement brun dans le noir | #1A1208 | Cards, drawers, modals
Or signature              | Or d'Afrique — pas jaune, pas cuivré, posé  | #D4AF37 | CTA, prix, accents, onglet actif
Terracotta feu            | Corail brûlé — chaleur festive, appétit     | #C9603A | Badges, promotions, hover secondaire
Beige parchemin           | Sable de Lomé — lisible sur fond sombre      | #F0EDE6 | Texte courant, descriptions
Blanc cassé / Titres      | Ivoire — jamais blanc pur, jamais froid      | #FAF6EE | Titres, noms de plats
Vert Jungle accent        | Olivine tropicale — fraîcheur discrète       | #2E7D59 | Badge "Disponible", CTA WhatsApp
Or discret secondaire     | Bronze pâle — hiérarchie visuelle            | #9E7C2A | Textes secondaires, sous-titres

RÈGLES STRICTES :
- #D4AF37 : uniquement CTA, prix, numéros, onglet actif bottom nav — jamais en fond plat
- #C9603A : badges promo, hover, éléments festifs — 10% max de l'interface
- #0D0A06 : jamais de fond entièrement blanc ou gris clair sur le site public
- #2E7D59 : WhatsApp CTA et statut "disponible" uniquement
```

---

— TYPOGRAPHIE —

Police 1 : Cormorant Garamond (Google Fonts)
- Justification : Serif classique avec une âme — élégant sans être rigide, ancré dans l'artisanat et le raffinement. Le "3" et le "1" et le "4" du logo prennent une personnalité organique.
- Hero principal (nom du restaurant) : 96px mobile / 160px desktop · weight 700 · tracking -0.02em · uppercase
- Titres de sections : 48px · weight 600 · tracking 0em · sentence case
- Noms des plats : 22px · weight 600 · italic · couleur #FAF6EE
- Citation / Signature chef : 32px · weight 300 · italic · couleur #D4AF37

Police 2 : Inter (Google Fonts)
- Justification : Lisibilité parfaite pour les menus, descriptions et interfaces — neutre, moderne, invisible dans le bon sens.
- Descriptions plats : 14px · weight 400 · line-height 1.7 · letter-spacing 0.01em · couleur #F0EDE6 opacity 0.75
- Prix : 20px · weight 700 · couleur #D4AF37 · letter-spacing -0.01em
- Labels catégories : 11px · weight 600 · uppercase · letter-spacing 0.12em
- Boutons : 14px · weight 600 · uppercase · letter-spacing 0.08em
- Navigation : 13px · weight 500 · letter-spacing 0.04em
- Footer texte : 12px · weight 400 · opacity 0.5

---

— ICÔNES —

Règle absolue : ZÉRO emoji dans l'interface. Partout, jamais, aucun.
Toutes les représentations visuelles passent par des icônes vectorielles `lucide-react`.

```
Stroke width global : 1.5 (élégant, cohérent avec l'esthétique fine dining)

Mapping :
- Nav home         : Home
- Nav menu         : UtensilsCrossed
- Nav about        : Info
- Nav contact      : MapPin
- CartFab          : ShoppingCart
- Ajouter          : Plus
- Enlever          : Minus
- Supprimer        : Trash2
- WhatsApp CTA     : MessageCircle (#2E7D59)
- Table modal      : Hash
- Adresse          : MapPin
- Horaires         : Clock
- Téléphone        : Phone
- Instagram        : Instagram
- Admin logout     : LogOut
- Admin save       : Save
- Admin edit       : Pencil
- Admin delete     : Trash2
- Admin export     : Copy
- Cuisine pending  : Clock
- Cuisine prep     : Flame
- Cuisine ready    : BellRing
- Cuisine served   : CheckCircle
- Note cuisine     : AlertCircle
- Archive          : Archive
```

---

— ÉCRAN DE CHARGEMENT —

Fond `#0D0A06`. Au centre : le texte "3.14" en Cormorant Garamond 64px, couleur #D4AF37, qui apparaît en fondu opacity 0→1 sur 400ms ease-out. Sous "3.14" : une fine ligne horizontale `#D4AF37` de 0px → 64px en largeur, 600ms ease-in-out, départ à 200ms. Sous la ligne : "Atelier Lomé" en Inter 12px, uppercase, letter-spacing 0.20em, opacity 0→1, 400ms, départ à 500ms. Durée totale : 1.4s. Aucun spinner, aucune barre de chargement.

---

— ANIMATIONS SYSTÈME —

```
Scroll reveals        : translateY(32px)→(0), opacity 0→1, 600ms, ease-out cubic-bezier(0.16, 1, 0.3, 1), stagger 80ms entre éléments
Transitions de pages  : fade opacity 0→1, 300ms ease-in-out (pas de clip-path sur mobile)
Hover cards plats     : scale(1.02) + box-shadow 0 8px 32px rgba(0,0,0,0.5), 200ms ease-out
Bouton "+"            : scale 1→1.2→1, 300ms spring (tension 180, friction 12)
Badge panier          : scale 0.8→1.15→1 à chaque changement de chiffre, 250ms spring
Bottom sheet          : translateY(100%)→(0), 380ms cubic-bezier(0.32, 0.72, 0, 1), overlay opacity 0→0.7
TableModal            : fondu + scale(0.95)→scale(1), 300ms ease-out
Hover nav links       : underline qui glisse de gauche, border-bottom 1px #D4AF37, 200ms ease-out
Interdit              : bounce excessif, élasticité cartoon, effets génériques de bibliothèque
```

---

— PAGE HOME (`/`) —

Élément signature unique : le compteur vivant — "600 m² de bonheur" avec un timelapse de comptage.

Hero — 100vh, immersif
Fond : photo plein écran d'un plat signature du 3.14 ou de l'ambiance lounge en soirée (Unsplash query : `"african restaurant night warm lights food Togo"`). Overlay gradient directionnel : en bas `rgba(13, 10, 6, 0.9)` → transparent → `rgba(13, 10, 6, 0.3)` en haut. La photo est légèrement saturée (+15%) et contrastée (+10%) via `filter: saturate(1.15) contrast(1.1)`.

Contenu hero, aligné gauche, 40% du bas :
- "3.14" en Cormorant Garamond 80px desktop / 56px mobile, couleur #D4AF37, italic, tracking -0.02em — apparition à 600ms
- "ATELIER LOMÉ" en Inter 11px uppercase, letter-spacing 0.24em, couleur #F0EDE6 opacity 0.6, margin-top 4px — apparition à 800ms
- Accroche sous le titre : "Eat • Drink • Chill" en Cormorant Garamond 28px italic, couleur #FAF6EE, margin-top 24px — apparition à 1000ms
- Bouton CTA "Voir le menu" : fond #D4AF37, texte #0D0A06, Inter 13px uppercase letter-spacing 0.08em, padding 14px 40px, border-radius 2px, hover : fond #C9603A, 200ms — apparition à 1200ms

En bas à droite du hero : scroll indicator — ligne verticale blanche 40px, animation pulsation opacity 1→0.3, 1.5s infinite.

Section "Deux univers, une adresse"
Grille asymétrique desktop : colonne gauche 55% — texte éditorial, colonne droite 45% — 2 photos empilées décalées. Mobile : pleine largeur.

Titre section : "Deux univers,\nune adresse." en Cormorant Garamond 56px, weight 600, couleur #FAF6EE, avec le "\n" forcé — un mot par ligne, respirant.

Texte : "Le jour, un restaurant où les plats africains côtoient les saveurs du monde. Dès 18h, le lounge L'Uzine s'éveille : musique, chicha, cocktails, karaoké. 600 m² partagés entre deux états d'esprit — le même soin, la même âme." — Inter 15px, couleur #F0EDE6 opacity 0.75, line-height 1.8.

Compteur animé : "600 m²" en Cormorant Garamond 96px #D4AF37, qui compte de 0 à 600 en 1.5s ease-out au scroll reveal.

2 images : format 4:3, radius 4px, ombre 0 24px 64px rgba(0,0,0,0.7). Image 1 : terrasse ou salle restaurant (Unsplash : `"african restaurant interior warm ambiance"`). Image 2 : décalée vers le bas de 48px, lounge ou bar (Unsplash : `"lounge bar night cocktails warm light africa"`).

Section "Nos signatures"
Titre "Ce qui nous définit" en Inter 11px uppercase letter-spacing 0.16em, couleur #9E7C2A. Sous-titre "Trois raisons de pousser notre porte." en Cormorant Garamond 40px.

3 cartes horizontales en grille (desktop) / empilées (mobile) :
- Carte 1 : icône `UtensilsCrossed` 24px #D4AF37 — "Street Food & Plats Africains" — "De la rue à l'assiette, les saveurs d'Afrique avec le soin d'un chef."
- Carte 2 : icône `Music` 24px #D4AF37 — "Soirées & Événements" — "Karaoké, BBQ dominical, party — Lomé fête au 3.14."
- Carte 3 : icône `Flame` 24px #D4AF37 — "BBQ du Dimanche" — "Plateaux BBQ à 10 000 FCFA. Un rituel dominical à Hanoukopé."

Chaque carte : fond `#1A1208`, border 1px solid rgba(212, 175, 55, 0.15), border-radius 4px, padding 32px, hover : border-color #D4AF37, 200ms ease-out.

Section "Galerie ambiance"
Titre éditorial "L'atmosphère" en Cormorant Garamond 48px italic.
Grille 3 colonnes desktop / 1 colonne mobile — 6 photos de tailles différentes (colonnes inégales). Photos en noir et blanc légèrement chaud — `filter: grayscale(30%) sepia(20%) saturate(0.9)` — au hover : transition vers couleur 300ms ease-out.
Unsplash queries : `"african restaurant food close up"`, `"night lounge people drinks africa"`, `"bbq grill smoke meat night"`, `"cocktails bar gold light"`, `"restaurant table candle night"`, `"dance music africa lounge"`.

Section CTA Réservation
Fond légèrement distinct : `#1A1208`. Layout centré.
Titre "Réservez votre table" en Cormorant Garamond 56px.
Sous-titre "Ou passez simplement — nous avons toujours une place pour vous." en Inter 16px opacity 0.6.
Bouton WhatsApp : fond #2E7D59, icône `MessageCircle` 18px, "Réserver via WhatsApp", Inter 14px uppercase, padding 16px 48px.
Sous le bouton : "+228 79 51 97 97" en Inter 13px opacity 0.4, letter-spacing 0.06em.

---

— PAGE ABOUT (`/about`) —

Élément signature unique : une timeline horizontale scrollable — de la création du 3.14 à aujourd'hui.

Hero About
Demi-écran 60vh. Image de la terrasse ou de la salle vue en plongée légère (Unsplash : `"restaurant interior design africa modern"`). Overlay gradient sombre bas. Titre "Notre histoire" en Cormorant Garamond 80px, couleur #FAF6EE, centré, superposé.

Section Storytelling
2 colonnes desktop : 40% texte — 60% image.
Texte : "3.14 Atelier est né d'une conviction simple : Lomé méritait un lieu à la hauteur de son énergie. Pas un restaurant ordinaire — un atelier vivant, un espace hybride où l'on mange bien, où l'on boit bien, où l'on revient." — Inter 16px, line-height 1.9.

Citation mise en avant : `"Eat • Drink • Chill"` en Cormorant Garamond 48px italic, couleur #D4AF37, padding-left 32px, border-left 3px solid #D4AF37.

Les Deux Univers
Titre "L'Atelier & L'Uzine" en Cormorant Garamond 48px.
2 cartes côte à côte (desktop) / empilées (mobile), fond `#1A1208` :
- Gauche : "L'Atelier" — restaurant, midi au soir, street food, plats africains, brunch — icône `UtensilsCrossed`
- Droite : "L'Uzine Lounge" — dès 18h, cocktails, chicha, karaoké, soirées — icône `Music2`

Timeline horizontale scrollable (mobile) / linéaire (desktop) :
"Hanoukopé" → "600 m² ouverts" → "Les premières soirées" → "BBQ du dimanche" → "Aujourd'hui" — points en `#D4AF37`, lignes en `rgba(212,175,55,0.2)`.

Horaires
Carte fond `#1A1208`, border-radius 4px, padding 40px :
- Icône `Clock` 20px #D4AF37 — "Restaurant : 12h – 01h"
- Icône `Moon` 20px #D4AF37 — "Lounge L'Uzine : 18h – tard (parfois jusqu'à 6h)"
- Indicateur ouvert/fermé en temps réel basé sur l'heure du navigateur :
  - Entre 12h et 01h → badge vert `#2E7D59` "Ouvert maintenant"
  - Sinon → badge terracotta `#C9603A` "Fermé actuellement"

---

— PAGE CONTACT (`/contact`) —

Élément signature unique : le bouton WhatsApp est le vrai CTA — pleine largeur, vert, massif.

Layout Contact
2 colonnes desktop : informations à gauche, carte Google Maps embed à droite (border-radius 4px, overflow hidden, hauteur 400px, filtre CSS `hue-rotate(200deg) saturate(0.5) brightness(0.8)` pour carte sombre).

Bloc informations
- `MapPin` 18px #D4AF37 : "Hanoukopé / Agoè, Lomé, Togo (près de l'ancien Lonato / Haie Vive)" — [À CONFIRMER adresse exacte]
- `Clock` 18px #D4AF37 : "Restaurant : 12h – 01h · Lounge dès 18h"
- `Phone` 18px #D4AF37 : "+228 79 51 97 97"
- `Instagram` 18px #D4AF37 : "@3.14atelierlome"

Bouton WhatsApp : pleine largeur mobile, 64px hauteur, fond #2E7D59, icône `MessageCircle` 24px, "Envoyer un message WhatsApp", Cormorant Garamond 18px italic + Inter uppercase. Hover : fond légèrement plus sombre, scale(1.01), 200ms.

Formulaire de réservation simplifié
Champs : Nom (Inter 14px), Nombre de personnes (select), Date (date input), Heure (select), Note. Tous les champs : fond `#1A1208`, border 1px solid rgba(212,175,55,0.2), border-radius 2px, color #FAF6EE, focus : border-color #D4AF37. Bouton envoi → redirige vers WhatsApp avec les données pré-remplies dans le message.

```javascript
const message = `Réservation :\nNom : ${name}\nPersonnes : ${guests}\nDate : ${date} à ${time}\nNote : ${note}`
window.open(`https://wa.me/22879519797?text=${encodeURIComponent(message)}`, '_blank')
```

---

— PAGE MENU (`/menu`) — COMPOSANT PARTAGÉ —

DEFAULT_DATA — Données hardcodées

```javascript
const DEFAULT_DATA = {
  restaurant: {
    name: "3.14 Atelier Lomé",
    tagline: "Eat • Drink • Chill",
    whatsapp: "22879519797",
    address: "Hanoukopé / Agoè, Lomé, Togo",
    hours: "Restaurant 12h–01h · Lounge dès 18h",
    instagram: "https://www.instagram.com/3.14atelierlome/"
  },
  categories: [
    { id: "cat_1", name: "Street Food", order: 0 },
    { id: "cat_2", name: "Plats Africains", order: 1 },
    { id: "cat_3", name: "BBQ & Grillades", order: 2 },
    { id: "cat_4", name: "Brunch", order: 3 },
    { id: "cat_5", name: "Cocktails", order: 4 },
    { id: "cat_6", name: "Boissons", order: 5 }
  ],
  items: [
    { id: "item_1", categoryId: "cat_1", name: "Burger 3.14", description: "Steak haché maison, cheddar fondu, sauce secrète, pickles, brioche toastée.", price: 4500, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400", available: true, order: 0 },
    { id: "item_2", categoryId: "cat_1", name: "Tacos Atelier", description: "Poulet grillé épicé, guacamole, coriandre fraîche, tortilla maison.", price: 3500, imageUrl: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400", available: true, order: 1 },
    { id: "item_3", categoryId: "cat_2", name: "Poulet DG", description: "Poulet braisé en sauce tomate, plantains frits, légumes sautés — le classique.", price: 5500, imageUrl: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400", available: true, order: 0 },
    { id: "item_4", categoryId: "cat_2", name: "Riz Sénégalais", description: "Thiéboudienne revisité, poisson fumé, légumes, riz rouge parfumé.", price: 5000, imageUrl: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400", available: true, order: 1 },
    { id: "item_5", categoryId: "cat_3", name: "Plateau BBQ 3.14", description: "Viandes mixtes grillées, sauces maison, accompagnements. L'incontournable du dimanche.", price: 10000, imageUrl: "https://images.unsplash.com/photo-1558030006-450675393462?w=400", available: true, order: 0 },
    { id: "item_6", categoryId: "cat_3", name: "Brochettes Bœuf", description: "Brochettes marinées aux épices africaines, sauce yassa.", price: 4000, imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400", available: true, order: 1 },
    { id: "item_7", categoryId: "cat_4", name: "Brunch 3.14", description: "Œufs, pain perdu, jus frais, fromage, charcuterie, fruit de saison.", price: 7000, imageUrl: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=400", available: true, order: 0 },
    { id: "item_8", categoryId: "cat_5", name: "Mojito Tropique", description: "Rhum blanc, menthe fraîche, citron vert, sucre de canne, eau gazeuse, feuille de basilic.", price: 3500, imageUrl: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400", available: true, order: 0 },
    { id: "item_9", categoryId: "cat_5", name: "Cocktail Lomé Nights", description: "Signature maison : passion, gingembre, rhum vieux, voile de fumée.", price: 4500, imageUrl: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400", available: true, order: 1 },
    { id: "item_10", categoryId: "cat_6", name: "Jus de Bissap", description: "Hibiscus frais pressé, sucre de canne, glaçons.", price: 1500, imageUrl: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400", available: true, order: 0 }
  ]
}
```

CategoryNav
Sticky sous la navbar (top: 72px desktop / top: 0 mobile). Scroll horizontal invisible, gap 8px entre pills. Pill inactif : fond transparent, border 1px solid rgba(212,175,55,0.25), Inter 12px uppercase letter-spacing 0.10em, couleur #F0EDE6 opacity 0.6. Pill actif : fond #D4AF37, couleur #0D0A06, font-weight 600. Transition active : 250ms ease-out. Fond CategoryNav : `#0D0A06` avec backdrop-blur 8px.

MenuItemCard
Image 4:3, border-radius 8px, overflow hidden. Fond card : `#1A1208`. Hover global card : scale(1.01), box-shadow 0 12px 40px rgba(0,0,0,0.6), 200ms ease-out. Image hover : scale(1.06), 400ms ease-out (séparé du card). Nom : Inter 16px weight 600, couleur #FAF6EE, 2 lignes max. Description : Inter 13px, couleur #F0EDE6 opacity 0.65, line-height 1.6, 2 lignes max, text-overflow ellipsis. Prix : Inter 20px weight 700, couleur #D4AF37, letter-spacing -0.01em. Bouton "+" : 36x36px rond, fond #D4AF37, couleur #0D0A06, icône `Plus` 18px. Si article dans panier : row `[Minus | count | Plus]`, count en Cormorant Garamond 20px weight 600. Données lues depuis `getRestaurantData().items` (filtrer `available: true`).

CartFab
Fixed bottom-right, 24px au-dessus de la bottom nav (desktop : 24px du bas). 56x56px, border-radius 50%, fond #D4AF37, icône `ShoppingCart` 22px couleur #0D0A06. Badge count : 20x20px, fond #C9603A, Inter 11px weight 700, position absolute top-0 right-0. Badge animation : scale 0.7→1.2→1, 250ms spring, à chaque changement. Visible uniquement si panier non vide. Ombre : 0 8px 24px rgba(212,175,55,0.4).

CartDrawer
Mobile : bottom sheet, hauteur auto max 80vh, fond #1A1208, border-radius 16px 16px 0 0. Handle bar 32x4px, fond rgba(255,255,255,0.15), centré en haut. Desktop : drawer droit 400px, fond #1A1208. Overlay fond : rgba(0,0,0,0.7). Titre "Votre commande" Inter 16px weight 600 #FAF6EE. Par article : nom Inter 14px + quantité row Minus/Plus/Trash2 + sous-total prix #D4AF37. Champ note : textarea 2 lignes, fond #0D0A06, border rgba(212,175,55,0.2), placeholder "Note pour la cuisine (optionnel)". Total : Inter 18px weight 700, couleur #D4AF37, border-top 1px rgba(212,175,55,0.2), padding-top 16px. Bouton WhatsApp : pleine largeur, 54px, fond #2E7D59, icône `MessageCircle` 20px, "Commander via WhatsApp", Inter 14px uppercase. État vide : icône `ShoppingCart` 48px opacity 0.2 centré + "Votre panier est vide" Inter 14px opacity 0.4 — jamais d'emoji. Panier persisté dans `localStorage["cart"]`.

---

— VOLET 2 : DASHBOARD ADMIN (`/admin`) —

```javascript
const ADMIN_PASSWORD = "admin314lome" // ⚠️ À CHANGER AVANT DÉPLOIEMENT
```

Login screen : fond `#F8F9FA`, champ password centré, logo "3.14" en haut en Inter bold, bouton "Connexion" fond sombre. Guard : si `localStorage["adminAuth"] !== "true"` → login.

Dashboard : fond `#F8F9FA`, sidebar ou tabs 4 sections. Style outil professionnel neutre — distinct du site public. Typographie lisible, accents bleu-gris. Mobile-first.

4 sections :
1. MENU — Liste plats par catégorie, toggle disponible/indisponible, ajouter/modifier/supprimer un plat (formulaire : nom, description, prix, catégorie, URL image), confirmation sur suppression.
2. CATÉGORIES — Liste, ajouter/renommer/supprimer, réordonner (flèches haut/bas), nombre de plats par catégorie.
3. PARAMÈTRES — Nom, tagline, WhatsApp, adresse, horaires, Instagram. Bouton "Sauvegarder" (icône `Save`).
4. EXPORT — "Copier la config JSON" (icône `Copy`), instruction développeur, "Réinitialiser aux données par défaut" avec confirmation. Note : "Les modifications sont visibles uniquement sur ce navigateur."

Déconnexion : bouton `LogOut` en haut du dashboard. Toutes les données via `getRestaurantData()` / `saveRestaurantData()`.

---

— VOLET 3 : MENU SUR PLACE (`/menu/scan`) —

```
COMPOSANT PARTAGÉ : MenuPage(scanMode: boolean)
  → /menu       : <MenuPage scanMode={false} />
  → /menu/scan  : <MenuPage scanMode={true}  />
```

TableModal — RÈGLES STRICTES
- Non-dismissable : pas de croix, overlay non-cliquable, Escape ignoré
- Saisie TOUJOURS manuelle — NE PAS lire de paramètre ?table= dans l'URL
- Fond overlay : rgba(13,10,6,0.95) backdrop-blur 8px
- Card modale : fond #1A1208, border 1px solid rgba(212,175,55,0.3), border-radius 12px, padding 48px 32px
- Icône `Hash` 40px #D4AF37, centré en haut
- Titre : "Votre numéro de table ?" en Cormorant Garamond 32px weight 600 #FAF6EE
- Sous-titre : "Entrez le numéro affiché sur votre table" Inter 14px opacity 0.6
- Input : 52px hauteur, fond #0D0A06, border 2px solid rgba(212,175,55,0.4), focus border #D4AF37, Inter 24px centré, placeholder "ex : 12"
- Bouton "Confirmer" : pleine largeur, 52px, fond #D4AF37, couleur #0D0A06, Inter 14px uppercase
- Animation entrée : scale(0.95)→scale(1) + opacity 0→1, 300ms ease-out

Suivi de commande (bloc visible après commande)
Polling toutes les 3 secondes + écoute événement `storage`. Visible si `localStorage["legrm_last_order_id"]` existe.

| Status    | Icône          | Texte                             | Couleur     |
|-----------|----------------|-----------------------------------|-------------|
| pending   | Clock          | "En attente de la cuisine"        | #F0EDE6 60% |
| preparing | Flame          | "En préparation..."               | #D4AF37     |
| ready     | BellRing       | "Votre commande est prête !"      | #2E7D59     |
| served    | CheckCircle    | "Commande servie · Bon appétit !" | #2E7D59     |

Animation statut `ready` : `box-shadow: 0 0 0 8px rgba(46,125,89,0.3)`, pulse 1.5s infinite.
Bouton "Nouvelle commande" (statut served uniquement) → `localStorage.removeItem("legrm_last_order_id")`.

Enregistrement commande — mode scan

```javascript
function handleScanOrder(cartItems, note, tableNumber) {
  const order = {
    id: "order_" + Date.now(),
    tableNumber: localStorage.getItem("tableNumber") || "?",
    items: cartItems.map(i => ({ name: i.name, qty: i.qty, unitPrice: i.price, price: i.price * i.qty })),
    note: note || "",
    total: cartItems.reduce((s, i) => s + i.price * i.qty, 0),
    status: "pending",
    timestamp: Date.now(),
    statusUpdatedAt: Date.now()
  }
  const orders = JSON.parse(localStorage.getItem("legrm_orders") || "[]")
  orders.push(order)
  localStorage.setItem("legrm_orders", JSON.stringify(orders))
  localStorage.setItem("legrm_last_order_id", order.id)
}

// Message WhatsApp scan
const message = `Commande — Table ${tableNumber} :\n${items}\n\nTotal : ${total} FCFA`
window.open(`https://wa.me/22879519797?text=${encodeURIComponent(message)}`, '_blank')
```

---

— VOLET 4 : PAGE CUISINE (`/cuisine`) —

Ne pas ajouter de lien vers `/cuisine` dans la navigation publique ni dans `/admin`.

```javascript
const CUISINE_PASSWORD = "cuisine314" // ⚠️ À CHANGER AVANT MISE EN LIGNE
```

Login : fond `#0D0A06`, champ password centré, "3.14 / Cuisine" Inter 16px weight 600 #D4AF37. Guard : si `localStorage["cuisineAuth"] !== "true"` → login. Logout : `LogOut` icône dans la topbar.

Topbar Cuisine
56px fixe en haut. Fond `#1A1208`, border-bottom 1px rgba(212,175,55,0.15).
- Gauche : "CUISINE" Inter 11px uppercase letter-spacing 0.16em, couleur #9E7C2A
- Centre : heure en temps réel HH:MM, Cormorant Garamond 24px #FAF6EE, mise à jour chaque seconde
- Droite : badge commandes actives (pending + preparing) fond #C9603A + bouton `Archive` + bouton `LogOut`

Notification sonore
```javascript
function playOrderBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain); gain.connect(ctx.destination)
    osc.type = "sine"
    osc.frequency.setValueAtTime(880, ctx.currentTime)
    osc.frequency.setValueAtTime(1100, ctx.currentTime + 0.1)
    gain.gain.setValueAtTime(0.3, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4)
    osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.4)
  } catch {}
}
// Double bip : playOrderBeep(); setTimeout(playOrderBeep, 250)
```

Layout Kanban — 4 colonnes

Desktop : 4 colonnes égales, séparateur 1px rgba(255,255,255,0.08). Tablet portrait : 2 colonnes, PRÊT + SERVI en scroll horizontal. Mobile : onglets swipeables.

| Colonne        | Icône       | Couleur header |
|----------------|-------------|----------------|
| EN ATTENTE     | Clock       | #D4AF37        |
| EN PRÉPARATION | Flame       | #C9603A        |
| PRÊT           | BellRing    | #2E7D59        |
| SERVI          | CheckCircle | rgba(255,255,255,0.25) |

Badge count dans chaque header. Colonne SERVI : 10 dernières commandes max.

OrderCard
```
Fond      : #1A1208
Bordure G : 3px solid [couleur statut courant]
Padding   : 16px
Radius    : 4px
Margin-b  : 8px
```

Contenu :
- En-tête : "Table 7" Cormorant Garamond 24px weight 700 + heure relative (ex : "Il y a 4 min") Inter 12px opacity 0.5
- Indicateur durée : < 10 min neutre · 10–20 min #D4AF37 · > 20 min #C9603A
- Liste articles : "2× Burger 3.14" Inter 14px, sans prix
- Note cuisine (si non vide) : fond rgba(201,96,58,0.12), icône `AlertCircle` 14px #C9603A, Inter 13px italic
- Bouton d'action pleine largeur 44px :

| Status actuel | Label               | Couleur bouton       |
|---------------|---------------------|----------------------|
| pending       | "Prendre en charge" | #D4AF37, texte #0D0A06 |
| preparing     | "Commande prête"    | #2E7D59, texte blanc  |
| ready         | "Marquer servie"    | fond #1A1208 border blanc 1px |
| served        | (aucun bouton)      | card opacity 0.5      |

Animation nouvelle card : entrée translateY(-16px)→(0) + opacity 0→1, 300ms spring + flash fond rgba(212,175,55,0.15)→transparent 800ms.

Toast notifications
Position top-right, stack max 3, z-index 9999, auto-dismiss 5s.
"Nouvelle commande · Table {N} · {X} article(s)" — fond #1A1208, border-left 3px #D4AF37, Inter 13px.
Entrée : slide depuis la droite translateX(100%)→(0), 300ms ease-out. Sortie : opacity 1→0, 200ms.

Archivage
```javascript
function archiveServed() {
  const cutoff = Date.now() - 2 * 60 * 60 * 1000
  const orders = JSON.parse(localStorage.getItem("legrm_orders") || "[]")
  const filtered = orders.filter(o => !(o.status === "served" && o.statusUpdatedAt < cutoff))
  localStorage.setItem("legrm_orders", JSON.stringify(filtered))
}
```

---

— IMAGES : QUERIES UNSPLASH PAR SECTION —

```
Hero Home           : "african restaurant lounge warm night lights ambiance"
Section univers img1: "african restaurant interior design modern warm wood"
Section univers img2: "lounge bar cocktails night warm dim light africa"
Galerie 1           : "grilled meat bbq close up smoke dark background"
Galerie 2           : "cocktail glass golden hour dark background"
Galerie 3           : "african people restaurant night friends laughing"
Galerie 4           : "street food burger close up cinematic dark"
Galerie 5           : "restaurant candle table night romantic dark"
Galerie 6           : "karaoke night people singing music bar"
Menu Street Food    : "gourmet burger dark background cinematic food"
Menu Africain       : "african food bowl colorful dark background"
Menu BBQ            : "bbq grill meat dark smoke background"
Menu Cocktail       : "cocktail dark background neon light"
About Hero          : "restaurant interior bird eye view modern"
Contact             : "lomé togo city night lights urban"
```

Traitement CSS global images : `filter: saturate(1.1) contrast(1.05) brightness(0.95)` — jamais trop lumineux, jamais trop sombre.
Overlay gradient sur photos hero : `linear-gradient(to top, #0D0A06 0%, rgba(13,10,6,0.5) 50%, rgba(13,10,6,0.1) 100%)`.

---

— FOOTER —

Fond `#080603` (plus sombre que la base). 3 colonnes desktop / 1 colonne mobile :
- Colonne 1 : "3.14" Cormorant Garamond 40px #D4AF37 + "Atelier Lomé" Inter 11px uppercase + tagline italic opacity 0.5
- Colonne 2 : Liens (Home · Menu · À propos · Contact) Inter 13px, hover couleur #D4AF37, 200ms
- Colonne 3 : Icône `Instagram` 18px + "@3.14atelierlome" · Icône `Phone` 18px + "+228 79 51 97 97" · Icône `MapPin` 18px + "Hanoukopé · Lomé, Togo"

Ligne de séparation : 1px solid rgba(212,175,55,0.1) avant le footer.
Ligne légale : "© 2026 3.14 Atelier Lomé — Tous droits réservés" Inter 11px opacity 0.3, centré.
Aucun emoji. Icônes sociales : hover couleur #D4AF37, transition 200ms.
Animation footer : scroll reveal, opacity 0→1, translateY(24px)→(0), 600ms, stagger 100ms entre colonnes.

---

— CLÉS LOCALSTORAGE —

| Clé                   | Écrit par    | Lu par                  | Contenu                            |
|-----------------------|--------------|-------------------------|------------------------------------|
| `restaurantData`      | /admin       | /menu, /menu/scan       | Config menu + catégories + infos   |
| `cart`                | /menu        | /menu, /menu/scan       | Panier en cours                    |
| `adminAuth`           | /admin       | /admin                  | "true" si authentifié              |
| `cuisineAuth`         | /cuisine     | /cuisine                | "true" si authentifié cuisine      |
| `tableNumber`         | /menu/scan   | /menu/scan, /cuisine    | Numéro de table saisi              |
| `legrm_orders`        | /menu/scan   | /cuisine, /menu/scan    | Tableau JSON des commandes         |
| `legrm_last_order_id` | /menu/scan   | /menu/scan              | ID dernière commande du client     |

---