/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import {
  ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, CakeSlice, ChevronDown, Clock,
  Coffee, Croissant, Globe, MapPin, Menu as MenuIcon, Phone, Wheat, X,
} from "lucide-react";
import { translations, type Language, type Translation } from "./translations";

const brand = "Fresh Bakery";
const samplePhone = "+81 0-1234-xxxx";
const sampleEmail = "info@xxxx.jp";
const navSections = ["home", "menu", "about", "gallery"] as const;
const slides = ["bakery.jpg", "coffee.webp", "tarts.webp"];
const languageKey = "fresh-bakery-language";

function Header({ lang, changeLanguage }: { lang: Language; changeLanguage: (lang: Language) => void }) {
  const nav = translations[lang].nav;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = [...navSections, "contact"].map(id => document.getElementById(id)!);
    function updateSection() {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const visible = sections.filter(section => section.getBoundingClientRect().top <= window.innerHeight * 0.35);
      setActive(atBottom ? "contact" : visible.at(-1)?.id ?? "home");
    }
    updateSection();
    window.addEventListener("scroll", updateSection);
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, []);

  return (
    <header
      onKeyDown={event => {
        if (open && event.key === "Escape") {
          setOpen(false);
          document.getElementById("nav-toggle")?.focus();
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap header-inner">
        <a href="#home" className="logo" onClick={() => setOpen(false)}>
          <img src="/wheat.svg" width="40" height="44" alt="" />
          <span lang="en">{brand}</span>
        </a>
        <button id="nav-toggle" className="toggle" aria-label={nav.toggle} aria-controls="navigation"
          aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <MenuIcon />}
        </button>
        <nav id="navigation" className={open ? "open" : ""}>
          {navSections.map(id => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}>{nav[id]}</a>
          ))}
          <a className="mobile-visit" href="#contact" onClick={() => setOpen(false)}>{nav.contact}</a>
        </nav>
        <div className="actions">
          <label className="language">
            <Globe size={18} />
            {lang === "en" ? "EN" : "日本語"}
            <ChevronDown size={15} />
            <select aria-label={nav.language} value={lang} onChange={event => changeLanguage(event.target.value as Language)}>
              <option lang="en" value="en">English</option>
              <option lang="ja" value="ja">日本語</option>
            </select>
          </label>
          <a href="#contact" className="button visit"><MapPin size={17} />{nav.contact}</a>
        </div>
      </div>
    </header>
  );
}

function Hero({ t }: { t: Translation }) {
  const [slide, setSlide] = useState(0);
  const move = (step: number) => setSlide(current => (current + step + slides.length) % slides.length);
  return (
    <section id="home">
      <div className="slides" aria-live="polite">
        {slides.map((file, index) => (
          <img key={file} src={`/images/${file}`} alt={t.hero.photos[index]} aria-hidden={slide !== index}
            fetchPriority={index === 0 ? "high" : "low"} />
        ))}
      </div>
      <div className="wrap hero-inner">
        <div className="intro">
          <div className="eyebrow"><Wheat size={22} />{t.hero.label}</div>
          <h1>{t.hero.title}<br /><em>{t.hero.accent}</em></h1>
          <p>{t.hero.subtitle}</p>
          <div className="hero-links">
            <a className="button explore" href="#menu">{t.hero.cta}<ArrowRight size={19} /></a>
            <a className="button story" href="#about">{t.nav.about}</a>
          </div>
        </div>
        <div className="slider">
          <span className="counter">0{slide + 1}
            <span className="track"><span style={{ width: `${100 * (slide + 1) / slides.length}%` }} /></span>
            0{slides.length}
          </span>
          <button aria-label={t.hero.previous} onClick={() => move(-1)}><ArrowLeft size={19} /></button>
          <button aria-label={t.hero.next} onClick={() => move(1)}><ArrowRight size={19} /></button>
        </div>
      </div>
    </section>
  );
}

const categories = [
  { key: "all", icon: null },
  { key: "bread", icon: Croissant },
  { key: "coffee", icon: Coffee },
  { key: "desserts", icon: CakeSlice },
] as const;
type Category = typeof categories[number]["key"];
const products: { id: keyof Translation["menu"]["items"]; category: Exclude<Category, "all">; price: string }[] = [
  { id: "sourdough", category: "bread", price: "¥1,120" },
  { id: "latte", category: "coffee", price: "¥720" },
  { id: "tart", category: "desserts", price: "¥960" },
  { id: "croissant", category: "bread", price: "¥560" },
  { id: "cold-brew", category: "coffee", price: "¥640" },
  { id: "cake", category: "desserts", price: "¥1,040" },
  { id: "focaccia", category: "bread", price: "¥880" },
  { id: "cappuccino", category: "coffee", price: "¥680" },
  { id: "lemon", category: "desserts", price: "¥920" },
];

function Menu({ menu }: { menu: Translation["menu"] }) {
  const [filter, setFilter] = useState<Category>("all");
  const items = products.filter(item => filter === "all" || item.category === filter);
  return (
    <section id="menu" className="wrap section">
      <div className="menu-heading">
        <h2>{menu.title}</h2>
        <div className="filters" role="group" aria-label={menu.title}>
          {categories.map(({ key, icon: Icon }) => (
            <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>
              {Icon && <Icon size={18} />}{menu.categories[key]}
            </button>
          ))}
        </div>
      </div>
      <div className="products" aria-live="polite">
        {items.map(({ id, price }) => (
          <article key={id}>
            <div className="product-image"><img loading="lazy" src={`/images/${id}.webp`} alt="" /></div>
            <div className="product-heading">
              <h3>{menu.items[id].name}</h3><span>{price}</span>
            </div>
            <p>{menu.items[id].desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact({ lang }: { lang: Language }) {
  const t = translations[lang];
  const { directions } = t.contact;
  const mapQuery = encodeURIComponent(t.contact.address.replace(/\s+/g, " "));
  const station = encodeURIComponent(directions.origin);
  const walkingUrl = `https://www.google.com/maps/dir/?api=1&origin=${station}&destination=${mapQuery}&travelmode=walking&hl=${lang}`;
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>{t.nav.contact}</h2>
        <div className="details">
          <div>
            <h3><MapPin size={20} />{t.contact.location}</h3>
            <p>{t.contact.address}</p>
            <a className="map" target="_blank" rel="noreferrer"
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}>
              {t.contact.map} <ArrowUpRight size={15} />
            </a>
          </div>
          <div>
            <h3><Clock size={20} />{t.contact.hours}</h3>
            <p>{t.contact.dailyHours}</p>
          </div>
          <div>
            <h3><Phone size={20} />{t.contact.label}</h3>
            <p>{samplePhone}</p>
            <p>{sampleEmail}</p>
          </div>
        </div>
        <section className="details directions" aria-labelledby="directions-title">
          <div>
            <h3 id="directions-title">{directions.title}</h3>
            <p>{directions.walkingTime}</p>
            <a className="button walking-route" href={walkingUrl} target="_blank" rel="noreferrer">
              {directions.getDirections} <ArrowUpRight size={17} />
            </a>
            <a className="access-guide" target="_blank" rel="noreferrer"
              href={lang === "ja"
                ? "https://www.shibuya-scramble-square.com/access/"
                : "https://www.shibuya-scramble-square.com/en/index.html"}>
              {directions.guide} <ArrowUpRight size={15} />
            </a>
          </div>
          <div>
            <h4>{directions.jr}</h4>
            <p>{directions.jrRoute}</p>
          </div>
          <div>
            <h4>{directions.underground}</h4>
            <p>{directions.undergroundRoute}</p>
          </div>
        </section>
        <iframe
          className="location-map"
          title={t.contact.mapTitle}
          src={`https://www.google.com/maps?q=${mapQuery}&hl=${lang}&z=16&output=embed`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
        <p className="sample-notice">
          {t.footer.notice} <span>{t.footer.disclaimer}</span>
        </p>
        <div className="copyright">
          <span>© 2026 {brand}. {t.footer.copyright}</span>
          <a href="#home">{t.footer.top}<ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      return localStorage.getItem(languageKey) === "en" ? "en" : "ja";
    } catch {
      return "ja";
    }
  });
  const t = translations[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `${brand} | ${t.hero.label}`;
  }, [lang]);

  function changeLanguage(next: Language) {
    setLang(next);
    try {
      localStorage.setItem(languageKey, next);
    } catch {
      // Language switching still works when browser storage is disabled.
    }
  }

  return (
    <>
      <Header lang={lang} changeLanguage={changeLanguage} />
      <main>
        <Hero t={t} />
        <Menu menu={t.menu} />
        <section id="about">
          <div className="wrap section about-inner">
            <img loading="lazy" src="/images/baker.webp" alt={t.about.alt} />
            <div>
              <div className="eyebrow"><Wheat size={22} />{t.nav.about}</div>
              <h2>{t.about.title}</h2>
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <a className="button visit" href="#contact">{t.nav.contact}<ArrowRight size={18} /></a>
            </div>
          </div>
        </section>
        <section id="gallery" className="wrap section">
          <h2>{t.gallery.title}</h2>
          <div className="gallery-grid">
            {Object.entries(t.gallery.photos).map(([id, alt]) => (
              <img key={id} loading="lazy" src={`/images/${id}.webp`} alt={alt} />
            ))}
          </div>
        </section>
      </main>
      <Contact lang={lang} />
    </>
  );
}
