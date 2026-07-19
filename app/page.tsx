"use client";

import { FormEvent, useEffect, useState } from "react";

const flavours = [
  {
    slug: "original",
    name: "Original",
    note: "Smooth. Pure. Classic.",
    can: "/assets/matcha-mazu-can-original_web.webp",
    ingredient: "/assets/matcha-mazu-ingredients-original_web.webp",
  },
  {
    slug: "strawberry",
    name: "Strawberry",
    note: "Sweet. Bright. Refreshing.",
    can: "/assets/matcha-mazu-can-strawberry_web.webp",
    ingredient: "/assets/matcha-mazu-ingredients-strawberry_web.webp",
  },
  {
    slug: "mango",
    name: "Mango Coconut",
    note: "Tropical. Creamy. Dreamy.",
    can: "/assets/matcha-mazu-can-mango-coconut_web.webp",
    ingredient: "/assets/matcha-mazu-ingredients-mango-coconut_web.webp",
  },
  {
    slug: "blueberry",
    name: "Blueberry",
    note: "Juicy. Sweet. Balanced.",
    can: "/assets/matcha-mazu-can-blueberry_web.webp",
    ingredient: "/assets/matcha-mazu-ingredients-blueberry_web.webp",
  },
  {
    slug: "chocolate",
    name: "Chocolate",
    note: "Rich. Smooth. Indulgent.",
    can: "/assets/matcha-mazu-can-chocolate_web.webp",
    ingredient: "/assets/matcha-mazu-ingredients-chocolate_web.webp",
  },
  {
    slug: "yuzu",
    name: "Yuzu Lemonade",
    note: "Zesty. Light. Uplifting.",
    can: "/assets/matcha-mazu-can-yuzu-lemonade_web.webp",
    ingredient: "/assets/matcha-mazu-ingredients-yuzu-lemonade_web.webp",
  },
];

const gallery = [
  ["/assets/matcha-mazu-lifestyle-mango-product_web.webp", "Mango Coconut MATCHA MĀZU with fresh mango and coconut"],
  ["/assets/matcha-mazu-lifestyle-mango-glass_web.webp", "Iced mango matcha beside a Mango Coconut can"],
  ["/assets/matcha-mazu-lifestyle-hand-strawberry_web.webp", "Strawberry MATCHA MĀZU held outdoors"],
  ["/assets/matcha-mazu-lifestyle-strawberry-iced-matcha_web.webp", "Top-down strawberry iced matcha"],
  ["/assets/matcha-mazu-lifestyle-chocolate-product_web.webp", "Chocolate MATCHA MĀZU with dark chocolate"],
  ["/assets/matcha-mazu-lifestyle-blueberry-product_web.webp", "Blueberry MATCHA MĀZU beside an iced blueberry matcha"],
];

const navItems = [
  ["top", "Home"],
  ["story", "About"],
  ["flavours", "Flavours"],
  ["shop", "Shop"],
  ["moments", "Find Us"],
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`brand-logo${light ? " brand-logo--light" : ""}`} aria-label="MATCHA MĀZU">
      <span className="brand-leaf" aria-hidden="true"><i /><i /></span>
      <span><small>MATCHA</small><strong>MĀZU</strong></span>
    </span>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("has-js");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const updateScroll = () => {
      setScrolled(window.scrollY > 48);
      if (!reducedMotion) {
        document.documentElement.style.setProperty("--hero-shift", `${Math.min(window.scrollY * 0.11, 60)}px`);
      }
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7%" });
    document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));

    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target.id) setActiveSection(visible.target.id);
    }, { rootMargin: "-30% 0px -58%", threshold: [0, 0.15, 0.4] });
    document.querySelectorAll("[data-nav-section]").forEach((element) => sectionObserver.observe(element));

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      revealObserver.disconnect();
      sectionObserver.disconnect();
      document.documentElement.classList.remove("has-js");
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    return () => document.body.classList.remove("menu-is-open");
  }, [menuOpen]);

  const submitNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubscribed(true);
  };

  return (
    <main>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}${menuOpen ? " menu-open" : ""}`}>
        <a className="logo-link" href="#top" onClick={() => setMenuOpen(false)}><Logo /></a>
        <nav id="primary-nav" aria-label="Primary navigation">
          {navItems.map(([id, label]) => (
            <a key={id} className={activeSection === id ? "is-active" : ""} aria-current={activeSection === id ? "page" : undefined} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="header-actions" aria-label="Account and cart">
          <button aria-label="Account"><span aria-hidden="true">♙</span></button>
          <button aria-label="Shopping bag"><span aria-hidden="true">▢</span></button>
        </div>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen((open) => !open)}>
          <span /><span />
        </button>
      </header>

      <section className="hero" id="top" data-nav-section>
        <img className="hero-art" src="/assets/matcha-mazu-hero-strawberry-splash-v2_web.webp" alt="Strawberry MATCHA MĀZU surrounded by a dynamic matcha and milk splash" fetchPriority="high" />
        <div className="hero-copy" data-reveal>
          <p className="eyebrow">Japanese matcha iced latte</p>
          <h1>Matcha,<br />But <em>More.</em></h1>
          <a className="button button--dark" href="#flavours">Explore flavours <span>→</span></a>
          <div className="hero-values" aria-label="Product highlights">
            <div><span>◒</span><p>Real Japanese<br />matcha</p></div>
            <div><span>✣</span><p>Real<br />ingredients</p></div>
            <div><span>◇</span><p>No artificial<br />colors</p></div>
            <div><span>✥</span><p>Chilled for<br />max freshness</p></div>
          </div>
        </div>
        <div className="hero-stamp" aria-hidden="true"><span>Real matcha · Real flavour ·</span><b>⌁</b></div>
        <a className="scroll-cue" href="#flavours" aria-label="Scroll to flavours"><span>Scroll</span><i /></a>
      </section>

      <section className="flavours" id="flavours" data-nav-section>
        <div className="section-heading" data-reveal>
          <p className="eyebrow">Our flavours</p>
          <h2>Six Reasons to Love Matcha</h2>
          <div className="heading-rule"><span>⌁</span></div>
        </div>
        <div className="flavour-grid">
          {flavours.map((flavour, index) => (
            <article className={`flavour-card flavour-card--${flavour.slug}`} key={flavour.slug} data-reveal style={{ "--reveal-delay": `${index * 55}ms` } as React.CSSProperties}>
              <div className="flavour-visual">
                <img className="ingredient-cutout" src={flavour.ingredient} alt="" aria-hidden="true" loading="lazy" />
                <img className="can-cutout" src={flavour.can} alt={`${flavour.name} MATCHA MĀZU can`} loading={index > 1 ? "lazy" : "eager"} />
              </div>
              <h3>{flavour.name}</h3>
              <p>{flavour.note}</p>
              <button type="button" aria-label={`View ${flavour.name}`}><span aria-hidden="true">↓</span></button>
            </article>
          ))}
        </div>
      </section>

      <section className="story" id="story" data-nav-section>
        <div className="story-image" data-reveal>
          <img src="/assets/matcha-mazu-still-life-matcha-whisk_web.webp" alt="Bamboo matcha whisk and ceremonial matcha powder" loading="lazy" />
        </div>
        <div className="story-copy" data-reveal>
          <p className="eyebrow">Crafted with care</p>
          <h2>Real Matcha.<br />Real Difference.</h2>
          <div className="small-rule"><span>⌁</span></div>
          <p>We use premium Japanese matcha, stone-ground for a smoother taste, vibrant color and natural goodness in every sip.</p>
          <a className="button button--light" href="#shop">Our matcha <span>→</span></a>
        </div>
        <div className="story-points" data-reveal>
          <div><span>⌁</span><p><strong>Premium Japanese matcha</strong>Stone-ground for a rich, smooth and vibrant flavor.</p></div>
          <div><span>✣</span><p><strong>Natural goodness</strong>Packed with antioxidants and feel-good energy.</p></div>
          <div><span>♧</span><p><strong>Café quality</strong>Crafted to deliver the perfect balance in every can.</p></div>
        </div>
      </section>

      <section className="moment" id="shop" data-nav-section>
        <div className="moment-copy" data-reveal>
          <p className="eyebrow">Made for real life</p>
          <h2>Your Matcha<br />Moment.<br /><em>Anywhere.</em></h2>
          <div className="small-rule"><span>⌁</span></div>
          <p>Chilled, convenient and made to move with you.</p>
          <a className="button button--dark" href="#moments">Made to go <span>→</span></a>
        </div>
        <div className="moment-photo moment-photo--hand" data-reveal>
          <img src="/assets/matcha-mazu-lifestyle-hand-strawberry_web.webp" alt="Hand holding a chilled Strawberry MATCHA MĀZU can" loading="lazy" />
        </div>
        <div className="moment-list" data-reveal>
          <p className="eyebrow">Perfect for</p>
          <ul>
            <li><span>♙</span><p><strong>Busy days</strong>Your energy, naturally.</p></li>
            <li><span>◇</span><p><strong>Study sessions</strong>Stay focused, stay fresh.</p></li>
            <li><span>▢</span><p><strong>Work breaks</strong>A moment that moves you forward.</p></li>
            <li><span>✦</span><p><strong>On-the-go</strong>Matcha that fits your lifestyle.</p></li>
          </ul>
        </div>
        <div className="moment-photo moment-photo--glass" data-reveal>
          <img src="/assets/matcha-mazu-topdown-iced-matcha_web.webp" alt="Top-down glass of iced matcha with matcha powder" loading="lazy" />
        </div>
      </section>

      <section className="moments" id="moments" data-nav-section>
        <div className="section-heading section-heading--compact" data-reveal>
          <p className="eyebrow">Be part of our matcha moments</p>
          <h2>Share. Sip. Inspire.</h2>
          <p className="hashtag">#MatchaMazu</p>
        </div>
        <div className="gallery">
          {gallery.map(([src, alt], index) => <img key={src} src={src} alt={alt} loading="lazy" data-reveal style={{ "--reveal-delay": `${index * 45}ms` } as React.CSSProperties} />)}
        </div>
      </section>

      <section className="newsletter" id="newsletter">
        <div data-reveal>
          <p className="eyebrow">Stay in the loop</p>
          <p>Be the first to know about new flavours, offers and more.</p>
        </div>
        <form onSubmit={submitNewsletter} data-reveal>
          <label className="sr-only" htmlFor="email">Email address</label>
          <input id="email" type="email" placeholder="Enter your email" autoComplete="email" required disabled={subscribed} />
          <button type="submit" aria-label="Subscribe" disabled={subscribed}>{subscribed ? "✓" : "→"}</button>
        </form>
        <p className="form-status" aria-live="polite">{subscribed ? "Welcome to the MĀZU mood." : ""}</p>
        <div className="socials" aria-label="Social media" data-reveal><a href="#">IG</a><a href="#">TT</a><a href="#">FB</a><a href="#">YT</a></div>
      </section>

      <footer>
        <div className="footer-brand"><Logo light /><p>Matcha, But<br /><em>More.</em></p></div>
        <div><h3>Shop</h3><a href="#flavours">All Flavours</a><a href="#flavours">Bundle Packs</a><a href="#flavours">Merch</a></div>
        <div><h3>About</h3><a href="#story">Our Story</a><a href="#story">Our Matcha</a><a href="#story">Sustainability</a></div>
        <div><h3>Help</h3><a href="#newsletter">FAQs</a><a href="#newsletter">Shipping & Returns</a><a href="#newsletter">Contact Us</a></div>
        <div><h3>Find Us</h3><a href="#moments">Store Locator</a><a href="#moments">Stockists</a></div>
        <div className="legal"><p>© 2026 Matcha Māzu.<br />All rights reserved.</p><a href="#">Privacy Policy</a><a href="#">Terms & Conditions</a></div>
      </footer>
    </main>
  );
}
