import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition } from "./PageTransition-CFzqSL7o.mjs";
import { D as DishCard } from "./DishCard-DUpfxSab.mjs";
import { C as CATEGORIES, M as MENU, u as useCart } from "./router-BndDXh3u.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { Q as QrCode, m as ShoppingCart } from "../_libs/lucide-react.mjs";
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
function MenuPage() {
  const [active, setActive] = reactExports.useState(CATEGORIES[0].id);
  const items = reactExports.useMemo(() => MENU.filter((m) => m.category === active), [active]);
  const itemCount = useCart((s) => s.items.reduce((a, b) => a + b.qty, 0));
  const openCart = useCart((s) => s.open);
  const [sticky, setSticky] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-[55vh] min-h-[400px] flex items-center justify-center overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-cover bg-center", style: {
        backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80')`
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: {
        background: "linear-gradient(180deg, rgba(0,0,0,0.4), rgba(139,35,50,0.85))"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative text-center text-white px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-5xl md:text-7xl font-bold mb-3", style: {
          fontFamily: "var(--font-display)"
        }, children: "Notre Menu" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg md:text-xl italic", style: {
          color: "var(--gold)"
        }, children: "Cuisine locale, internationale, cocktails & bières" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `sticky top-[72px] z-40 transition-all ${sticky ? "shadow-lg" : ""}`, style: {
      background: "var(--cream)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 py-4 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 min-w-max", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setActive(c.id), className: "px-4 py-2 text-sm font-semibold whitespace-nowrap relative transition-colors", style: {
      color: active === c.id ? "var(--bordeaux)" : "var(--charcoal)"
    }, children: [
      c.label,
      active === c.id && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.span, { layoutId: "menu-tab", className: "absolute -bottom-1 left-2 right-2 h-[3px] rounded-full", style: {
        background: "var(--gold)"
      } })
    ] }, c.id)) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12", style: {
      background: "var(--cream)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6", children: items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      opacity: 0,
      y: 20
    }, animate: {
      opacity: 1,
      y: 0
    }, transition: {
      delay: i * 0.05
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DishCard, { item }) }, item.id)) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-8", style: {
      background: "var(--bordeaux)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-6 flex items-center justify-center gap-3 text-center", style: {
      color: "var(--cream)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { size: 24, style: {
        color: "var(--gold)"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm md:text-base", children: "Vous êtes en salle ? Scannez le QR de votre table pour commander directement." })
    ] }) }),
    itemCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: openCart, className: "fixed bottom-6 right-6 z-40 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center", style: {
      background: "var(--bordeaux)",
      color: "var(--cream)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 24 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1 -right-1 w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center", style: {
        background: "var(--gold)",
        color: "var(--bordeaux)"
      }, children: itemCount })
    ] })
  ] });
}
export {
  MenuPage as component
};
