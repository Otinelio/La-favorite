import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { P as PageTransition } from "./PageTransition-CFzqSL7o.mjs";
import { D as DishCard } from "./DishCard-DUpfxSab.mjs";
import { A as ADDRESS, P as PHONE_DISPLAY, M as MENU, w as waLink } from "./router-BndDXh3u.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { c as ChevronsDown, e as Clock, q as Truck, U as UtensilsCrossed, o as Star, n as Sparkles, h as MapPin } from "../_libs/lucide-react.mjs";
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
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/zustand.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const featured = ["l2", "g1", "p1", "co1"].map((id) => MENU.find((m) => m.id === id));
function HomePage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Highlights, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(MenuTeaser, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Ambiance, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(JeudiBanner, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ReserveCTA, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Testimonials, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(MapSection, {})
  ] });
}
function Hero() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-cover bg-center", style: {
      backgroundImage: `url('https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=2000&q=80')`
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: {
      background: "linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(139,35,50,0.85) 100%)"
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      y: 30
    }, animate: {
      opacity: 1,
      y: 0
    }, transition: {
      duration: 1,
      delay: 0.2
    }, className: "relative z-10 text-center px-6 max-w-4xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "uppercase tracking-[0.4em] text-xs md:text-sm mb-6", style: {
        color: "var(--gold)"
      }, children: "Bar · Restaurant · Lomé" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-6xl md:text-8xl font-black mb-6 text-white", style: {
        fontFamily: "var(--font-display)"
      }, children: "La Favorite" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl md:text-2xl italic mb-10", style: {
        color: "var(--gold)",
        fontFamily: "var(--font-display)"
      }, children: "Là où chaque client est un privilégié" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "btn-gold", children: "Voir le Menu" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reserve", className: "btn-outline-cream", children: "Réserver une Table" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-8 left-0 right-0 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronsDown, { size: 32, className: "pulse-arrow", style: {
      color: "var(--gold)"
    } }) })
  ] });
}
function Highlights() {
  const items = [{
    icon: Clock,
    label: "Ouvert 9h – 1h"
  }, {
    icon: Truck,
    label: "Livraison disponible"
  }, {
    icon: UtensilsCrossed,
    label: "Cuisine locale & internationale"
  }, {
    icon: Star,
    label: "Cadre convivial"
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12", style: {
    background: "var(--cream)",
    borderTop: "3px solid var(--gold)"
  }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6", children: items.map(({
    icon: Icon,
    label
  }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
    opacity: 0,
    y: 20
  }, whileInView: {
    opacity: 1,
    y: 0
  }, viewport: {
    once: true
  }, transition: {
    delay: i * 0.1
  }, className: "text-center flex flex-col items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full flex items-center justify-center", style: {
      background: "var(--bordeaux)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 24, style: {
      color: "var(--gold)"
    } }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm md:text-base", children: label })
  ] }, i)) }) });
}
function MenuTeaser() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative py-24 overflow-hidden", style: {
    background: "var(--cream)"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wax-pattern absolute inset-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-7xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 20
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, className: "text-center mb-14", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl md:text-5xl font-bold mb-4", style: {
          color: "var(--bordeaux)",
          fontFamily: "var(--font-display)"
        }, children: "Nos Spécialités" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg opacity-75 max-w-2xl mx-auto", children: "Un voyage culinaire entre saveurs locales et plats internationaux" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", children: featured.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        opacity: 0,
        y: 30
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, transition: {
        delay: i * 0.1
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DishCard, { item }) }, item.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "btn-gold", children: "Voir tout le menu" }) })
    ] })
  ] });
}
function Ambiance() {
  const images = ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=70", "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=70", "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=900&q=70"];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24", style: {
    background: "white"
  }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0
    }, whileInView: {
      opacity: 1
    }, viewport: {
      once: true
    }, className: "text-center mb-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl md:text-5xl font-bold mb-4", style: {
        color: "var(--bordeaux)",
        fontFamily: "var(--font-display)"
      }, children: "Notre Ambiance" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "italic text-lg opacity-75", children: "Un cadre chic et chaleureux, comme chez soi — mais en mieux." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-4", children: images.map((src, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      opacity: 0,
      y: 30
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true
    }, transition: {
      delay: i * 0.15
    }, className: "aspect-[4/5] overflow-hidden rounded-2xl", style: {
      border: "1px solid var(--gold)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt: "Ambiance La Favorite", loading: "lazy", className: "w-full h-full object-cover hover:scale-110 transition-transform duration-700" }) }, i)) })
  ] }) });
}
function JeudiBanner() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative py-10 overflow-hidden", style: {
    background: "var(--bordeaux)"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wax-pattern absolute inset-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-4 text-center md:text-left", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 32, style: {
        color: "var(--gold)"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg md:text-xl font-semibold", style: {
        color: "var(--cream)"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shimmer-text font-bold", children: "Chaque Jeudi · Les Dames à l'honneur" }),
        " — 2 consommations achetées, la 3ème offerte"
      ] })
    ] })
  ] });
}
function ReserveCTA() {
  const [form, setForm] = reactExports.useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2"
  });
  const submit = (e) => {
    e.preventDefault();
    const msg = `Nouvelle reservation - La Favorite
Nom: ${form.name}
Telephone: ${form.phone}
Date: ${form.date}
Heure: ${form.time}
Nombre de personnes: ${form.guests}
Merci!`;
    window.open(waLink(msg), "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative py-24 overflow-hidden", style: {
    background: "var(--olive)"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wax-pattern absolute inset-0", style: {
      opacity: 0.04
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-3xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 20
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl md:text-5xl font-bold mb-3", style: {
          color: "var(--cream)",
          fontFamily: "var(--font-display)"
        }, children: "Réservez Votre Table" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg", style: {
          color: "var(--cream)"
        }, children: "Assurez-vous une place dans votre restaurant préféré à Lomé" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "bg-white rounded-2xl p-6 md:p-8 grid md:grid-cols-2 gap-4 shadow-2xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, placeholder: "Votre nom", value: form.name, onChange: (e) => setForm({
          ...form,
          name: e.target.value
        }), className: "p-3 rounded-lg border md:col-span-2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, placeholder: "+228...", value: form.phone, onChange: (e) => setForm({
          ...form,
          phone: e.target.value
        }), className: "p-3 rounded-lg border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: "1", max: "20", value: form.guests, onChange: (e) => setForm({
          ...form,
          guests: e.target.value
        }), className: "p-3 rounded-lg border", placeholder: "Nombre de personnes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "date", value: form.date, onChange: (e) => setForm({
          ...form,
          date: e.target.value
        }), className: "p-3 rounded-lg border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "time", value: form.time, onChange: (e) => setForm({
          ...form,
          time: e.target.value
        }), className: "p-3 rounded-lg border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn-gold md:col-span-2 justify-center", children: "Envoyer la réservation" })
      ] })
    ] })
  ] });
}
function Testimonials() {
  const reviews = [{
    name: "Kossi A.",
    text: "Un service impeccable et une cuisine délicieuse. Le poulet braisé est à tomber !"
  }, {
    name: "Afi M.",
    text: "Mon endroit préféré à Lomé pour les soirées entre amis. Ambiance et cocktails au top."
  }, {
    name: "Jean-Pierre D.",
    text: "Cadre chic, accueil chaleureux. La Favorite mérite vraiment son nom."
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24", style: {
    background: "var(--cream)"
  }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-center text-4xl md:text-5xl font-bold mb-14", style: {
      color: "var(--bordeaux)",
      fontFamily: "var(--font-display)"
    }, children: "Ils nous aiment" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6", children: reviews.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      x: -30
    }, whileInView: {
      opacity: 1,
      x: 0
    }, viewport: {
      once: true
    }, transition: {
      delay: i * 0.15
    }, className: "bg-white rounded-2xl p-6", style: {
      border: "1px solid var(--gold)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mb-3", children: [...Array(5)].map((_, j) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 18, fill: "var(--gold)", stroke: "var(--gold)" }, j)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "italic opacity-80 mb-4", children: [
        '"',
        r.text,
        '"'
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold", style: {
        color: "var(--bordeaux)"
      }, children: r.name })
    ] }, i)) })
  ] }) });
}
function MapSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20", style: {
    background: "white"
  }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-center text-4xl md:text-5xl font-bold mb-3", style: {
      color: "var(--bordeaux)",
      fontFamily: "var(--font-display)"
    }, children: "Nous Trouver" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center opacity-75 mb-10 flex items-center justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 18, style: {
        color: "var(--gold)"
      } }),
      " ",
      ADDRESS
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl overflow-hidden", style: {
      border: "2px solid var(--gold)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: "La Favorite map", src: "https://www.google.com/maps?q=Agoe+Cacaveli+Lome+Togo&output=embed", className: "w-full h-[400px] border-0", loading: "lazy" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center mt-6 opacity-75", children: [
      "Appelez-nous : ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `tel:${PHONE_DISPLAY.replace(/\s/g, "")}`, className: "font-bold", style: {
        color: "var(--bordeaux)"
      }, children: PHONE_DISPLAY })
    ] })
  ] }) });
}
export {
  HomePage as component
};
