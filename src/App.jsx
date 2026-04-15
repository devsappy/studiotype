import { useEffect, useState } from "react";
import {
  RocketArt,
  CocktailArt,
  PigArt,
  ThumbsUpArt,
  BowlArt,
  HeadphonesArt,
  ThisWayUpBox,
  HandleWithCareBox,
  TargetIllustration,
  StartSign,
  SmileyFace,
  FistArt,
  SkullBox,
  HandPointArt,
  SwipeArt,
  HMBLBadge,
  ChainLinks,
  HandThrowingArt,
  HeadphoneBoy,
} from "./Illustrations.jsx";

/* =================================================================
   TOP BAR
   ================================================================= */
const NAV_LINKS = [
  { href: "#work", label: "Our Work" },
  { href: "#services", label: "Services" },
  { href: "#secrets", label: "Shared Secrets" },
  { href: "#careers", label: "Careers" },
  { href: "#contact", label: "Get in Touch", cta: true },
];

const TopBar = () => {
  const [open, setOpen] = useState(false);

  // Lock body scroll when menu is open; restore on close/unmount.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className="topbar" role="banner">
        <p className="topbar__tag">
          From cool idea to{" "}
          <span className="mark">insanely great product.</span>
        </p>

        <nav className="nav" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className={l.cta ? "is-cta" : ""}>
              {l.label}
            </a>
          ))}
        </nav>

        <button
          className="nav__toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            {open ? (
              <path
                d="M5 5l12 12M17 5L5 17"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M3 6h16M3 11h16M3 16h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </header>

      {/* Mobile menu overlay */}
      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <nav className="mobile-menu__nav" aria-label="Mobile primary">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={l.cta ? "is-cta" : ""}
              onClick={close}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
};

/* =================================================================
   HERO
   ================================================================= */
const Hero = () => (
  <section className="hero" aria-label="Intro">
    <h1 className="hero__wordmark">
      studiotype
      <span className="hero__dot" aria-hidden="true" />
    </h1>

    <div className="hero__collage" aria-hidden="true">
      {/* Left — boxes stack */}
      <div className="c-boxes">
        <div className="c-boxes__row">
          <ThisWayUpBox />
          <HandleWithCareBox />
        </div>
        <div className="c-boxes__start">
          <StartSign />
        </div>
      </div>

      {/* Middle-left — smiley floating */}
      <div className="c-smiley">
        <SmileyFace size={140} />
      </div>

      {/* Middle — target with pointing hands */}
      <div className="c-target">
        <span className="c-target__hand c-target__hand--l">
          <FistArt size={72} color="#ff5a1f" />
        </span>
        <TargetIllustration size={280} />
        <span className="c-target__hand c-target__hand--r">
          <FistArt size={72} color="#ff5a1f" />
        </span>
      </div>

      {/* Right — skull + chains + phone */}
      <div className="c-right">
        <div className="c-right__skull">
          <SkullBox />
        </div>
        <div className="c-right__chains">
          <ChainLinks />
        </div>
        <div className="c-right__phone" aria-hidden="true">
          <svg viewBox="0 0 60 80" width="60" height="80" fill="none">
            <rect x="3" y="3" width="54" height="74" rx="8" fill="#0a0a0a" />
            <rect x="8" y="10" width="44" height="54" rx="2" fill="#ff5a1f" opacity="0.2" />
            <circle cx="30" cy="70" r="2.5" fill="#ff5a1f" />
            <text x="30" y="40" fontFamily="Archivo Black" fontSize="18" fill="#ff5a1f" textAnchor="middle">H</text>
          </svg>
        </div>
      </div>
    </div>
  </section>
);

/* =================================================================
   CASE STUDIES
   ================================================================= */
const CASES = [
  {
    title: "Reaching orbit with Apex Labs",
    body:
      "We helped a research team compress years of launch ops into a single, unified mission console.",
    theme: "dark",
    art: <RocketArt />,
  },
  {
    title: "Welcome aboard the Grand Cruise",
    body:
      "We rebuilt the onboarding experience for a cruise line serving millions of guests each year.",
    theme: "light",
    art: <CocktailArt />,
  },
  {
    title: "From zero to MVP with Piggy",
    body:
      "Our team took the founders' napkin sketch into a working, pitch-ready investor product in twelve weeks.",
    theme: "dark",
    art: <PigArt />,
  },
  {
    title: "Always alert with Nexar",
    body:
      "A driver-safety product that helps millions avoid crashes through smart alerts and real-time AI.",
    theme: "light",
    art: <ThumbsUpArt color="#ff5a1f" />,
  },
  {
    title: "Aleno is ready to take your order",
    body:
      "We partnered with the team to scale up their restaurant management platform and relaunch the brand.",
    theme: "dark",
    art: <BowlArt />,
  },
  {
    title: "Thank you for the Muzi",
    body:
      "The Muzi premium audio app pairs stunning industrial design with a frictionless listening experience.",
    theme: "orange",
    art: <HeadphonesArt color="#fff" />,
  },
];

const CaseStudies = () => (
  <section className="section cases-section" id="work" aria-label="Case studies">
    {/* Peek-out decorations */}
    <span className="peek peek--tl" aria-hidden="true">
      <SmileyFace size={64} />
    </span>
    <span className="peek peek--br" aria-hidden="true">
      <FistArt size={54} />
    </span>

    <div className="container">
      <h2 className="sect-heading">
        We help startups and enterprises design digital products that{" "}
        <span className="hl">just work.</span>
      </h2>

      <div className="cases">
        {CASES.map((c, i) => (
          <article
            key={i}
            className={`case case--${c.theme}`}
            tabIndex={0}
            role="link"
            aria-label={c.title}
          >
            <div>
              <h3 className="case__title">{c.title}</h3>
              <p className="case__body">{c.body}</p>
            </div>
            <div className="case__art">{c.art}</div>
          </article>
        ))}
      </div>

      <button className="cases__cta" type="button">
        View all case studies
      </button>
    </div>
  </section>
);

/* =================================================================
   ORANGE STAT BANNER
   ================================================================= */
const StatBanner = () => (
  <section className="stat" aria-label="Stats">
    <span className="peek peek--stat" aria-hidden="true">
      <FistArt size={80} color="#fff" />
    </span>
    <p className="stat__lede">
      Our startup clients have raised over $370M on the strength of products
      we've helped them design.
    </p>
    <div className="stat__big" aria-hidden="true">
      <span>$370</span>
      <svg className="target-inline" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="94" fill="#fff" />
        <circle cx="100" cy="100" r="72" fill="#ff5a1f" />
        <circle cx="100" cy="100" r="52" fill="#fff" />
        <circle cx="100" cy="100" r="32" fill="#ff5a1f" />
        <circle cx="100" cy="100" r="14" fill="#fff" />
        <circle cx="100" cy="100" r="4" fill="#0a0a0a" />
      </svg>
      <span>M</span>
    </div>
  </section>
);

/* =================================================================
   DARK MANIFESTO + FEATURES
   ================================================================= */
const Manifesto = () => (
  <section className="manifesto" id="services" aria-label="How we work">
    <span className="peek peek--manifesto-tr" aria-hidden="true">
      <ChainLinks />
    </span>
    <div className="container">
      <h2 className="manifesto__heading">
        We don't work for our clients.{" "}
        <span className="hl">We work with them.</span>
      </h2>

      <div className="features">
        <div className="feature">
          <div className="feature__art">
            <HandPointArt />
          </div>
          <h3 className="feature__title">One product, one team</h3>
          <p className="feature__body">
            Our team won't juggle your product for you. Our job is to help you
            bring it to market, and we focus on what it needs.
          </p>
        </div>

        <div className="feature">
          <div className="feature__art">
            <SwipeArt />
          </div>
          <h3 className="feature__title">S, M, L, XL</h3>
          <p className="feature__body">
            We've worked for small and large companies. We help nimble startups
            think, like unicorns, and we help multinational corporations think,
            like startups.
          </p>
        </div>

        <div className="feature">
          <div className="feature__art">
            <HMBLBadge />
          </div>
          <h3 className="feature__title">You go, we follow</h3>
          <p className="feature__body">
            Studiotype is nimble, flexible and distributed. Our main office is
            in Prague, but our people are also in Warsaw, Stockholm, New York.
          </p>
        </div>
      </div>
    </div>
  </section>
);

/* =================================================================
   WORK SHOUT
   ================================================================= */
const WorkShout = () => (
  <section className="work-shout" aria-hidden="true">
    <div className="work-shout__kicker">
      <HandThrowingArt />
    </div>
    <div className="work-shout__text">
      <span>w</span>
      <span className="work-shout__mascot">
        <HeadphoneBoy />
      </span>
      <span>rk!</span>
    </div>
  </section>
);

/* =================================================================
   CONTACT FORM
   ================================================================= */
const ContactForm = () => {
  const [state, setState] = useState({
    email: "",
    project: "",
    newsletter: false,
    privacy: false,
    submitted: false,
  });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!state.email || !state.privacy) return;
    setState((s) => ({ ...s, submitted: true }));
  };

  return (
    <section className="contact" id="contact" aria-label="Contact">
      <div>
        <p className="contact__lede">
          Do you have a project that needs some love? Fill in the form below,
          or wave at{" "}
          <a href="mailto:hi@studiotype.com">hi@studiotype.com</a>. We'll get
          back to you right away.
        </p>
      </div>

      <form onSubmit={onSubmit} noValidate>
        <div className="form__field">
          <label htmlFor="email" className="form__label">
            Your email
          </label>
          <input
            id="email"
            className="form__input"
            type="email"
            autoComplete="email"
            required
            value={state.email}
            onChange={(e) =>
              setState((s) => ({ ...s, email: e.target.value }))
            }
          />
        </div>

        <div className="form__field">
          <label htmlFor="project" className="form__label">
            A few words about your project (optional)
          </label>
          <textarea
            id="project"
            className="form__textarea"
            rows={2}
            value={state.project}
            onChange={(e) =>
              setState((s) => ({ ...s, project: e.target.value }))
            }
          />
        </div>

        <div className="form__checks">
          <label className="form__check">
            <input
              type="checkbox"
              checked={state.newsletter}
              onChange={(e) =>
                setState((s) => ({ ...s, newsletter: e.target.checked }))
              }
            />
            <span>
              Yes, I want to subscribe to the Shared Secrets newsletter for
              good advice for startups.
            </span>
          </label>

          <label className="form__check">
            <input
              type="checkbox"
              required
              checked={state.privacy}
              onChange={(e) =>
                setState((s) => ({ ...s, privacy: e.target.checked }))
              }
            />
            <span>I confirm that I read and agree to our privacy policy.</span>
          </label>
        </div>

        <button
          type="submit"
          className="form__submit"
          disabled={!state.email || !state.privacy || state.submitted}
        >
          {state.submitted ? "Sent — thanks!" : "Knock, Knock"}
        </button>
      </form>
    </section>
  );
};

/* =================================================================
   FOOTER
   ================================================================= */
const Footer = () => (
  <footer className="footer" role="contentinfo">
    <div className="footer__top">
      <div className="footer__city">
        <h4>Prague, CZ</h4>
        <p>Karlovo náměstí 10</p>
        <p>Prague 2, 120 00</p>
      </div>

      <div className="footer__city">
        <h4>New York, NY</h4>
        <p>228 Park Ave S</p>
        <p>New York, NY 10003</p>
      </div>

      <p className="footer__tag">
        From cool idea to <span className="mark">insanely great product.</span>
      </p>

      <div className="footer__mascot" aria-hidden="true">
        <SmileyFace size={72} />
      </div>
    </div>

    <div className="footer__bottom">
      <p>© {new Date().getFullYear()} Studiotype. All rights reserved.</p>
      <div className="footer__social">
        <a href="#">Facebook</a>
        <a href="#">Instagram</a>
        <a href="#">LinkedIn</a>
        <a href="#">Twitter</a>
        <a href="#">Behance</a>
        <a href="#">Dribbble</a>
      </div>
    </div>
  </footer>
);

/* =================================================================
   APP
   ================================================================= */
function App() {
  return (
    <>
      <TopBar />
      <Hero />
      <CaseStudies />
      <StatBanner />
      <Manifesto />
      <WorkShout />
      <ContactForm />
      <Footer />
    </>
  );
}

export default App;
