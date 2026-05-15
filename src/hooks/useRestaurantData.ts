import { useState, useEffect } from 'react';

export interface Category {
  id: string;
  name: string;
  order: number;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  available: boolean;
  order: number;
}

export interface RestaurantInfo {
  name: string;
  tagline: string;
  whatsapp: string;
  address: string;
  hours: string;
  instagram: string;
}

export interface RestaurantData {
  restaurant: RestaurantInfo;
  categories: Category[];
  items: MenuItem[];
}

const DEFAULT_DATA: RestaurantData = {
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
    { id: "item_11", categoryId: "cat_1", name: "Shawarma Boeuf", description: "Lamelles de boeuf marinées, crudités, frites, sauce blanche maison.", price: 3000, imageUrl: "https://images.unsplash.com/photo-1648937666495-2cc6bd748234?w=400", available: true, order: 2 },
    { id: "item_12", categoryId: "cat_1", name: "Ailes de Poulet Frites", description: "Ailes de poulet croustillantes enrobées d'une sauce épicée et sucrée.", price: 4000, imageUrl: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400", available: true, order: 3 },
    { id: "item_3", categoryId: "cat_2", name: "Poulet DG", description: "Poulet braisé en sauce tomate, plantains frits, légumes sautés — le classique.", price: 5500, imageUrl: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400", available: true, order: 0 },
    { id: "item_4", categoryId: "cat_2", name: "Riz Sénégalais", description: "Thiéboudienne revisité, poisson fumé, légumes, riz rouge parfumé.", price: 5000, imageUrl: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400", available: true, order: 1 },
    { id: "item_13", categoryId: "cat_2", name: "Sauce Arachide au Mouton", description: "Mouton tendre mijoté dans une sauce onctueuse à l'arachide, avec foufou.", price: 6500, imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400", available: true, order: 2 },
    { id: "item_14", categoryId: "cat_2", name: "Ayimolou Complet", description: "Riz et haricots cuits ensemble, avec piment noir, gari, et viande au choix.", price: 4000, imageUrl: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400", available: true, order: 3 },
    { id: "item_5", categoryId: "cat_3", name: "Plateau BBQ 3.14", description: "Viandes mixtes grillées, sauces maison, accompagnements. L'incontournable du dimanche.", price: 10000, imageUrl: "https://images.unsplash.com/photo-1558030006-450675393462?w=400", available: true, order: 0 },
    { id: "item_6", categoryId: "cat_3", name: "Brochettes Bœuf", description: "Brochettes marinées aux épices africaines, sauce yassa.", price: 4000, imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400", available: true, order: 1 },
    { id: "item_15", categoryId: "cat_3", name: "Poisson Braisé (Bar)", description: "Poisson bar entier braisé, attieké, alloco, piment vert et rouge.", price: 8500, imageUrl: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=400", available: true, order: 2 },
    { id: "item_16", categoryId: "cat_3", name: "Côtelettes d'Agneau", description: "Côtelettes d'agneau grillées au feu de bois, légumes rôtis.", price: 9000, imageUrl: "https://images.unsplash.com/photo-1603052875302-d376b8c7c9c0?w=400", available: true, order: 3 },
    { id: "item_7", categoryId: "cat_4", name: "Brunch 3.14", description: "Œufs, pain perdu, jus frais, fromage, charcuterie, fruit de saison.", price: 7000, imageUrl: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=400", available: true, order: 0 },
    { id: "item_17", categoryId: "cat_4", name: "Avocado Toast", description: "Pain au levain, purée d'avocat, œuf poché, saumon fumé.", price: 5500, imageUrl: "https://images.unsplash.com/photo-1603048297172-c92544798d5e?w=400", available: true, order: 1 },
    { id: "item_18", categoryId: "cat_4", name: "Pancakes aux Fruits Rouges", description: "Pancakes moelleux, sirop d'érable, fruits rouges frais, crème fouettée.", price: 4500, imageUrl: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400", available: true, order: 2 },
    { id: "item_8", categoryId: "cat_5", name: "Mojito Tropique", description: "Rhum blanc, menthe fraîche, citron vert, sucre de canne, eau gazeuse, feuille de basilic.", price: 3500, imageUrl: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400", available: true, order: 0 },
    { id: "item_9", categoryId: "cat_5", name: "Cocktail Lomé Nights", description: "Signature maison : passion, gingembre, rhum vieux, voile de fumée.", price: 4500, imageUrl: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400", available: true, order: 1 },
    { id: "item_19", categoryId: "cat_5", name: "Piña Colada", description: "Rhum, jus d'ananas frais, crème de coco.", price: 4000, imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400", available: true, order: 2 },
    { id: "item_20", categoryId: "cat_5", name: "Margarita Épicée", description: "Tequila, Cointreau, jus de citron vert, sirop de piment.", price: 4500, imageUrl: "https://images.unsplash.com/photo-1587223075055-82e9a937ddff?w=400", available: true, order: 3 },
    { id: "item_10", categoryId: "cat_6", name: "Jus de Bissap", description: "Hibiscus frais pressé, sucre de canne, glaçons.", price: 1500, imageUrl: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400", available: true, order: 0 },
    { id: "item_21", categoryId: "cat_6", name: "Jus de Gingembre", description: "Gingembre frais pressé, ananas, citron.", price: 1500, imageUrl: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400", available: true, order: 1 },
    { id: "item_22", categoryId: "cat_6", name: "Bière Locale Awooyo", description: "Bière brune locale très rafraîchissante.", price: 1500, imageUrl: "https://images.unsplash.com/photo-1614316104278-fcd1e10de8d2?w=400", available: true, order: 2 }
  ]
};

const STORAGE_KEY = 'restaurantData';

export function getRestaurantData(): RestaurantData {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (!parsed.items || parsed.items.length < 20 || !parsed.categories) {
        // Force refresh to grab the new items
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
        return DEFAULT_DATA;
      }
      return parsed;
    } catch (e) {
      console.error("Error parsing restaurantData", e);
    }
  }
  
  // Initialize with DEFAULT_DATA
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
  return DEFAULT_DATA;
}

export function saveRestaurantData(data: RestaurantData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function resetRestaurantData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
  return DEFAULT_DATA;
}

export function useRestaurantData() {
  const [data, setData] = useState<RestaurantData>(getRestaurantData());

  useEffect(() => {
    // Listen for storage changes across tabs if needed
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setData(getRestaurantData());
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const updateData = (newData: RestaurantData) => {
    saveRestaurantData(newData);
    setData(newData);
  };

  return { data, updateData, resetData: () => updateData(DEFAULT_DATA) };
}
