import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
function PinEntry({ pin, title, onSuccess }) {
  const [val, setVal] = useState("");
  const [shake, setShake] = useState(false);
  const handle = (digit) => {
    if (val.length >= 4) return;
    const next = val + digit;
    setVal(next);
    if (next.length === 4) {
      setTimeout(() => {
        if (next === pin) onSuccess();
        else {
          setShake(true);
          setTimeout(() => {
            setShake(false);
            setVal("");
          }, 500);
        }
      }, 150);
    }
  };
  const back = () => setVal((v) => v.slice(0, -1));
  return /* @__PURE__ */ jsx("div", { className: "min-h-screen flex items-center justify-center p-6", style: { background: "var(--bordeaux)" }, children: /* @__PURE__ */ jsxs(
    motion.div,
    {
      animate: shake ? { x: [-10, 10, -10, 10, 0] } : {},
      transition: { duration: 0.4 },
      className: "w-full max-w-sm rounded-3xl p-8",
      style: { background: "var(--cream)" },
      children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center mb-6", children: [
          /* @__PURE__ */ jsx("div", { className: "w-14 h-14 rounded-full flex items-center justify-center mb-3", style: { background: "var(--gold)" }, children: /* @__PURE__ */ jsx(Lock, { size: 26, style: { color: "var(--bordeaux)" } }) }),
          /* @__PURE__ */ jsx("h2", { className: "text-2xl font-bold", style: { fontFamily: "var(--font-display)", color: "var(--bordeaux)" }, children: title }),
          /* @__PURE__ */ jsx("p", { className: "text-sm opacity-70 mt-1", children: "Code à 4 chiffres" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "flex justify-center gap-3 mb-6", children: [0, 1, 2, 3].map((i) => /* @__PURE__ */ jsx(
          "div",
          {
            className: "w-12 h-14 rounded-lg border-2 flex items-center justify-center text-2xl font-bold",
            style: { borderColor: "var(--gold)", color: "var(--bordeaux)" },
            children: val[i] ? "•" : ""
          },
          i
        )) }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
          ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => handle(d),
              className: "h-14 rounded-xl text-xl font-bold transition-colors hover:opacity-80",
              style: { background: "white", color: "var(--bordeaux)" },
              children: d
            },
            d
          )),
          /* @__PURE__ */ jsx("button", { onClick: back, className: "h-14 rounded-xl font-semibold", style: { background: "transparent", color: "var(--bordeaux)" }, children: "←" }),
          /* @__PURE__ */ jsx("button", { onClick: () => handle("0"), className: "h-14 rounded-xl text-xl font-bold", style: { background: "white", color: "var(--bordeaux)" }, children: "0" }),
          /* @__PURE__ */ jsx("button", { onClick: () => setVal(""), className: "h-14 rounded-xl text-sm font-semibold", style: { background: "transparent", color: "var(--bordeaux)" }, children: "C" })
        ] })
      ]
    }
  ) });
}
export {
  PinEntry as P
};
