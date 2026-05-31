import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Phone, Clock } from "lucide-react";
import { P as PageTransition } from "./PageTransition-CFzqSL7o.js";
import { P as PHONE_DISPLAY, w as waLink } from "./router-D1tohO-h.js";
import "@tanstack/react-query";
import "@tanstack/react-router";
import "zustand";
import "zustand/middleware";
function ReservePage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    requests: ""
  });
  const submit = (e) => {
    e.preventDefault();
    const msg = `Bonjour La Favorite, je souhaite faire une reservation:
Nom: ${form.name}
Telephone: ${form.phone}
Date: ${form.date}
Heure: ${form.time}
Nombre de personnes: ${form.guests}
Demandes speciales: ${form.requests || "aucune"}
Merci!`;
    window.open(waLink(msg), "_blank");
  };
  const times = [];
  for (let h = 9; h < 24; h++) for (const m of [0, 30]) times.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
  return /* @__PURE__ */ jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxs("section", { className: "relative h-[55vh] min-h-[400px] flex items-center justify-center overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-cover bg-center", style: {
        backgroundImage: `url('https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?auto=format&fit=crop&w=2000&q=80')`
      } }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0", style: {
        background: "linear-gradient(180deg, rgba(0,0,0,0.4), rgba(139,35,50,0.9))"
      } }),
      /* @__PURE__ */ jsxs("div", { className: "relative text-center text-white px-6", children: [
        /* @__PURE__ */ jsx("h1", { className: "text-5xl md:text-7xl font-bold mb-3", style: {
          fontFamily: "var(--font-display)"
        }, children: "Réservez Votre Expérience" }),
        /* @__PURE__ */ jsx("p", { className: "text-lg md:text-xl italic", style: {
          color: "var(--gold)"
        }, children: "Une table vous attend dans votre restaurant préféré de Lomé" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-20", style: {
      background: "var(--cream)"
    }, children: /* @__PURE__ */ jsxs("div", { className: "max-w-3xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxs(motion.form, { initial: {
        opacity: 0,
        y: 20
      }, animate: {
        opacity: 1,
        y: 0
      }, onSubmit: submit, className: "bg-white rounded-2xl p-8 md:p-10 shadow-xl space-y-5", style: {
        border: "1px solid var(--gold)"
      }, children: [
        /* @__PURE__ */ jsxs("h2", { className: "text-2xl md:text-3xl font-bold flex items-center gap-3", style: {
          fontFamily: "var(--font-display)",
          color: "var(--bordeaux)"
        }, children: [
          /* @__PURE__ */ jsx(CalendarDays, { size: 28, style: {
            color: "var(--gold)"
          } }),
          " Détails de la réservation"
        ] }),
        /* @__PURE__ */ jsx("input", { required: true, placeholder: "Nom complet", value: form.name, onChange: (e) => setForm({
          ...form,
          name: e.target.value
        }), className: "w-full p-3 rounded-lg border" }),
        /* @__PURE__ */ jsx("input", { required: true, placeholder: "Téléphone (+228...)", value: form.phone, onChange: (e) => setForm({
          ...form,
          phone: e.target.value
        }), className: "w-full p-3 rounded-lg border" }),
        /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsx("input", { required: true, type: "date", min: (/* @__PURE__ */ new Date()).toISOString().split("T")[0], value: form.date, onChange: (e) => setForm({
            ...form,
            date: e.target.value
          }), className: "p-3 rounded-lg border" }),
          /* @__PURE__ */ jsxs("select", { required: true, value: form.time, onChange: (e) => setForm({
            ...form,
            time: e.target.value
          }), className: "p-3 rounded-lg border", children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "Heure" }),
            times.map((t) => /* @__PURE__ */ jsx("option", { value: t, children: t }, t))
          ] }),
          /* @__PURE__ */ jsx("input", { type: "number", min: "1", max: "20", value: form.guests, onChange: (e) => setForm({
            ...form,
            guests: e.target.value
          }), className: "p-3 rounded-lg border", placeholder: "Personnes" })
        ] }),
        /* @__PURE__ */ jsx("textarea", { rows: 3, placeholder: "Demandes spéciales (optionnel)", value: form.requests, onChange: (e) => setForm({
          ...form,
          requests: e.target.value
        }), className: "w-full p-3 rounded-lg border" }),
        /* @__PURE__ */ jsx("button", { type: "submit", className: "btn-gold w-full justify-center", children: "Confirmer via WhatsApp" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "text-center mt-10 space-y-2", children: [
        /* @__PURE__ */ jsx("p", { className: "opacity-75", children: "Ou appelez-nous directement" }),
        /* @__PURE__ */ jsxs("a", { href: `tel:${PHONE_DISPLAY.replace(/\s/g, "")}`, className: "inline-flex items-center gap-2 text-xl font-bold", style: {
          color: "var(--bordeaux)"
        }, children: [
          /* @__PURE__ */ jsx(Phone, { size: 20, style: {
            color: "var(--gold)"
          } }),
          " ",
          PHONE_DISPLAY
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "text-sm opacity-75 flex items-center justify-center gap-2 mt-2", children: [
          /* @__PURE__ */ jsx(Clock, { size: 14 }),
          " Ouvert tous les jours · 09h00 – 01h00"
        ] })
      ] })
    ] }) })
  ] });
}
export {
  ReservePage as component
};
