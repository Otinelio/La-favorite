import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition } from "./PageTransition-CFzqSL7o.mjs";
import { A as ADDRESS, P as PHONE_DISPLAY, E as EMAIL, w as waLink } from "./router-BndDXh3u.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { h as MapPin, P as Phone, M as Mail, e as Clock, j as MessageCircle, V as Video, F as Facebook } from "../_libs/lucide-react.mjs";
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
function ContactPage() {
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    message: ""
  });
  const submit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${EMAIL}?subject=Message de ${form.name}&body=${encodeURIComponent(form.message + "\n\nDe: " + form.email)}`;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-[40vh] min-h-[300px] flex items-center justify-center", style: {
      background: "var(--bordeaux)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wax-pattern absolute inset-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative text-center text-white px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-5xl md:text-7xl font-bold", style: {
          fontFamily: "var(--font-display)"
        }, children: "Nous Trouver" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 italic", style: {
          color: "var(--gold)"
        }, children: "À votre service tous les jours" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20", style: {
      background: "var(--cream)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        x: -20
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, className: "space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-bold", style: {
          fontFamily: "var(--font-display)",
          color: "var(--bordeaux)"
        }, children: "Informations" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { icon: MapPin, label: "Adresse", children: ADDRESS }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { icon: Phone, label: "Téléphone", children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `tel:${PHONE_DISPLAY.replace(/\s/g, "")}`, children: PHONE_DISPLAY }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { icon: Mail, label: "Email", children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `mailto:${EMAIL}`, children: EMAIL }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { icon: Clock, label: "Horaires", children: "Tous les jours · 09h00 – 01h00" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 pt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: waLink("Bonjour La Favorite,"), target: "_blank", rel: "noreferrer", className: "btn-gold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 18 }),
            " WhatsApp"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "https://tiktok.com/@la.favorite228", target: "_blank", rel: "noreferrer", className: "btn-bordeaux", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { size: 18 }),
            " TikTok"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "https://facebook.com/lafavoritebarresto", target: "_blank", rel: "noreferrer", className: "btn-bordeaux", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Facebook, { size: 18 }),
            " Facebook"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        opacity: 0,
        x: 20
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, className: "rounded-2xl overflow-hidden h-full min-h-[400px]", style: {
        border: "2px solid var(--gold)"
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: "La Favorite", src: "https://www.google.com/maps?q=Agoe+Cacaveli+Lome+Togo&output=embed", className: "w-full h-full border-0", loading: "lazy", style: {
        minHeight: 400
      } }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20", style: {
      background: "white"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-center text-3xl font-bold mb-8", style: {
        fontFamily: "var(--font-display)",
        color: "var(--bordeaux)"
      }, children: "Envoyez-nous un message" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "space-y-4 bg-white rounded-2xl p-8", style: {
        border: "1px solid var(--gold)"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, placeholder: "Votre nom", value: form.name, onChange: (e) => setForm({
          ...form,
          name: e.target.value
        }), className: "w-full p-3 rounded-lg border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "email", placeholder: "Email", value: form.email, onChange: (e) => setForm({
          ...form,
          email: e.target.value
        }), className: "w-full p-3 rounded-lg border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { required: true, rows: 5, placeholder: "Votre message", value: form.message, onChange: (e) => setForm({
          ...form,
          message: e.target.value
        }), className: "w-full p-3 rounded-lg border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn-gold w-full justify-center", children: "Envoyer" })
      ] })
    ] }) })
  ] });
}
function Info({
  icon: Icon,
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-full flex items-center justify-center shrink-0", style: {
      background: "var(--bordeaux)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 20, style: {
      color: "var(--gold)"
    } }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-wider font-bold opacity-60", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base mt-1", children })
    ] })
  ] });
}
export {
  ContactPage as component
};
