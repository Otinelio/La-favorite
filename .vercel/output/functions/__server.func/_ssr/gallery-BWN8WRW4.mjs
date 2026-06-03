import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition } from "./PageTransition-CFzqSL7o.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
import { Z as ZoomIn, X, a as ChevronLeft, b as ChevronRight } from "../_libs/lucide-react.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const photos = [{
  src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=70",
  cat: "Ambiance"
}, {
  src: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=900&q=70",
  cat: "Plats"
}, {
  src: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=900&q=70",
  cat: "Bar"
}, {
  src: "https://images.unsplash.com/photo-1535399831218-d4bef999169c?auto=format&fit=crop&w=900&q=70",
  cat: "Plats"
}, {
  src: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=900&q=70",
  cat: "Ambiance"
}, {
  src: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=900&q=70",
  cat: "Plats"
}, {
  src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=70",
  cat: "Bar"
}, {
  src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=70",
  cat: "Ambiance"
}, {
  src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=70",
  cat: "Plats"
}, {
  src: "https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?auto=format&fit=crop&w=900&q=70",
  cat: "Événements"
}, {
  src: "https://images.unsplash.com/photo-1587223962930-cb7f31384c19?auto=format&fit=crop&w=900&q=70",
  cat: "Bar"
}, {
  src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=70",
  cat: "Ambiance"
}];
const categories = ["Tout", "Plats", "Ambiance", "Bar", "Événements"];
function GalleryPage() {
  const [filter, setFilter] = reactExports.useState("Tout");
  const [lightbox, setLightbox] = reactExports.useState(null);
  const visible = photos.filter((p) => filter === "Tout" || p.cat === filter);
  const nav = (dir) => {
    if (lightbox === null) return;
    setLightbox((lightbox + dir + visible.length) % visible.length);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-[40vh] min-h-[300px] flex items-center justify-center", style: {
      background: "var(--bordeaux)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wax-pattern absolute inset-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative text-center text-white px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-5xl md:text-7xl font-bold", style: {
          fontFamily: "var(--font-display)"
        }, children: "Notre Galerie" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 italic", style: {
          color: "var(--gold)"
        }, children: "Un aperçu de La Favorite en images" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12", style: {
      background: "var(--cream)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-2 mb-10", children: categories.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFilter(c), className: "px-5 py-2 rounded-full text-sm font-semibold transition-colors", style: {
        background: filter === c ? "var(--bordeaux)" : "transparent",
        color: filter === c ? "var(--cream)" : "var(--charcoal)",
        border: `1.5px solid ${filter === c ? "var(--bordeaux)" : "var(--gold)"}`
      }, children: c }, c)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4", children: visible.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        scale: 0.95
      }, animate: {
        opacity: 1,
        scale: 1
      }, transition: {
        delay: i * 0.04
      }, onClick: () => setLightbox(i), className: "relative group break-inside-avoid rounded-2xl overflow-hidden cursor-pointer", style: {
        border: "1px solid var(--gold)"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p.src, alt: p.cat, loading: "lazy", className: "w-full transition-transform duration-500 group-hover:scale-110" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center", style: {
          background: "rgba(139,35,50,0.6)"
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomIn, { size: 36, style: {
            color: "var(--gold)"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-3 left-3 text-xs px-3 py-1 rounded-full", style: {
            background: "var(--gold)",
            color: "var(--bordeaux)"
          }, children: p.cat })
        ] })
      ] }, p.src)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: lightbox !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0
    }, animate: {
      opacity: 1
    }, exit: {
      opacity: 0
    }, className: "fixed inset-0 z-[80] bg-black/90 flex items-center justify-center p-4", onClick: () => setLightbox(null), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => {
        e.stopPropagation();
        setLightbox(null);
      }, className: "absolute top-6 right-6 text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 32 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => {
        e.stopPropagation();
        nav(-1);
      }, className: "absolute left-6 text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 40 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: visible[lightbox].src, alt: "", className: "max-h-[85vh] max-w-[90vw] rounded-xl", onClick: (e) => e.stopPropagation() }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => {
        e.stopPropagation();
        nav(1);
      }, className: "absolute right-6 text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 40 }) })
    ] }) })
  ] });
}
export {
  GalleryPage as component
};
