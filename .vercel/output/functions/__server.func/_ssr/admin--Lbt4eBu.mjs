import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PinEntry } from "./PinEntry-D3uet0U7.mjs";
import { C as CATEGORIES, f as formatFCFA, M as MENU } from "./router-BndDXh3u.mjs";
import { o as ordersStore } from "./ordersStore-DI_P1463.mjs";
import { U as UtensilsCrossed, R as ReceiptText, C as CalendarDays, n as Sparkles, S as Settings, l as Plus, T as Trash2 } from "../_libs/lucide-react.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__react-router.mjs";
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
import "../_libs/zustand.mjs";
const MENU_KEY = "lafavorite_menu";
const PROMO_KEY = "lafavorite_promo";
const SETTINGS_KEY = "lafavorite_settings";
function AdminPage() {
  const [ok, setOk] = reactExports.useState(false);
  if (!ok) return /* @__PURE__ */ jsxRuntimeExports.jsx(PinEntry, { pin: "9999", title: "Accès Admin", onSuccess: () => setOk(true) });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Admin, {});
}
function loadMenu() {
  if (typeof window === "undefined") return MENU;
  try {
    const v = localStorage.getItem(MENU_KEY);
    return v ? JSON.parse(v) : MENU;
  } catch {
    return MENU;
  }
}
function Admin() {
  const [tab, setTab] = reactExports.useState("menu");
  const tabs = [{
    id: "menu",
    label: "Menu",
    icon: UtensilsCrossed
  }, {
    id: "orders",
    label: "Commandes",
    icon: ReceiptText
  }, {
    id: "reservations",
    label: "Réservations",
    icon: CalendarDays
  }, {
    id: "promos",
    label: "Promotions",
    icon: Sparkles
  }, {
    id: "settings",
    label: "Paramètres",
    icon: Settings
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col md:flex-row", style: {
    background: "var(--cream)"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "md:w-64 md:min-h-screen p-5", style: {
      background: "var(--bordeaux)",
      color: "var(--cream)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold mb-6", style: {
        fontFamily: "var(--font-display)"
      }, children: "La Favorite Admin" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex md:flex-col gap-2 overflow-x-auto", children: tabs.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setTab(t.id), className: "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap text-left transition-colors", style: {
        background: tab === t.id ? "var(--gold)" : "transparent",
        color: tab === t.id ? "var(--bordeaux)" : "var(--cream)"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(t.icon, { size: 16 }),
        " ",
        t.label
      ] }, t.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 p-6 overflow-x-auto", children: [
      tab === "menu" && /* @__PURE__ */ jsxRuntimeExports.jsx(MenuMgmt, {}),
      tab === "orders" && /* @__PURE__ */ jsxRuntimeExports.jsx(OrdersLog, {}),
      tab === "reservations" && /* @__PURE__ */ jsxRuntimeExports.jsx(Reservations, {}),
      tab === "promos" && /* @__PURE__ */ jsxRuntimeExports.jsx(Promos, {}),
      tab === "settings" && /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsPanel, {})
    ] })
  ] });
}
function MenuMgmt() {
  const [items, setItems] = reactExports.useState(() => loadMenu());
  const [showAdd, setShowAdd] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({
    id: "",
    name: "",
    description: "",
    price: 0,
    category: "entrees",
    image: "",
    available: true
  });
  reactExports.useEffect(() => {
    localStorage.setItem(MENU_KEY, JSON.stringify(items));
  }, [items]);
  const toggle = (id) => setItems((xs) => xs.map((x) => x.id === id ? {
    ...x,
    available: x.available === false ? true : false
  } : x));
  const updatePrice = (id, price) => setItems((xs) => xs.map((x) => x.id === id ? {
    ...x,
    price
  } : x));
  const remove = (id) => setItems((xs) => xs.filter((x) => x.id !== id));
  const add = () => {
    if (!form.name) return;
    setItems((xs) => [...xs, {
      ...form,
      id: "t" + Date.now()
    }]);
    setShowAdd(false);
    setForm({
      id: "",
      name: "",
      description: "",
      price: 0,
      category: "entrees",
      image: "",
      available: true
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold", style: {
        fontFamily: "var(--font-display)",
        color: "var(--bordeaux)"
      }, children: "Gestion du Menu" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setShowAdd(true), className: "btn-gold text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 }),
        " Ajouter"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-xl overflow-hidden", style: {
      border: "1px solid var(--gold)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { style: {
        background: "var(--bordeaux)",
        color: "var(--cream)"
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Catégorie" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Nom" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Prix" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Disponible" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: items.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: CATEGORIES.find((c) => c.id === i.category)?.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 font-semibold", children: i.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", value: i.price, onChange: (e) => updatePrice(i.id, Number(e.target.value)), className: "w-24 p-1 border rounded" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => toggle(i.id), className: "text-xs px-2 py-1 rounded-full", style: {
          background: i.available === false ? "#dc2626" : "#16a34a",
          color: "white"
        }, children: i.available === false ? "Rupture" : "Disponible" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(i.id), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 16, style: {
          color: "#dc2626"
        } }) }) })
      ] }, i.id)) })
    ] }) }),
    showAdd && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4", onClick: () => setShowAdd(false), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-6 max-w-md w-full", onClick: (e) => e.stopPropagation(), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold mb-4", style: {
        color: "var(--bordeaux)",
        fontFamily: "var(--font-display)"
      }, children: "Nouveau plat" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { placeholder: "Nom", value: form.name, onChange: (e) => setForm({
          ...form,
          name: e.target.value
        }), className: "w-full p-3 border rounded-lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { placeholder: "Description", value: form.description, onChange: (e) => setForm({
          ...form,
          description: e.target.value
        }), className: "w-full p-3 border rounded-lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", placeholder: "Prix FCFA", value: form.price || "", onChange: (e) => setForm({
          ...form,
          price: Number(e.target.value)
        }), className: "w-full p-3 border rounded-lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.category, onChange: (e) => setForm({
          ...form,
          category: e.target.value
        }), className: "w-full p-3 border rounded-lg", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id, children: c.label }, c.id)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { placeholder: "URL Image", value: form.image, onChange: (e) => setForm({
          ...form,
          image: e.target.value
        }), className: "w-full p-3 border rounded-lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: add, className: "btn-gold w-full justify-center", children: "Ajouter" })
      ] })
    ] }) })
  ] });
}
function OrdersLog() {
  const [orders, setOrders] = reactExports.useState(() => ordersStore.list());
  reactExports.useEffect(() => {
    const id = setInterval(() => setOrders(ordersStore.list()), 3e3);
    return () => clearInterval(id);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold mb-4", style: {
      fontFamily: "var(--font-display)",
      color: "var(--bordeaux)"
    }, children: "Historique des Commandes" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-xl overflow-x-auto", style: {
      border: "1px solid var(--gold)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { style: {
        background: "var(--bordeaux)",
        color: "var(--cream)"
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Heure" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Table" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Client" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Total" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Statut" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        orders.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: new Date(o.time).toLocaleString("fr-FR") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: o.tableNumber }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: o.customerName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 font-bold", style: {
            color: "var(--bordeaux)"
          }, children: formatFCFA(o.total) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: o.status })
        ] }, o.id)),
        orders.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 5, className: "text-center p-6 opacity-60", children: "Aucune commande" }) })
      ] })
    ] }) })
  ] });
}
function Reservations() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold mb-4", style: {
      fontFamily: "var(--font-display)",
      color: "var(--bordeaux)"
    }, children: "Réservations" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "opacity-70", children: "Les réservations sont envoyées directement via WhatsApp au +228 70 75 99 99." })
  ] });
}
function Promos() {
  const [jeudiOn, setJeudiOn] = reactExports.useState(() => {
    if (typeof window === "undefined") return true;
    try {
      return JSON.parse(localStorage.getItem(PROMO_KEY) || '{"jeudi":true}').jeudi;
    } catch {
      return true;
    }
  });
  reactExports.useEffect(() => {
    localStorage.setItem(PROMO_KEY, JSON.stringify({
      jeudi: jeudiOn
    }));
  }, [jeudiOn]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold mb-4", style: {
      fontFamily: "var(--font-display)",
      color: "var(--bordeaux)"
    }, children: "Promotions" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-5 flex items-center justify-between", style: {
      border: "1px solid var(--gold)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold", children: "Jeudi des Dames" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm opacity-70", children: "2 consommations achetées, la 3ème offerte" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setJeudiOn(!jeudiOn), className: "px-4 py-2 rounded-full font-semibold text-sm", style: {
        background: jeudiOn ? "#16a34a" : "#dc2626",
        color: "white"
      }, children: jeudiOn ? "Actif" : "Inactif" })
    ] })
  ] });
}
function SettingsPanel() {
  const [s, setS] = reactExports.useState(() => {
    if (typeof window === "undefined") return {
      phone: "+228 70 75 99 99",
      hours: "09h00 – 01h00",
      address: "Agoe Cacaveli, Lomé"
    };
    try {
      return JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null") || {
        phone: "+228 70 75 99 99",
        hours: "09h00 – 01h00",
        address: "Agoe Cacaveli, Lomé"
      };
    } catch {
      return {
        phone: "+228 70 75 99 99",
        hours: "09h00 – 01h00",
        address: "Agoe Cacaveli, Lomé"
      };
    }
  });
  const save = () => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
    alert("Enregistré");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold mb-4", style: {
      fontFamily: "var(--font-display)",
      color: "var(--bordeaux)"
    }, children: "Paramètres" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-5 space-y-3 max-w-md", style: {
      border: "1px solid var(--gold)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: "Téléphone" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: s.phone, onChange: (e) => setS({
          ...s,
          phone: e.target.value
        }), className: "w-full p-3 border rounded-lg mt-1" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: "Horaires" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: s.hours, onChange: (e) => setS({
          ...s,
          hours: e.target.value
        }), className: "w-full p-3 border rounded-lg mt-1" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: "Adresse" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: s.address, onChange: (e) => setS({
          ...s,
          address: e.target.value
        }), className: "w-full p-3 border rounded-lg mt-1" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: save, className: "btn-gold w-full justify-center", children: "Enregistrer" })
    ] })
  ] });
}
export {
  AdminPage as component
};
