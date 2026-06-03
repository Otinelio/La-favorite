import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PinEntry } from "./PinEntry-D3uet0U7.mjs";
import { o as ordersStore } from "./ordersStore-DI_P1463.mjs";
import { e as Clock, R as ReceiptText, B as Banknote, p as TrendingUp, U as UtensilsCrossed } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const STATUS_COLORS = {
  "En attente": "#f59e0b",
  "En préparation": "#3b82f6",
  "Servi": "#16a34a",
  "Annulé": "#dc2626"
};
function ReceptionPage() {
  const [ok, setOk] = reactExports.useState(false);
  if (!ok) return /* @__PURE__ */ jsxRuntimeExports.jsx(PinEntry, { pin: "9999", title: "Accès Réception", onSuccess: () => setOk(true) });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dashboard, {});
}
function chime() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = 880;
    o.connect(g);
    g.connect(ctx.destination);
    g.gain.setValueAtTime(1e-4, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(1e-4, ctx.currentTime + 0.4);
    o.start();
    o.stop(ctx.currentTime + 0.4);
  } catch {
  }
}
function Dashboard() {
  const [orders, setOrders] = reactExports.useState([]);
  const [filter, setFilter] = reactExports.useState("Toutes");
  const [now, setNow] = reactExports.useState(/* @__PURE__ */ new Date());
  const lastIds = reactExports.useRef(/* @__PURE__ */ new Set());
  reactExports.useEffect(() => {
    const tick = () => {
      const list = ordersStore.list();
      const ids = new Set(list.map((o) => o.id));
      if (lastIds.current.size > 0) {
        for (const id2 of ids) if (!lastIds.current.has(id2)) chime();
      }
      lastIds.current = ids;
      setOrders(list);
    };
    tick();
    const id = setInterval(tick, 5e3);
    const clock = setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
    return () => {
      clearInterval(id);
      clearInterval(clock);
    };
  }, []);
  const today = (/* @__PURE__ */ new Date()).toDateString();
  const todays = orders.filter((o) => new Date(o.time).toDateString() === today && o.status !== "Annulé");
  const totalRev = todays.reduce((s, o) => s + o.total, 0);
  const avg = todays.length ? Math.round(totalRev / todays.length) : 0;
  const top = reactExports.useMemo(() => {
    const counts = {};
    todays.forEach((o) => o.items.forEach((i) => {
      counts[i.name] = (counts[i.name] || 0) + i.qty;
    }));
    const arr = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    return arr[0]?.[0] || "—";
  }, [todays]);
  const visible = orders.filter((o) => filter === "Toutes" || o.status === filter);
  const updateStatus = (id, s) => {
    ordersStore.updateStatus(id, s);
    setOrders(ordersStore.list());
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen p-5", style: {
    background: "var(--cream)"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex items-center justify-between mb-6 flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-3xl font-bold", style: {
          fontFamily: "var(--font-display)",
          color: "var(--bordeaux)"
        }, children: "La Favorite — Réception" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm opacity-70", children: now.toLocaleDateString("fr-FR", {
          dateStyle: "full"
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-2 rounded-full", style: {
        background: "var(--bordeaux)",
        color: "var(--cream)"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 16 }),
        " ",
        now.toLocaleTimeString("fr-FR")
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: ReceiptText, label: "Commandes", value: todays.length.toString() }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: Banknote, label: "Revenu", value: `${totalRev.toLocaleString("fr-FR")} F` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: TrendingUp, label: "Panier moyen", value: `${avg.toLocaleString("fr-FR")} F` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: UtensilsCrossed, label: "Top plat", value: top })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 mb-5 flex-wrap", children: ["Toutes", "En attente", "En préparation", "Servi"].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFilter(f), className: "px-4 py-2 rounded-full text-sm font-semibold", style: {
      background: filter === f ? "var(--bordeaux)" : "white",
      color: filter === f ? "var(--cream)" : "var(--charcoal)",
      border: "1px solid var(--gold)"
    }, children: f }, f)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4", children: [
      visible.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "opacity-60 col-span-full text-center py-10", children: "Aucune commande" }),
      visible.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 10
      }, animate: {
        opacity: 1,
        y: 0
      }, className: "bg-white rounded-2xl p-5", style: {
        border: `2px solid ${o.status === "En attente" ? "var(--gold)" : "var(--border)"}`
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-start mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "px-3 py-1 rounded-full text-sm font-bold", style: {
            background: "var(--bordeaux)",
            color: "var(--cream)"
          }, children: [
            "Table ",
            o.tableNumber
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block w-2.5 h-2.5 rounded-full", style: {
              background: STATUS_COLORS[o.status]
            } }),
            o.status
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold", children: o.customerName }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs opacity-60 mb-3", children: new Date(o.time).toLocaleTimeString("fr-FR") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "text-sm space-y-1 mb-3", children: o.items.map((i, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            i.name,
            " x",
            i.qty
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-70", children: [
            (i.price * i.qty).toLocaleString("fr-FR"),
            " F"
          ] })
        ] }, idx)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between border-t pt-2 font-bold mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: {
            color: "var(--bordeaux)"
          }, children: [
            o.total.toLocaleString("fr-FR"),
            " F"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => updateStatus(o.id, "En préparation"), className: "text-xs px-3 py-1.5 rounded-full", style: {
            background: "#3b82f6",
            color: "white"
          }, children: "En préparation" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => updateStatus(o.id, "Servi"), className: "text-xs px-3 py-1.5 rounded-full", style: {
            background: "#16a34a",
            color: "white"
          }, children: "Servi" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => updateStatus(o.id, "Annulé"), className: "text-xs px-3 py-1.5 rounded-full", style: {
            background: "#dc2626",
            color: "white"
          }, children: "Annuler" })
        ] })
      ] }, o.id))
    ] })
  ] });
}
function Stat({
  icon: Icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-4 flex items-center gap-3", style: {
    border: "1px solid var(--gold)"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-full flex items-center justify-center", style: {
      background: "var(--bordeaux)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 20, style: {
      color: "var(--gold)"
    } }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs opacity-60 uppercase", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold truncate", style: {
        color: "var(--bordeaux)"
      }, children: value })
    ] })
  ] });
}
export {
  ReceptionPage as component
};
