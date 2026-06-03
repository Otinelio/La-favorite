import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { b as createRouter, a as createRootRouteWithContext, u as useRouter, d as useRouterState, O as Outlet, H as HeadContent, S as Scripts, c as createFileRoute, l as lazyRouteComponent, L as Link } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { c as create, p as persist } from "../_libs/zustand.mjs";
import { A as AnimatePresence, m as motion } from "../_libs/framer-motion.mjs";
import { X, i as Menu, h as MapPin, P as Phone, M as Mail, e as Clock, V as Video, F as Facebook, m as ShoppingCart, k as Minus, l as Plus, j as MessageCircle } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const appCss = "/assets/styles-zlZQJckr.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const links = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/reserve", label: "Réservation" },
  { to: "/about", label: "À Propos" },
  { to: "/gallery", label: "Galerie" },
  { to: "/contact", label: "Contact" }
];
function Navbar() {
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [open, setOpen] = reactExports.useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const isHome = path === "/";
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const solid = scrolled || !isHome;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "header",
    {
      className: "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      style: {
        background: solid ? "var(--cream)" : "transparent",
        boxShadow: solid ? "0 4px 20px rgba(0,0,0,0.08)" : "none"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 py-4 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "flex items-center gap-3 group", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/logo_LaFavorite.png",
              alt: "Logo La Favorite",
              className: "h-24 w-auto rounded-md border border-white/20 bg-white/5"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden lg:flex items-center gap-8", children: links.map((l) => {
            const active = path === l.to;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: l.to,
                className: "relative text-sm font-semibold tracking-wide uppercase transition-colors",
                style: { color: solid ? "var(--charcoal)" : "#fff" },
                children: [
                  l.label,
                  active && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "absolute -bottom-1 left-0 right-0 h-[3px] rounded-full",
                      style: { background: "var(--gold)" }
                    }
                  )
                ]
              },
              l.to
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "btn-bordeaux text-sm", children: "Commander" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              className: "lg:hidden p-2",
              onClick: () => setOpen(!open),
              "aria-label": "Menu",
              style: { color: solid ? "var(--bordeaux)" : "#fff" },
              children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 28 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { size: 28 })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { height: 0, opacity: 0 },
            animate: { height: "auto", opacity: 1 },
            exit: { height: 0, opacity: 0 },
            transition: { duration: 0.3 },
            className: "lg:hidden overflow-hidden",
            style: { background: "var(--cream)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-6 flex flex-col gap-4", children: [
              links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: l.to,
                  onClick: () => setOpen(false),
                  className: "text-lg font-semibold py-2 border-b",
                  style: { color: "var(--charcoal)", borderColor: "var(--border)" },
                  children: l.label
                },
                l.to
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", onClick: () => setOpen(false), className: "btn-bordeaux justify-center mt-2", children: "Commander" })
            ] })
          }
        ) })
      ]
    }
  );
}
const WA_PHONE = "22870759999";
const PHONE_DISPLAY = "+228 70 75 99 99";
const EMAIL = "lafavorite.resto@gmail.com";
const ADDRESS = "Agoe Cacaveli, Route Bodjona, 200m après le carrefour Bodjona (non loin de la Cour d'Appel), Lomé, Togo";
function waLink(text) {
  return `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`;
}
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { style: { background: "var(--bordeaux)", color: "var(--cream)" }, className: "relative overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wax-pattern absolute inset-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3 mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: "/logo_LaFavorite.png",
            alt: "Logo La Favorite",
            className: "h-24 w-auto rounded-md border border-white/20 bg-white/5"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "italic text-sm opacity-90", style: { color: "var(--gold)" }, children: "Là où chaque client est un privilégié" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-4 opacity-80", children: "Bar · Restaurant · Lounge" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-lg font-bold mb-4", style: { fontFamily: "var(--font-display)", color: "var(--gold)" }, children: "Liens rapides" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:underline", children: "Accueil" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "hover:underline", children: "Menu" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reserve", className: "hover:underline", children: "Réservation" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/about", className: "hover:underline", children: "À Propos" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/gallery", className: "hover:underline", children: "Galerie" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "hover:underline", children: "Contact" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-lg font-bold mb-4", style: { fontFamily: "var(--font-display)", color: "var(--gold)" }, children: "Contact" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 18, style: { color: "var(--gold)" }, className: "shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: ADDRESS })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 18, style: { color: "var(--gold)" } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `tel:${PHONE_DISPLAY.replace(/\s/g, "")}`, children: PHONE_DISPLAY })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 18, style: { color: "var(--gold)" } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `mailto:${EMAIL}`, children: EMAIL })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 18, style: { color: "var(--gold)" } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Tous les jours · 09h00 – 01h00" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-lg font-bold mb-4", style: { fontFamily: "var(--font-display)", color: "var(--gold)" }, children: "Suivez-nous" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "https://www.tiktok.com/@la.favorite228", target: "_blank", rel: "noreferrer", "aria-label": "TikTok", className: "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors hover:bg-white/10", style: { borderColor: "var(--gold)", color: "var(--gold)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { size: 18 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "https://facebook.com/lafavoritebarresto", target: "_blank", rel: "noreferrer", "aria-label": "Facebook", className: "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors hover:bg-white/10", style: { borderColor: "var(--gold)", color: "var(--gold)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facebook, { size: 18 }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mt-6 opacity-70", children: "TikTok: @la.favorite228" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative border-t border-white/10 text-center py-4 text-xs opacity-80", children: "© 2025 La Favorite – Tous droits réservés" })
  ] });
}
const useCart = create()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      add: (item) => set((s) => {
        const ex = s.items.find((i) => i.id === item.id);
        if (ex) return { items: s.items.map((i) => i.id === item.id ? { ...i, qty: i.qty + 1 } : i) };
        return { items: [...s.items, { ...item, qty: 1 }] };
      }),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      setQty: (id, qty) => set((s) => ({
        items: qty <= 0 ? s.items.filter((i) => i.id !== id) : s.items.map((i) => i.id === id ? { ...i, qty } : i)
      })),
      clear: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
      total: () => get().items.reduce((s, i) => s + i.price * i.qty, 0)
    }),
    { name: "lafavorite_cart" }
  )
);
const CATEGORIES = [
  { id: "entrees", label: "Entrées" },
  { id: "locaux", label: "Plats Locaux" },
  { id: "grillades", label: "Grillades" },
  { id: "poissons", label: "Poissons & Fruits de mer" },
  { id: "burgers", label: "Sandwichs & Burgers" },
  { id: "desserts", label: "Desserts" },
  { id: "chaudes", label: "Boissons chaudes" },
  { id: "bieres", label: "Bières & Sodas" },
  { id: "cocktails", label: "Cocktails & Spiritueux" }
];
const img = (q) => `https://images.unsplash.com/${q}?auto=format&fit=crop&w=800&q=70`;
const MENU = [
  // ENTREES
  { id: "e1", name: "Salade de gésiers", description: "Gésiers de volaille marinés sur lit de salade fraîche", price: 2500, category: "entrees", image: img("photo-1505253716362-afaea1d3d1af") },
  { id: "e2", name: "Brochettes de boeuf (6 pièces)", description: "Boeuf mariné aux épices locales", price: 2500, category: "entrees", image: img("photo-1529692236671-f1f6cf9683ba") },
  { id: "e3", name: "Ailes de poulet grillées", description: "Marinées maison, sauce piquante optionnelle", price: 3e3, category: "entrees", image: img("photo-1567620832903-9fc6debc209f") },
  { id: "e4", name: "Accras de crevettes", description: "Beignets croustillants de crevettes", price: 2e3, category: "entrees", image: img("photo-1625938144755-652e08e359b7") },
  // LOCAUX
  { id: "l1", name: "Ayimolu au poisson fumé", description: "Riz aux haricots, sauce tomate et poisson fumé", price: 2500, category: "locaux", image: img("photo-1604908176997-125f25cc6f3d") },
  { id: "l2", name: "Gboma dessi (poulet ou boeuf)", description: "Sauce épinards togolaise traditionnelle", price: 3500, category: "locaux", image: img("photo-1574484284002-952d92456975") },
  { id: "l3", name: "Riz sauce arachide", description: "Sauce onctueuse à l'arachide", price: 2500, category: "locaux", image: img("photo-1596797038530-2c107229654b") },
  { id: "l4", name: "Riz sauce tomate poulet", description: "Classique réconfortant", price: 2500, category: "locaux", image: img("photo-1546069901-ba9599a7e63c") },
  { id: "l5", name: "Fufu sauce gombo", description: "Pâte de manioc, sauce gombo savoureuse", price: 3e3, category: "locaux", image: img("photo-1565557623262-b51c2513a641") },
  { id: "l6", name: "Atiéké poisson braisé", description: "Semoule de manioc et poisson braisé", price: 3500, category: "locaux", image: img("photo-1559847844-5315695dadae") },
  // GRILLADES
  { id: "g1", name: "Poulet braisé entier", description: "Mariné 24h, braisé au feu de bois", price: 7500, category: "grillades", image: img("photo-1598103442097-8b74394b95c6") },
  { id: "g2", name: "Demi-poulet braisé", description: "Pour une personne, accompagné d'attiéké", price: 4500, category: "grillades", image: img("photo-1604908554007-1c66ce03b4d0") },
  { id: "g3", name: "Côtes de porc grillées", description: "Servies avec frites maison", price: 5e3, category: "grillades", image: img("photo-1544025162-d76694265947") },
  { id: "g4", name: "Brochettes mixtes (boeuf + poulet)", description: "Assortiment de viandes marinées", price: 4e3, category: "grillades", image: img("photo-1555939594-58d7cb561ad1") },
  { id: "g5", name: "Gigot d'agneau grillé", description: "Tendre et parfumé aux herbes", price: 8e3, category: "grillades", image: img("photo-1514516345957-556ca7d90a29") },
  // POISSONS
  { id: "p1", name: "Tilapia braisé entier", description: "Poisson frais du jour, citron et persil", price: 5e3, category: "poissons", image: img("photo-1535399831218-d4bef999169c") },
  { id: "p2", name: "Crevettes sautées à l'ail", description: "Crevettes fraîches, ail et persillade", price: 6e3, category: "poissons", image: img("photo-1633504581786-316c8002b1b9") },
  { id: "p3", name: "Capitaine grillé", description: "Filet de capitaine, sauce maison", price: 6500, category: "poissons", image: img("photo-1559737558-2f5a35f4523b") },
  { id: "p4", name: "Calamars frits", description: "Croustillants, mayonnaise citronnée", price: 5500, category: "poissons", image: img("photo-1625944525533-473d0a5b2d8d") },
  // BURGERS
  { id: "b1", name: "Burger poulet croustillant", description: "Poulet pané, cheddar, salade, frites", price: 3e3, category: "burgers", image: img("photo-1606755962773-d324e0a13086") },
  { id: "b2", name: "Burger boeuf", description: "Steak haché, cheddar, oignons confits", price: 3500, category: "burgers", image: img("photo-1568901346375-23c9450c58cd") },
  { id: "b3", name: "Sandwich jambon-fromage", description: "Pain frais, jambon, emmental", price: 2e3, category: "burgers", image: img("photo-1528735602780-2552fd46c7af") },
  { id: "b4", name: "Wrap poulet César", description: "Poulet, salade romaine, sauce César", price: 2500, category: "burgers", image: img("photo-1626700051175-6818013e1d4f") },
  // DESSERTS
  { id: "d1", name: "Salade de fruits frais", description: "Fruits de saison du Togo", price: 1500, category: "desserts", image: img("photo-1564093497595-593b96d80180") },
  { id: "d2", name: "Gâteau du jour", description: "Préparé par notre pâtissier", price: 1500, category: "desserts", image: img("photo-1565958011703-44f9829ba187") },
  { id: "d3", name: "Glace 2 boules", description: "Vanille, chocolat ou fraise", price: 1e3, category: "desserts", image: img("photo-1501443762994-82bd5dace89a") },
  // CHAUDES
  { id: "c1", name: "Café noir", description: "Espresso intense", price: 500, category: "chaudes", image: img("photo-1509042239860-f550ce710b93") },
  { id: "c2", name: "Café au lait", description: "Onctueux et crémeux", price: 700, category: "chaudes", image: img("photo-1495474472287-4d71bcdd2085") },
  { id: "c3", name: "Thé", description: "Sélection de thés noirs et verts", price: 500, category: "chaudes", image: img("photo-1576092768241-dec231879fc3") },
  { id: "c4", name: "Chocolat chaud", description: "Chocolat fondant maison", price: 700, category: "chaudes", image: img("photo-1542990253-0d0f5be5f0ed") },
  // BIERES
  { id: "bi1", name: "Bière Castel (33cl)", description: "Bière locale rafraîchissante", price: 1e3, category: "bieres", image: img("photo-1608270586620-248524c67de9") },
  { id: "bi2", name: "Bière Flag (33cl)", description: "Classique togolaise", price: 1e3, category: "bieres", image: img("photo-1535958636474-b021ee887b13") },
  { id: "bi3", name: "Guinness (50cl)", description: "Stout corsée", price: 1500, category: "bieres", image: img("photo-1571613914063-37495433a8b0") },
  { id: "bi4", name: "Coca-Cola / Fanta / Sprite (33cl)", description: "Sodas bien frais", price: 500, category: "bieres", image: img("photo-1622483767028-3f66f32aef97") },
  { id: "bi5", name: "Eau minérale (50cl)", description: "Plate ou pétillante", price: 500, category: "bieres", image: img("photo-1548839140-29a749e1cf4d") },
  { id: "bi6", name: "Jus naturels (bissap, gingembre, tamarin)", description: "Préparés maison chaque matin", price: 1e3, category: "bieres", image: img("photo-1622597467836-f3e6c1c11e07") },
  // COCKTAILS
  { id: "co1", name: "Mojito maison", description: "Rhum, menthe fraîche, citron vert", price: 3e3, category: "cocktails", image: img("photo-1551538827-9c037cb4f32a") },
  { id: "co2", name: "Cocktail passion-gingembre", description: "Création signature La Favorite", price: 2500, category: "cocktails", image: img("photo-1587223962930-cb7f31384c19") },
  { id: "co3", name: "Whisky (dose)", description: "Sélection de whiskies", price: 2500, category: "cocktails", image: img("photo-1527281400683-1aae777175f8") },
  { id: "co4", name: "Gin tonic", description: "Gin premium, tonic glacé", price: 3e3, category: "cocktails", image: img("photo-1514362545857-3bc16c4c7d1b") },
  { id: "co5", name: "Vin rouge (verre)", description: "Sélection du sommelier", price: 2e3, category: "cocktails", image: img("photo-1510812431401-41d2bd2722f3") },
  { id: "co6", name: "Champagne (coupe)", description: "Bulles fines pour célébrer", price: 5e3, category: "cocktails", image: img("photo-1592483648224-61bf8287bc4d") }
];
const formatFCFA = (n) => `${n.toLocaleString("fr-FR")} FCFA`;
function CartDrawer() {
  const { items, isOpen, close, setQty, total, clear } = useCart();
  const [mode, setMode] = reactExports.useState("Sur place");
  const [name, setName] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [address, setAddress] = reactExports.useState("");
  const send = () => {
    if (items.length === 0) return;
    const lines = items.map((i) => `${i.name} x${i.qty} - ${formatFCFA(i.price * i.qty)}`).join("\n");
    const msg = `Bonjour La Favorite, je souhaite commander:
${lines}
Total: ${formatFCFA(total())}
Mode: ${mode}
Nom: ${name}
Telephone: ${phone}${mode === "Livraison" ? `
Adresse: ${address}` : ""}`;
    window.open(waLink(msg), "_blank");
    clear();
    close();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: close,
        className: "fixed inset-0 bg-black/50 z-[60]"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.aside,
      {
        initial: { x: "100%" },
        animate: { x: 0 },
        exit: { x: "100%" },
        transition: { type: "tween", duration: 0.3 },
        className: "fixed right-0 top-0 bottom-0 w-full max-w-md z-[70] flex flex-col",
        style: { background: "var(--cream)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex items-center justify-between p-5 border-b", style: { borderColor: "var(--gold)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-2xl font-bold flex items-center gap-2", style: { fontFamily: "var(--font-display)", color: "var(--bordeaux)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 22 }),
              " Mon Panier"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: close, className: "p-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 26 }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-5 space-y-3", children: [
            items.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center opacity-60 mt-10", children: "Votre panier est vide" }),
            items.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-4 flex items-center justify-between gap-3", style: { border: "1px solid var(--border)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold truncate", children: i.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "var(--gold)" }, children: formatFCFA(i.price) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setQty(i.id, i.qty - 1), className: "w-7 h-7 rounded-full border flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 14 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 text-center font-semibold", children: i.qty }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setQty(i.id, i.qty + 1), className: "w-7 h-7 rounded-full border flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 }) })
              ] })
            ] }, i.id)),
            items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-4 space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: ["Sur place", "A emporter", "Livraison"].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  onClick: () => setMode(m),
                  className: "text-xs py-2 px-2 rounded-full font-semibold transition-colors",
                  style: {
                    background: mode === m ? "var(--bordeaux)" : "transparent",
                    color: mode === m ? "var(--cream)" : "var(--charcoal)",
                    border: `1.5px solid ${mode === m ? "var(--bordeaux)" : "var(--gold)"}`
                  },
                  children: m
                },
                m
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: name, onChange: (e) => setName(e.target.value), placeholder: "Votre nom", className: "w-full p-3 rounded-lg border bg-white" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: phone, onChange: (e) => setPhone(e.target.value), placeholder: "Téléphone (+228...)", className: "w-full p-3 rounded-lg border bg-white" }),
              mode === "Livraison" && /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: address, onChange: (e) => setAddress(e.target.value), placeholder: "Adresse de livraison", className: "w-full p-3 rounded-lg border bg-white" })
            ] })
          ] }),
          items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "p-5 border-t", style: { borderColor: "var(--gold)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-xl", style: { color: "var(--bordeaux)" }, children: formatFCFA(total()) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: send, className: "btn-gold w-full justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 18 }),
              " Commander via WhatsApp"
            ] })
          ] })
        ]
      }
    )
  ] }) });
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center px-4", style: { background: "var(--cream)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold", style: { color: "var(--bordeaux)", fontFamily: "var(--font-display)" }, children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold", children: "Page introuvable" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm opacity-70", children: "Cette page n'existe pas ou a été déplacée." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "btn-gold mt-6", children: "Retour à l'accueil" })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center px-4", style: { background: "var(--cream)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold", children: "Une erreur est survenue" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
      router2.invalidate();
      reset();
    }, className: "btn-gold mt-6", children: "Réessayer" })
  ] }) });
}
const Route$9 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#8B2332" },
      { title: "La Favorite — Bar Restaurant à Lomé, Togo" },
      { name: "description", content: "La Favorite, bar restaurant à Agoe Cacaveli, Lomé. Cuisine locale et internationale, cocktails, ambiance chic et chaleureuse." },
      { property: "og:title", content: "La Favorite — Bar Restaurant à Lomé" },
      { property: "og:description", content: "Là où chaque client est un privilégié." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/logo_LaFavorite.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/logo_LaFavorite.png" }
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Lato:wght@400;700;900&display=swap"
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/logo_LaFavorite.png" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Lato:wght@400;700;900&display=swap"
      },
      { rel: "stylesheet", href: appCss }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "fr", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$9.useRouteContext();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const hideChrome = path.startsWith("/table") || path.startsWith("/reception") || path.startsWith("/admin");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(QueryClientProvider, { client: queryClient, children: [
    !hideChrome && /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}, path) }),
    !hideChrome && /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
    !hideChrome && /* @__PURE__ */ jsxRuntimeExports.jsx(CartDrawer, {})
  ] });
}
const $$splitComponentImporter$8 = () => import("./reserve-DcFhwaQI.mjs");
const Route$8 = createFileRoute("/reserve")({
  head: () => ({
    meta: [{
      title: "Réservation — La Favorite"
    }, {
      name: "description",
      content: "Réservez votre table à La Favorite, Agoe Cacaveli, Lomé."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./reception-D7ECCb4A.mjs");
const Route$7 = createFileRoute("/reception")({
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./menu-fX8mvjVI.mjs");
const Route$6 = createFileRoute("/menu")({
  head: () => ({
    meta: [{
      title: "Menu — La Favorite Lomé"
    }, {
      name: "description",
      content: "Découvrez notre carte complète : plats locaux, grillades, cocktails et bien plus."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./gallery-BWN8WRW4.mjs");
const Route$5 = createFileRoute("/gallery")({
  head: () => ({
    meta: [{
      title: "Galerie — La Favorite"
    }, {
      name: "description",
      content: "Plats, ambiance, bar et événements à La Favorite."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./contact-BQ2W0y_J.mjs");
const Route$4 = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact — La Favorite Lomé"
    }, {
      name: "description",
      content: "Adresse, téléphone, horaires de La Favorite à Agoe Cacaveli, Lomé."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./admin--Lbt4eBu.mjs");
const Route$3 = createFileRoute("/admin")({
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./about-TfnpYuGo.mjs");
const Route$2 = createFileRoute("/about")({
  head: () => ({
    meta: [{
      title: "À Propos — La Favorite"
    }, {
      name: "description",
      content: "Découvrez l'histoire de La Favorite, restaurant chic au cœur de Lomé."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./index-CXWMqTOu.mjs");
const Route$1 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "La Favorite — Bar Restaurant à Lomé, Togo"
    }, {
      name: "description",
      content: "Cuisine locale, grillades, cocktails dans un cadre chic à Agoe Cacaveli, Lomé."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./table._tableNumber-B9Ep5a8A.mjs");
const Route = createFileRoute("/table/$tableNumber")({
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const ReserveRoute = Route$8.update({
  id: "/reserve",
  path: "/reserve",
  getParentRoute: () => Route$9
});
const ReceptionRoute = Route$7.update({
  id: "/reception",
  path: "/reception",
  getParentRoute: () => Route$9
});
const MenuRoute = Route$6.update({
  id: "/menu",
  path: "/menu",
  getParentRoute: () => Route$9
});
const GalleryRoute = Route$5.update({
  id: "/gallery",
  path: "/gallery",
  getParentRoute: () => Route$9
});
const ContactRoute = Route$4.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$9
});
const AdminRoute = Route$3.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$9
});
const AboutRoute = Route$2.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$9
});
const IndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$9
});
const TableTableNumberRoute = Route.update({
  id: "/table/$tableNumber",
  path: "/table/$tableNumber",
  getParentRoute: () => Route$9
});
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  AdminRoute,
  ContactRoute,
  GalleryRoute,
  MenuRoute,
  ReceptionRoute,
  ReserveRoute,
  TableTableNumberRoute
};
const routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  ADDRESS as A,
  CATEGORIES as C,
  EMAIL as E,
  MENU as M,
  PHONE_DISPLAY as P,
  Route as R,
  formatFCFA as f,
  router as r,
  useCart as u,
  waLink as w
};
