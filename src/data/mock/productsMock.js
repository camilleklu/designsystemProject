// productsMock.js
export const productsMock = [
  {
    id: 1,
    title: "Plateau de Sushi Mix",
    price: 24.9,
    reviews: 156,
    description:
      "Un assortiment frais et raffiné préparé avec soin : sashimis fondants, makis gourmands et nigiris délicats. Chaque bouchée marie la saveur authentique du Japon à la fraîcheur des meilleurs ingrédients.",
    highlights: [
      "🐟 Poisson ultra frais, découpé du jour",
      "🍱 Parfait pour partager entre amis ou en couple",
      "🌿 Ingrédients premium et équilibrés",
      "🚚 Disponible à emporter ou en livraison",
    ],
    variantsTitle: "Type de sushi",
    variants: ["Thon", "Saumon", "Crevette", "Avocat", "Anguille"],
    images: [
      {
        src: "../src/assets/img/4c935df9569d076d3e57781c9314163d.jpg",
        alt: "Plateau de sushi varié",
      },
      {
        src: "../src/assets/img/79f4dd5f9a73c3e90d4a9a931f2133ef.jpg",
        alt: "Détail des sushis",
      },
      {
        src: "../src/assets/img/b4b9c6e74f58bddc08e10d0f9e569925.jpg",
        alt: "Sushis frais",
      },
    ],
    category: "Sushi",
  },
  {
    id: 2,
    title: "Pizza Margherita",
    price: 14.5,
    reviews: 89,
    description:
      "La classique italienne revisitée avec une pâte fine et croustillante, une sauce tomate maison et du fromage mozzarella di bufala fondant. Simplicité et authenticité pour les puristes.",
    highlights: [
      "🍅 Sauce tomate faite maison",
      "🧀 Mozzarella di bufala premium",
      "🌿 Basilic frais du jardin",
      "🔥 Cuisson au feu de bois",
    ],
    variantsTitle: "Type de pizza",
    variants: ["Classique", "Extra fromage", "Sans gluten"],
    images: [
      {
        src: "https://i.pinimg.com/736x/d9/db/94/d9db947145fb931a2bd2b0dc46b59ac0.jpg",
        alt: "Pizza margherita fraîche",
      },
      {
        src: "https://i.pinimg.com/736x/d4/54/74/d454748f194c6a390592926e40e7fb4b.jpg",
        alt: "Détail de la pizza",
      },
      {
        src: "https://i.pinimg.com/736x/98/20/22/9820222121524403cfb211b91763eb6f.jpg",
        alt: "Pizza coupée en parts",
      },
    ],
    category: "Pizza",
  },
  {
    id: 3,
    title: "Burger Gourmet",
    price: 18.9,
    reviews: 203,
    description:
      "Un burger exceptionnel avec un steak haché de bœur charolais, cheddar affiné, bacon croustillant et notre sauce signature. Servi avec des frites maison et une salade fraîche.",
    highlights: [
      "🥩 Steak de bœuf charolais 180g",
      "🧀 Cheddar affiné 12 mois",
      "🥓 Bacon croustillant",
      "🍟 Frites maison coupées à la main",
    ],
    variantsTitle: "Type de burger",
    variants: ["Bœuf", "Poulet", "Végétarien", "Double viande"],
    images: [
      {
        src: "https://i.pinimg.com/1200x/b8/b2/2b/b8b22bb57bd8550ad59a1b63b9f81d44.jpg",
        alt: "Burger gourmet appétissant",
      },
      {
        src: "https://i.pinimg.com/1200x/83/49/37/834937748f38852436bb16d6d0b1616e.jpg",
        alt: "Intérieur du burger",
      },
      {
        src: "https://i.pinimg.com/1200x/b2/35/6e/b2356e63b5fb4dcecf61878ac399e202.jpg",
        alt: "Burger avec frites",
      },
    ],
    category: "Burgers",
  },
  {
    id: 4,
    title: "Poulet Teriyaki Maison",
    price: 16.5,
    reviews: 89,
    description:
      "Poulet mariné dans une sauce teriyaki maison, accompagné de riz jasmin parfumé et de légumes sautés croquants. Un équilibre parfait entre sucré et salé.",
    highlights: [
      "🍗 Poulet mariné 24h dans notre sauce teriyaki secrète",
      "🍚 Riz jasmin bio cuit à la vapeur",
      "🥬 Légumes de saison sautés au wok",
      "👨‍🍳 Recette authentique japonaise",
    ],
    variantsTitle: "Accompagnement",
    variants: ["Riz blanc", "Riz complet", "Nouilles sautées", "Salade"],
    images: [
      {
        src: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&h=400&fit=crop",
        alt: "Poulet teriyaki avec riz et légumes",
      },
      {
        src: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500&h=400&fit=crop",
        alt: "Détail du poulet teriyaki",
      },
      {
        src: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&h=400&fit=crop",
        alt: "Présentation du plat teriyaki",
      },
    ],
    category: "Plats asiatiques",
  },
  {
    id: 5,
    title: "Salade César Gourmande",
    price: 14.9,
    reviews: 142,
    description:
      "Une salade César revisitée avec des laitues croquantes, poulet grillé, parmesan en copeaux, croûtons maison et notre sauce César crémeuse.",
    highlights: [
      "🥬 Laitue romaine et frisée ultra fraîche",
      "🍗 Poulet grillé mariné aux herbes",
      "🧀 Parmesan Reggiano en copeaux",
      "🍞 Croûtons maison à l'ail",
    ],
    variantsTitle: "Personnalisation",
    variants: ["Extra poulet", "Sans croûtons", "Végétarien", "Extra sauce"],
    images: [
      {
        src: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&h=400&fit=crop",
        alt: "Salade César gourmande",
      },
      {
        src: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&h=400&fit=crop",
        alt: "Détail de la salade César",
      },
      {
        src: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&h=400&fit=crop",
        alt: "Ingredients de la salade",
      },
    ],
    category: "Salades",
  },
  {
    id: 6,
    title: "Pâtes Carbonara Authentiques",
    price: 15.9,
    reviews: 178,
    description:
      "Spaghetti al dente nappés d'une crème onctueuse au guanciale, jaune d'œuf et pecorino romano. La vraie carbonara italienne comme à Rome.",
    highlights: [
      "🍝 Spaghetti de qualité premium",
      "🥓 Guanciale (joue de porc) traditionnel",
      "🧀 Pecorino Romano AOP",
      "🇮🇹 Recette 100% authentique italienne",
    ],
    variantsTitle: "Type de pâtes",
    variants: ["Spaghetti", "Tagliatelles", "Penne", "Fettuccine"],
    images: [
      {
        src: "https://i.pinimg.com/1200x/c6/3b/66/c63b6642e17c6febb23f74a5106dd4b6.jpg",
        alt: "Pâtes carbonara crémeuses",
      },
      {
        src: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&h=400&fit=crop",
        alt: "Détail des pâtes carbonara",
      },
      {
        src: "https://images.unsplash.com/photo-1588013273468-315fd88ea34c?w=500&h=400&fit=crop",
        alt: "Présentation des pâtes",
      },
    ],
    category: "Pâtes",
  },
  {
    id: 7,
    title: "Tacos Gourmet Français",
    price: 13.5,
    reviews: 221,
    description:
      "Notre version revisitée du tacos français : viande choix, frites, sauces maison et fromage fondu, le tout grillé pour un résultat croustillant.",
    highlights: [
      "🥩 Viande de bœuf sélectionnée",
      "🍟 Frites croustillantes à l'intérieur",
      "🧀 Blend de fromages fondants",
      "🌶️ 8 sauces maison au choix",
    ],
    variantsTitle: "Viande",
    variants: ["Bœuf", "Poulet", "Merguez", "Végétarien", "Mixte"],
    images: [
      {
        src: "https://i.pinimg.com/1200x/88/be/84/88be84ee82a554e33919e94fa6037e7d.jpg",
        alt: "Tacos gourmet ouvert",
      },
      {
        src: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=500&h=400&fit=crop",
        alt: "Tacos grillé et croustillant",
      },
      {
        src: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500&h=400&fit=crop",
        alt: "Intérieur du tacos",
      },
    ],
    category: "Tacos",
  },
  {
    id: 8,
    title: "Bowl Poké Saumon Avocat",
    price: 17.9,
    reviews: 134,
    description:
      "Bowl healthy et coloré avec du saumon frais mariné, avocat crémeux, riz vinaigré et légumes croquants. Une explosion de fraîcheur hawaïenne.",
    highlights: [
      "🐟 Saumon frais mariné au soja et sésame",
      "🥑 Avocat mûr à point",
      "🍚 Riz sushi vinaigré",
      "🌱 Légumes bio de saison",
    ],
    variantsTitle: "Base",
    variants: ["Riz blanc", "Riz complet", "Quinoa", "Salade"],
    images: [
      {
        src: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&h=400&fit=crop",
        alt: "Bowl poké coloré",
      },
      {
        src: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=500&h=400&fit=crop",
        alt: "Détail du poké saumon",
      },
      {
        src: "https://images.unsplash.com/photo-1563379091339-03246963d96f?w=500&h=400&fit=crop",
        alt: "Ingredients du poké",
      },
    ],
    category: "Bowls",
  },
  {
    id: 9,
    title: "Assiette de Brunch Complet",
    price: 19.9,
    reviews: 167,
    description:
      "Le brunch parfait : œufs brouillés crémeux, bacon croustillant, avocat, tomates confites, champignons sautés et pain de mie grillé.",
    highlights: [
      "🍳 Œufs brouillés bio extra crémeux",
      "🥓 Bacon sélectionné et croustillant",
      "🥑 Avocat frais et toasté",
      "🍞 Pain de mie artisanal grillé",
    ],
    variantsTitle: "Préférence œufs",
    variants: ["Brouillés", "Au plat", "Omelette", "Bénédicte"],
    images: [
      {
        src: "https://images.unsplash.com/photo-1551782450-17144efb9c50?w=500&h=400&fit=crop",
        alt: "Assiette de brunch complète",
      },
      {
        src: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=500&h=400&fit=crop",
        alt: "Détail des œufs brouillés",
      },
      {
        src: "https://images.unsplash.com/photo-1525352394530-2e55c6fa63e5?w=500&h=400&fit=crop",
        alt: "Présentation du brunch",
      },
    ],
    category: "Brunch",
  },
];
