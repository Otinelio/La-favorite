import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle, Video, Facebook } from "lucide-react";
import { P as PageTransition } from "./PageTransition-CFzqSL7o.js";
import { A as ADDRESS, P as PHONE_DISPLAY, E as EMAIL, w as waLink } from "./router-D1tohO-h.js";
import "@tanstack/react-query";
import "@tanstack/react-router";
import "zustand";
import "zustand/middleware";
function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });
  const submit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${EMAIL}?subject=Message de ${form.name}&body=${encodeURIComponent(form.message + "\n\nDe: " + form.email)}`;
  };
  return /* @__PURE__ */ jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxs("section", { className: "relative h-[40vh] min-h-[300px] flex items-center justify-center", style: {
      background: "var(--bordeaux)"
    }, children: [
      /* @__PURE__ */ jsx("div", { className: "wax-pattern absolute inset-0" }),
      /* @__PURE__ */ jsxs("div", { className: "relative text-center text-white px-6", children: [
        /* @__PURE__ */ jsx("h1", { className: "text-5xl md:text-7xl font-bold", style: {
          fontFamily: "var(--font-display)"
        }, children: "Nous Trouver" }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 italic", style: {
          color: "var(--gold)"
        }, children: "À votre service tous les jours" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-20", style: {
      background: "var(--cream)"
    }, children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10", children: [
      /* @__PURE__ */ jsxs(motion.div, { initial: {
        opacity: 0,
        x: -20
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, className: "space-y-6", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-3xl font-bold", style: {
          fontFamily: "var(--font-display)",
          color: "var(--bordeaux)"
        }, children: "Informations" }),
        /* @__PURE__ */ jsx(Info, { icon: MapPin, label: "Adresse", children: ADDRESS }),
        /* @__PURE__ */ jsx(Info, { icon: Phone, label: "Téléphone", children: /* @__PURE__ */ jsx("a", { href: `tel:${PHONE_DISPLAY.replace(/\s/g, "")}`, children: PHONE_DISPLAY }) }),
        /* @__PURE__ */ jsx(Info, { icon: Mail, label: "Email", children: /* @__PURE__ */ jsx("a", { href: `mailto:${EMAIL}`, children: EMAIL }) }),
        /* @__PURE__ */ jsx(Info, { icon: Clock, label: "Horaires", children: "Tous les jours · 09h00 – 01h00" }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-3 pt-4", children: [
          /* @__PURE__ */ jsxs("a", { href: waLink("Bonjour La Favorite,"), target: "_blank", rel: "noreferrer", className: "btn-gold", children: [
            /* @__PURE__ */ jsx(MessageCircle, { size: 18 }),
            " WhatsApp"
          ] }),
          /* @__PURE__ */ jsxs("a", { href: "https://tiktok.com/@la.favorite228", target: "_blank", rel: "noreferrer", className: "btn-bordeaux", children: [
            /* @__PURE__ */ jsx(Video, { size: 18 }),
            " TikTok"
          ] }),
          /* @__PURE__ */ jsxs("a", { href: "https://facebook.com/lafavoritebarresto", target: "_blank", rel: "noreferrer", className: "btn-bordeaux", children: [
            /* @__PURE__ */ jsx(Facebook, { size: 18 }),
            " Facebook"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx(motion.div, { initial: {
        opacity: 0,
        x: 20
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, className: "rounded-2xl overflow-hidden h-full min-h-[400px]", style: {
        border: "2px solid var(--gold)"
      }, children: /* @__PURE__ */ jsx("iframe", { title: "La Favorite", src: "https://www.google.com/maps?q=Agoe+Cacaveli+Lome+Togo&output=embed", className: "w-full h-full border-0", loading: "lazy", style: {
        minHeight: 400
      } }) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-20", style: {
      background: "white"
    }, children: /* @__PURE__ */ jsxs("div", { className: "max-w-2xl mx-auto px-6", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-center text-3xl font-bold mb-8", style: {
        fontFamily: "var(--font-display)",
        color: "var(--bordeaux)"
      }, children: "Envoyez-nous un message" }),
      /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "space-y-4 bg-white rounded-2xl p-8", style: {
        border: "1px solid var(--gold)"
      }, children: [
        /* @__PURE__ */ jsx("input", { required: true, placeholder: "Votre nom", value: form.name, onChange: (e) => setForm({
          ...form,
          name: e.target.value
        }), className: "w-full p-3 rounded-lg border" }),
        /* @__PURE__ */ jsx("input", { required: true, type: "email", placeholder: "Email", value: form.email, onChange: (e) => setForm({
          ...form,
          email: e.target.value
        }), className: "w-full p-3 rounded-lg border" }),
        /* @__PURE__ */ jsx("textarea", { required: true, rows: 5, placeholder: "Votre message", value: form.message, onChange: (e) => setForm({
          ...form,
          message: e.target.value
        }), className: "w-full p-3 rounded-lg border" }),
        /* @__PURE__ */ jsx("button", { type: "submit", className: "btn-gold w-full justify-center", children: "Envoyer" })
      ] })
    ] }) })
  ] });
}
function Info({
  icon: Icon,
  label,
  children
}) {
  return /* @__PURE__ */ jsxs("div", { className: "flex gap-4", children: [
    /* @__PURE__ */ jsx("div", { className: "w-11 h-11 rounded-full flex items-center justify-center shrink-0", style: {
      background: "var(--bordeaux)"
    }, children: /* @__PURE__ */ jsx(Icon, { size: 20, style: {
      color: "var(--gold)"
    } }) }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("p", { className: "text-xs uppercase tracking-wider font-bold opacity-60", children: label }),
      /* @__PURE__ */ jsx("p", { className: "text-base mt-1", children })
    ] })
  ] });
}
export {
  ContactPage as component
};
