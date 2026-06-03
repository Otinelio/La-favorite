import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useCart, f as formatFCFA } from "./router-BndDXh3u.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { l as Plus } from "../_libs/lucide-react.mjs";
function DishCard({ item, onAdd }) {
  const add = useCart((s) => s.add);
  const openCart = useCart((s) => s.open);
  const handle = () => {
    add({ id: item.id, name: item.name, price: item.price });
    onAdd ? onAdd() : openCart();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      whileHover: { y: -6, boxShadow: "0 12px 30px rgba(197,160,89,0.35)" },
      transition: { duration: 0.25 },
      className: "bg-white rounded-2xl overflow-hidden flex flex-col",
      style: { border: "1px solid var(--gold)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-square overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: item.image, alt: item.name, loading: "lazy", className: "w-full h-full object-cover transition-transform duration-500 hover:scale-110" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 flex flex-col flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-bold mb-1", style: { fontFamily: "var(--font-display)", color: "var(--bordeaux)" }, children: item.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm opacity-75 mb-4 line-clamp-2 flex-1", children: item.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg font-bold", style: { color: "var(--gold)" }, children: formatFCFA(item.price) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: handle,
                className: "flex items-center gap-1 px-4 py-2 rounded-full text-sm font-semibold transition-all",
                style: { background: "var(--bordeaux)", color: "var(--cream)" },
                onMouseEnter: (e) => {
                  e.currentTarget.style.background = "var(--gold)";
                  e.currentTarget.style.color = "var(--bordeaux)";
                },
                onMouseLeave: (e) => {
                  e.currentTarget.style.background = "var(--bordeaux)";
                  e.currentTarget.style.color = "var(--cream)";
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 }),
                  " Ajouter"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  DishCard as D
};
