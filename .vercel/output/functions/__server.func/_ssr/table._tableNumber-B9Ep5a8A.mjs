import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { R as Route, C as CATEGORIES, M as MENU, f as formatFCFA } from "./router-BndDXh3u.mjs";
import { o as ordersStore } from "./ordersStore-DI_P1463.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
import { d as CircleCheckBig, f as Crown, l as Plus, m as ShoppingCart, X, k as Minus } from "../_libs/lucide-react.mjs";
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
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function TablePage() {
  const {
    tableNumber
  } = Route.useParams();
  const [cat, setCat] = reactExports.useState(CATEGORIES[0].id);
  const [lines, setLines] = reactExports.useState([]);
  const [showCart, setShowCart] = reactExports.useState(false);
  const [customerName, setCustomerName] = reactExports.useState("");
  const [sent, setSent] = reactExports.useState(false);
  const items = reactExports.useMemo(() => MENU.filter((m) => m.category === cat), [cat]);
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const add = (m) => {
    setLines((ls) => {
      const ex = ls.find((l) => l.id === m.id);
      if (ex) return ls.map((l) => l.id === m.id ? {
        ...l,
        qty: l.qty + 1
      } : l);
      return [...ls, {
        id: m.id,
        name: m.name,
        price: m.price,
        qty: 1
      }];
    });
  };
  const setQty = (id, qty) => {
    setLines((ls) => qty <= 0 ? ls.filter((l) => l.id !== id) : ls.map((l) => l.id === id ? {
      ...l,
      qty
    } : l));
  };
  const submit = () => {
    if (!customerName.trim() || lines.length === 0) return;
    ordersStore.add({
      id: crypto.randomUUID(),
      tableNumber,
      items: lines.map(({
        name,
        qty,
        price
      }) => ({
        name,
        qty,
        price
      })),
      total,
      customerName: customerName.trim(),
      time: (/* @__PURE__ */ new Date()).toISOString(),
      status: "En attente"
    });
    setSent(true);
  };
  if (sent) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center p-6", style: {
      background: "var(--cream)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      scale: 0.8,
      opacity: 0
    }, animate: {
      scale: 1,
      opacity: 1
    }, className: "text-center bg-white rounded-3xl p-10 max-w-md", style: {
      border: "2px solid var(--gold)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        scale: 0
      }, animate: {
        scale: 1
      }, transition: {
        delay: 0.2,
        type: "spring"
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 80, className: "mx-auto", style: {
        color: "var(--gold)"
      } }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold mt-6", style: {
        fontFamily: "var(--font-display)",
        color: "var(--bordeaux)"
      }, children: "Commande envoyée !" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-3 opacity-75", children: [
        "Notre équipe vous servira sous peu à la table ",
        tableNumber,
        "."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
        setLines([]);
        setSent(false);
        setCustomerName("");
      }, className: "btn-gold mt-6", children: "Nouvelle commande" })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen pb-24", style: {
    background: "var(--cream)"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "sticky top-0 z-30 px-5 py-4 flex items-center justify-between shadow", style: {
      background: "var(--cream)",
      borderBottom: "2px solid var(--gold)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { size: 22, style: {
          color: "var(--gold)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl font-bold", style: {
          fontFamily: "var(--font-display)",
          color: "var(--bordeaux)"
        }, children: "La Favorite" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "px-4 py-1.5 rounded-full text-sm font-bold", style: {
        background: "var(--gold)",
        color: "var(--bordeaux)"
      }, children: [
        "Table ",
        tableNumber
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 overflow-x-auto sticky top-[64px] z-20", style: {
      background: "var(--cream)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 min-w-max", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCat(c.id), className: "px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap", style: {
      background: cat === c.id ? "var(--bordeaux)" : "white",
      color: cat === c.id ? "var(--cream)" : "var(--charcoal)",
      border: "1px solid var(--gold)"
    }, children: c.label }, c.id)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3", children: items.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-3 flex gap-3", style: {
      border: "1px solid var(--gold)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: m.image, alt: m.name, className: "w-20 h-20 rounded-lg object-cover shrink-0", loading: "lazy" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-sm", style: {
          color: "var(--bordeaux)"
        }, children: m.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs opacity-70 line-clamp-2", children: m.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-sm", style: {
            color: "var(--gold)"
          }, children: formatFCFA(m.price) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => add(m), className: "w-8 h-8 rounded-full flex items-center justify-center", style: {
            background: "var(--bordeaux)",
            color: "var(--cream)"
          }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 }) })
        ] })
      ] })
    ] }, m.id)) }),
    count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setShowCart(true), className: "fixed bottom-6 right-6 z-30 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center", style: {
      background: "var(--bordeaux)",
      color: "var(--cream)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 24 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1 -right-1 w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center", style: {
        background: "var(--gold)",
        color: "var(--bordeaux)"
      }, children: count })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showCart && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        opacity: 0
      }, animate: {
        opacity: 1
      }, exit: {
        opacity: 0
      }, onClick: () => setShowCart(false), className: "fixed inset-0 bg-black/60 z-40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        y: "100%"
      }, animate: {
        y: 0
      }, exit: {
        y: "100%"
      }, transition: {
        type: "tween"
      }, className: "fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl max-h-[85vh] flex flex-col", style: {
        background: "var(--cream)"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-5 border-b", style: {
          borderColor: "var(--gold)"
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold", style: {
            fontFamily: "var(--font-display)",
            color: "var(--bordeaux)"
          }, children: "Votre commande" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setShowCart(false), children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 24 }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-5 space-y-2", children: [
          lines.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-3 flex items-center gap-3", style: {
            border: "1px solid var(--border)"
          }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm truncate", children: l.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", style: {
                color: "var(--gold)"
              }, children: formatFCFA(l.price) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setQty(l.id, l.qty - 1), className: "w-7 h-7 rounded-full border flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 14 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 text-center font-semibold", children: l.qty }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setQty(l.id, l.qty + 1), className: "w-7 h-7 rounded-full border flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 }) })
          ] }, l.id)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: customerName, onChange: (e) => setCustomerName(e.target.value), placeholder: "Votre nom", className: "w-full p-3 rounded-lg border bg-white mt-3" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 border-t", style: {
          borderColor: "var(--gold)"
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-xl", style: {
              color: "var(--bordeaux)"
            }, children: formatFCFA(total) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: submit, disabled: !customerName.trim(), className: "btn-gold w-full justify-center disabled:opacity-50", children: "Envoyer ma commande" })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  TablePage as component
};
