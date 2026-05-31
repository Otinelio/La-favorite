export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  available?: boolean;
};

export const CATEGORIES = [
  { id: 'entrees', label: 'Entrées' },
  { id: 'locaux', label: 'Plats Locaux' },
  { id: 'grillades', label: 'Grillades' },
  { id: 'poissons', label: 'Poissons & Fruits de mer' },
  { id: 'burgers', label: 'Sandwichs & Burgers' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'chaudes', label: 'Boissons chaudes' },
  { id: 'bieres', label: 'Bières & Sodas' },
  { id: 'cocktails', label: 'Cocktails & Spiritueux' },
];

const img = (q: string) => `https://images.unsplash.com/${q}?auto=format&fit=crop&w=800&q=70`;

export const MENU: MenuItem[] = [
  // ENTREES
  { id: 'e1', name: 'Salade de gésiers', description: 'Gésiers de volaille marinés sur lit de salade fraîche', price: 2500, category: 'entrees', image: img('photo-1505253716362-afaea1d3d1af') },
  { id: 'e2', name: 'Brochettes de boeuf (6 pièces)', description: 'Boeuf mariné aux épices locales', price: 2500, category: 'entrees', image: img('photo-1529692236671-f1f6cf9683ba') },
  { id: 'e3', name: 'Ailes de poulet grillées', description: 'Marinées maison, sauce piquante optionnelle', price: 3000, category: 'entrees', image: img('photo-1567620832903-9fc6debc209f') },
  { id: 'e4', name: 'Accras de crevettes', description: 'Beignets croustillants de crevettes', price: 2000, category: 'entrees', image: img('photo-1625938144755-652e08e359b7') },
  // LOCAUX
  { id: 'l1', name: 'Ayimolu au poisson fumé', description: 'Riz aux haricots, sauce tomate et poisson fumé', price: 2500, category: 'locaux', image: img('photo-1604908176997-125f25cc6f3d') },
  { id: 'l2', name: 'Gboma dessi (poulet ou boeuf)', description: 'Sauce épinards togolaise traditionnelle', price: 3500, category: 'locaux', image: img('photo-1574484284002-952d92456975') },
  { id: 'l3', name: 'Riz sauce arachide', description: 'Sauce onctueuse à l\'arachide', price: 2500, category: 'locaux', image: img('photo-1596797038530-2c107229654b') },
  { id: 'l4', name: 'Riz sauce tomate poulet', description: 'Classique réconfortant', price: 2500, category: 'locaux', image: img('photo-1546069901-ba9599a7e63c') },
  { id: 'l5', name: 'Fufu sauce gombo', description: 'Pâte de manioc, sauce gombo savoureuse', price: 3000, category: 'locaux', image: img('photo-1565557623262-b51c2513a641') },
  { id: 'l6', name: 'Atiéké poisson braisé', description: 'Semoule de manioc et poisson braisé', price: 3500, category: 'locaux', image: img('photo-1559847844-5315695dadae') },
  // GRILLADES
  { id: 'g1', name: 'Poulet braisé entier', description: 'Mariné 24h, braisé au feu de bois', price: 7500, category: 'grillades', image: img('photo-1598103442097-8b74394b95c6') },
  { id: 'g2', name: 'Demi-poulet braisé', description: 'Pour une personne, accompagné d\'attiéké', price: 4500, category: 'grillades', image: img('photo-1604908554007-1c66ce03b4d0') },
  { id: 'g3', name: 'Côtes de porc grillées', description: 'Servies avec frites maison', price: 5000, category: 'grillades', image: img('photo-1544025162-d76694265947') },
  { id: 'g4', name: 'Brochettes mixtes (boeuf + poulet)', description: 'Assortiment de viandes marinées', price: 4000, category: 'grillades', image: img('photo-1555939594-58d7cb561ad1') },
  { id: 'g5', name: 'Gigot d\'agneau grillé', description: 'Tendre et parfumé aux herbes', price: 8000, category: 'grillades', image: img('photo-1514516345957-556ca7d90a29') },
  // POISSONS
  { id: 'p1', name: 'Tilapia braisé entier', description: 'Poisson frais du jour, citron et persil', price: 5000, category: 'poissons', image: img('photo-1535399831218-d4bef999169c') },
  { id: 'p2', name: 'Crevettes sautées à l\'ail', description: 'Crevettes fraîches, ail et persillade', price: 6000, category: 'poissons', image: img('photo-1633504581786-316c8002b1b9') },
  { id: 'p3', name: 'Capitaine grillé', description: 'Filet de capitaine, sauce maison', price: 6500, category: 'poissons', image: img('photo-1559737558-2f5a35f4523b') },
  { id: 'p4', name: 'Calamars frits', description: 'Croustillants, mayonnaise citronnée', price: 5500, category: 'poissons', image: img('photo-1625944525533-473d0a5b2d8d') },
  // BURGERS
  { id: 'b1', name: 'Burger poulet croustillant', description: 'Poulet pané, cheddar, salade, frites', price: 3000, category: 'burgers', image: img('photo-1606755962773-d324e0a13086') },
  { id: 'b2', name: 'Burger boeuf', description: 'Steak haché, cheddar, oignons confits', price: 3500, category: 'burgers', image: img('photo-1568901346375-23c9450c58cd') },
  { id: 'b3', name: 'Sandwich jambon-fromage', description: 'Pain frais, jambon, emmental', price: 2000, category: 'burgers', image: img('photo-1528735602780-2552fd46c7af') },
  { id: 'b4', name: 'Wrap poulet César', description: 'Poulet, salade romaine, sauce César', price: 2500, category: 'burgers', image: img('photo-1626700051175-6818013e1d4f') },
  // DESSERTS
  { id: 'd1', name: 'Salade de fruits frais', description: 'Fruits de saison du Togo', price: 1500, category: 'desserts', image: img('photo-1564093497595-593b96d80180') },
  { id: 'd2', name: 'Gâteau du jour', description: 'Préparé par notre pâtissier', price: 1500, category: 'desserts', image: img('photo-1565958011703-44f9829ba187') },
  { id: 'd3', name: 'Glace 2 boules', description: 'Vanille, chocolat ou fraise', price: 1000, category: 'desserts', image: img('photo-1501443762994-82bd5dace89a') },
  // CHAUDES
  { id: 'c1', name: 'Café noir', description: 'Espresso intense', price: 500, category: 'chaudes', image: img('photo-1509042239860-f550ce710b93') },
  { id: 'c2', name: 'Café au lait', description: 'Onctueux et crémeux', price: 700, category: 'chaudes', image: img('photo-1495474472287-4d71bcdd2085') },
  { id: 'c3', name: 'Thé', description: 'Sélection de thés noirs et verts', price: 500, category: 'chaudes', image: img('photo-1576092768241-dec231879fc3') },
  { id: 'c4', name: 'Chocolat chaud', description: 'Chocolat fondant maison', price: 700, category: 'chaudes', image: img('photo-1542990253-0d0f5be5f0ed') },
  // BIERES
  { id: 'bi1', name: 'Bière Castel (33cl)', description: 'Bière locale rafraîchissante', price: 1000, category: 'bieres', image: img('photo-1608270586620-248524c67de9') },
  { id: 'bi2', name: 'Bière Flag (33cl)', description: 'Classique togolaise', price: 1000, category: 'bieres', image: img('photo-1535958636474-b021ee887b13') },
  { id: 'bi3', name: 'Guinness (50cl)', description: 'Stout corsée', price: 1500, category: 'bieres', image: img('photo-1571613914063-37495433a8b0') },
  { id: 'bi4', name: 'Coca-Cola / Fanta / Sprite (33cl)', description: 'Sodas bien frais', price: 500, category: 'bieres', image: img('photo-1622483767028-3f66f32aef97') },
  { id: 'bi5', name: 'Eau minérale (50cl)', description: 'Plate ou pétillante', price: 500, category: 'bieres', image: img('photo-1548839140-29a749e1cf4d') },
  { id: 'bi6', name: 'Jus naturels (bissap, gingembre, tamarin)', description: 'Préparés maison chaque matin', price: 1000, category: 'bieres', image: img('photo-1622597467836-f3e6c1c11e07') },
  // COCKTAILS
  { id: 'co1', name: 'Mojito maison', description: 'Rhum, menthe fraîche, citron vert', price: 3000, category: 'cocktails', image: img('photo-1551538827-9c037cb4f32a') },
  { id: 'co2', name: 'Cocktail passion-gingembre', description: 'Création signature La Favorite', price: 2500, category: 'cocktails', image: img('photo-1587223962930-cb7f31384c19') },
  { id: 'co3', name: 'Whisky (dose)', description: 'Sélection de whiskies', price: 2500, category: 'cocktails', image: img('photo-1527281400683-1aae777175f8') },
  { id: 'co4', name: 'Gin tonic', description: 'Gin premium, tonic glacé', price: 3000, category: 'cocktails', image: img('photo-1514362545857-3bc16c4c7d1b') },
  { id: 'co5', name: 'Vin rouge (verre)', description: 'Sélection du sommelier', price: 2000, category: 'cocktails', image: img('photo-1510812431401-41d2bd2722f3') },
  { id: 'co6', name: 'Champagne (coupe)', description: 'Bulles fines pour célébrer', price: 5000, category: 'cocktails', image: img('photo-1592483648224-61bf8287bc4d') },
];

export const formatFCFA = (n: number) => `${n.toLocaleString('fr-FR')} FCFA`;
