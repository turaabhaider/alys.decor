import { useState, useEffect, type FormEvent } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  ArrowUpRight,
  ArrowDown,
  Check,
  Sparkles,
  Calendar,
  Users,
} from "lucide-react";

const INSTAGRAM_URL = "https://www.instagram.com/alys.decor/";
const TIKTOK_URL = "https://www.tiktok.com/@alysdecor";
const PHONE_DISPLAY = "(832) 370-6754";
const PHONE_HREF = "tel:8323706754";

const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TikTokIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

type PortfolioItem = {
  id: string;
  title: string;
  category:
    | "Wedding Celebrations"
    | "Quinceañera Designs"
    | "Luxury Reception Styling"
    | "Custom Event Installations"
    | "Modern & Colorful Events";
  image: string;
  aspect: "portrait" | "landscape";
  summary: string;
};

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Our Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    number: "01",
    title: "Luxury Weddings",
    description:
      "Beautifully curated wedding environments, designed to bring elegance, romance, and personality to your special day.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "02",
    title: "Quinceañeras",
    description:
      "Unforgettable celebrations with expressive colors, statement installations, and breathtaking decorative details.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "03",
    title: "Custom Event Design",
    description:
      "Distinctive event concepts and creative installations that transform your vision into an extraordinary experience.",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=85",
  },
];

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "p1",
    title: "Candlelit Ballroom & Floral Canopy",
    category: "Wedding Celebrations",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1100&q=85",
    aspect: "portrait",
    summary: "Architectural floral framing paired with layered candlelight and linen textures.",
  },
  {
    id: "p2",
    title: "Grand Stage & Dramatic Drapery",
    category: "Quinceañera Designs",
    image:
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1200&q=85",
    aspect: "landscape",
    summary: "Sculpted focal staging, warm spotlights, and bespoke celebratory composition.",
  },
  {
    id: "p3",
    title: "Editorial Tablescape Study",
    category: "Luxury Reception Styling",
    image:
      "https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=1100&q=85",
    aspect: "portrait",
    summary: "Fine glassware, low botanical centerpieces, and balanced negative space.",
  },
  {
    id: "p4",
    title: "Sculptural Backdrop Installation",
    category: "Custom Event Installations",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85",
    aspect: "landscape",
    summary: "Custom dimensional geometry engineered for photography and guest arrival.",
  },
  {
    id: "p5",
    title: "Chromatic Lounge & Florals",
    category: "Modern & Colorful Events",
    image:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1100&q=85",
    aspect: "landscape",
    summary: "Vibrant editorial color blocking balanced with refined architectural seating.",
  },
  {
    id: "p6",
    title: "Evening Reception Atelier",
    category: "Luxury Reception Styling",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1100&q=85",
    aspect: "portrait",
    summary: "Warm ambient lighting, suspended accents, and intimate dining proportions.",
  },
];

const GALLERY_STRIP = [
  {
    src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
    label: "Wedding Ceremony Setups",
  },
  {
    src: "https://images.unsplash.com/photo-1561128290-006ebc420726?auto=format&fit=crop&w=900&q=80",
    label: "Luxury Floral Arrangements",
  },
  {
    src: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=900&q=80",
    label: "Elegant Reception Tables",
  },
  {
    src: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=900&q=80",
    label: "Quinceañera Stages",
  },
  {
    src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80",
    label: "Colorful Custom Backdrops",
  },
  {
    src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80",
    label: "Modern Venue Transformations",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "DISCOVER",
    desc: "We learn about your celebration, ideas, and vision.",
  },
  {
    step: "02",
    title: "DESIGN",
    desc: "We explore creative concepts, styling, and design direction.",
  },
  {
    step: "03",
    title: "CREATE",
    desc: "We bring the details together to transform the space.",
  },
  {
    step: "04",
    title: "CELEBRATE",
    desc: "It's time to experience the beautiful environment created for your special moment.",
  },
];

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  guests: string;
  vision: string;
};

const INITIAL_FORM: FormState = {
  fullName: "",
  phone: "",
  email: "",
  eventType: "Luxury Wedding",
  eventDate: "",
  guests: "",
  vision: "",
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePortfolio, setActivePortfolio] = useState<PortfolioItem | null>(null);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 900], [0, 110]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || activePortfolio ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, activePortfolio]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Please enter your full name.";
    if (!form.phone.trim()) nextErrors.phone = "Please enter a phone number.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.eventDate.trim()) nextErrors.eventDate = "Please share your target date.";
    if (!form.vision.trim()) nextErrors.vision = "Tell us briefly about your vision.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal font-sans">
      {/* 3. Navigation */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-ivory/95 backdrop-blur-md text-charcoal border-b border-champagne/50 py-4 shadow-sm"
            : "bg-transparent text-white py-6"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Stacked Logo */}
          <a href="#home" className="leading-none group">
            <span className="font-serif text-2xl md:text-[1.7rem] tracking-[0.22em] font-medium block">
              ALYS
            </span>
            <span
              className={`text-[10px] tracking-[0.28em] uppercase block mt-1 ${
                scrolled ? "text-gold" : "text-champagne"
              }`}
            >
              DESIGN &amp; DECOR
            </span>
          </a>

          {/* Center Nav */}
          <nav className="hidden lg:flex items-center gap-9" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs uppercase tracking-[0.2em] hover:text-gold transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-5">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Alys Design & Decor on Instagram"
              className="hover:text-gold transition-colors"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a
              href="#contact"
              className={`text-xs uppercase tracking-[0.2em] px-5 py-2.5 border transition-all ${
                scrolled
                  ? "border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory"
                  : "border-champagne/80 text-white hover:bg-champagne hover:text-obsidian"
              }`}
            >
              LET&apos;S CREATE
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 hover:text-gold transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-obsidian text-ivory flex flex-col justify-between px-8 py-10"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="font-serif text-2xl tracking-[0.22em] block">ALYS</span>
                <span className="text-[10px] tracking-[0.28em] uppercase text-champagne">
                  DESIGN &amp; DECOR
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-champagne hover:text-white"
              >
                <X className="w-7 h-7" />
              </button>
            </div>

            <nav className="flex flex-col gap-6 my-auto">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-serif text-4xl sm:text-5xl tracking-wide hover:text-champagne transition-colors flex items-baseline gap-4"
                >
                  <span className="text-xs font-sans tracking-[0.25em] text-gold">
                    0{idx + 1}
                  </span>
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-ivory/75">
              <a href={PHONE_HREF} className="hover:text-champagne">
                {PHONE_DISPLAY}
              </a>
              <div className="flex items-center gap-5">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
                <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
                  TikTok
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* 4. Hero Section */}
        <section
          id="home"
          className="relative min-h-screen flex items-end overflow-hidden bg-obsidian text-white"
        >
          <motion.div style={{ y: heroY }} className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1900&q=85"
              alt="Luxury wedding and quinceañera reception with dramatic floral installations and chandeliers"
              className="w-full h-[115%] object-cover object-center scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/45 to-obsidian/35" />
          </motion.div>

          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 pb-12 pt-36">
            <div className="max-w-4xl space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-xs uppercase tracking-[0.32em] text-champagne"
              >
                HOUSTON, TEXAS · LUXURY EVENT DESIGN
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.1 }}
                className="font-serif text-5xl sm:text-7xl lg:text-[5.5rem] leading-[0.98] tracking-[0.02em] font-normal uppercase"
              >
                WE CREATE
                <br />
                MOMENTS THAT
                <br />
                <span className="italic font-light text-champagne">FEEL EXTRAORDINARY.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.22 }}
                className="text-base sm:text-lg text-ivory/85 max-w-xl font-light leading-relaxed"
              >
                Thoughtfully designed celebrations. Unforgettable spaces. Experiences created to
                be remembered.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.32 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2 bg-ivory text-obsidian px-8 py-4 text-xs uppercase tracking-[0.22em] font-medium hover:bg-champagne transition-colors"
                >
                  EXPLORE OUR WORK
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border border-champagne/80 text-white px-8 py-4 text-xs uppercase tracking-[0.22em] hover:bg-white/10 transition-colors"
                >
                  LET&apos;S DESIGN YOUR EVENT
                </a>
              </motion.div>
            </div>

            <div className="mt-16 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] uppercase tracking-[0.26em] text-ivory/75">
              <span>WEDDINGS · QUINCEAÑERAS · EVENT DESIGN</span>
              <a
                href="#introduction"
                className="inline-flex items-center gap-2 hover:text-champagne transition-colors"
              >
                SCROLL TO DISCOVER
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* 5. Introduction Section */}
        <section id="introduction" className="py-24 lg:py-36 bg-ivory">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-14 items-center">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs uppercase tracking-[0.28em] text-gold">
                THE ART OF CELEBRATION
              </p>
              <div className="w-14 h-px bg-champagne" />
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] font-normal">
                Every celebration deserves a setting as extraordinary as the moment itself.
              </h2>
              <p className="text-base text-charcoal/80 leading-relaxed font-light">
                At Alys Design &amp; Decor, we transform ideas into beautiful event experiences
                through thoughtful styling, creative details, and distinctive design.
              </p>
            </div>

            <div className="lg:col-span-7 relative">
              <div className="overflow-hidden aspect-[4/5] sm:aspect-[16/12] bg-sand">
                <img
                  src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=85"
                  alt="Editorial floral tablescape and warm candlelight"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:block w-56 lg:w-64 aspect-[3/4] overflow-hidden border-8 border-ivory shadow-xl -mt-36 ml-auto mr-6 relative z-10 bg-sand">
                <img
                  src="https://images.unsplash.com/photo-1561128290-006ebc420726?auto=format&fit=crop&w=800&q=80"
                  alt="Close-up of luxury event blooms"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 6. Services Section (Asymmetrical Grid) */}
        <section id="services" className="py-24 lg:py-36 bg-sand/60 border-y border-champagne/40">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.28em] text-gold">WHAT WE CREATE</p>
                <h2 className="font-serif text-4xl sm:text-6xl font-normal">
                  Designed Around Your Moment.
                </h2>
              </div>
              <p className="text-sm text-charcoal/70 max-w-sm">
                Bespoke spatial styling for Houston celebrations, receptions, and architectural
                installations.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {SERVICES.map((service, idx) => (
                <motion.article
                  key={service.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.08 }}
                  className={`group bg-ivory border border-champagne/50 overflow-hidden ${
                    idx === 0
                      ? "lg:col-span-6"
                      : idx === 1
                      ? "lg:col-span-6 lg:mt-16"
                      : "lg:col-span-8 lg:col-start-3"
                  }`}
                >
                  <div className="overflow-hidden aspect-[16/10] bg-charcoal/5">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-8 sm:p-10 space-y-4">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-gold">
                      <span>SERVICE {service.number}</span>
                      <Sparkles className="w-4 h-4 opacity-70" />
                    </div>
                    <h3 className="font-serif text-3xl sm:text-4xl font-normal">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-base text-charcoal/75 leading-relaxed">
                      {service.description}
                    </p>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-charcoal border-b border-gold pb-1 hover:text-gold transition-colors pt-2"
                    >
                      Explore service
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Signature Portfolio */}
        <section id="portfolio" className="py-24 lg:py-36 bg-ivory">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="max-w-2xl mb-16 space-y-3">
              <p className="text-xs uppercase tracking-[0.28em] text-gold">
                A COLLECTION OF CELEBRATIONS
              </p>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal">
                Moments We&apos;ve Made Unforgettable.
              </h2>
            </div>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-7 space-y-7">
              {PORTFOLIO_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivePortfolio(item)}
                  className={`group relative block w-full text-left overflow-hidden bg-obsidian ${
                    item.aspect === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-white">
                    <p className="text-[10px] uppercase tracking-[0.26em] text-champagne mb-1.5">
                      {item.category}
                    </p>
                    <div className="flex items-end justify-between gap-4">
                      <h3 className="font-serif text-2xl sm:text-3xl leading-tight">
                        {item.title}
                      </h3>
                      <ArrowUpRight className="w-5 h-5 shrink-0 text-champagne group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Brand Statement Section */}
        <section className="relative py-32 lg:py-44 overflow-hidden bg-obsidian text-white">
          <img
            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1800&q=80"
            alt="Dramatic luxury event lighting and floral installation"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center space-y-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75 }}
              className="font-serif text-4xl sm:text-6xl lg:text-7xl uppercase leading-[1.03] tracking-[0.03em]"
            >
              WE DON&apos;T JUST DECORATE SPACES.
              <br />
              <span className="italic font-light text-champagne">WE CREATE EXPERIENCES.</span>
            </motion.h2>
            <p className="text-base sm:text-lg text-ivory/80 max-w-2xl mx-auto font-light">
              From the first creative idea to the smallest finishing detail, every element
              contributes to an unforgettable celebration.
            </p>
          </div>
        </section>

        {/* 9. About Alys */}
        <section id="about" className="py-24 lg:py-36 bg-ivory">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 overflow-hidden aspect-[4/5] bg-sand">
              <img
                src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=85"
                alt="Styled celebration environment by Alys Design & Decor"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.28em] text-gold">BEHIND THE DESIGN</p>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal leading-tight">
                Creativity in Every Detail.
              </h2>
              <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed font-light">
                Alys Design &amp; Decor is driven by a passion for transforming spaces and creating
                memorable celebrations. Combining modern design with expressive details, we bring
                unique event visions to life through custom wedding and quinceañera decor.
              </p>
              <div className="pt-6 border-t border-champagne/60">
                <p className="font-serif italic text-2xl sm:text-3xl text-charcoal">
                  &ldquo;Designed with intention. Created to be remembered.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 10. The Creative Process */}
        <section className="py-24 lg:py-32 bg-sand/70 border-y border-champagne/40">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="max-w-2xl mb-16 space-y-3">
              <p className="text-xs uppercase tracking-[0.28em] text-gold">
                FROM VISION TO EXPERIENCE
              </p>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal">
                Your Vision. Our Creative Touch.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6 relative">
              <div className="hidden lg:block absolute top-7 left-0 right-0 h-px bg-champagne" />
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="relative pl-8 lg:pl-0 border-l lg:border-l-0 border-champagne pt-1 lg:pt-0"
                >
                  <span className="inline-flex items-center justify-center w-14 h-14 bg-ivory border border-champagne font-serif italic text-2xl text-charcoal relative z-10 mb-5">
                    {item.step}
                  </span>
                  <h3 className="text-xs uppercase tracking-[0.25em] font-semibold text-charcoal mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-charcoal/75 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Immersive Dark Gallery Section */}
        <section className="py-24 lg:py-36 bg-obsidian text-ivory">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.28em] text-champagne">
                  HOUSTON · HTX ARCHIVE
                </p>
                <h2 className="font-serif text-4xl sm:text-6xl uppercase tracking-[0.02em]">
                  DESIGNED TO BE REMEMBERED.
                </h2>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 border border-champagne/70 px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-champagne hover:text-obsidian transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                  FOLLOW OUR CREATIVE JOURNEY
                </a>
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-ivory text-obsidian px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-champagne transition-colors"
                >
                  <TikTokIcon className="w-4 h-4" />
                  WATCH OUR EVENT TRANSFORMATIONS
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {GALLERY_STRIP.map((photo) => (
                <div key={photo.label} className="group relative aspect-[4/3] overflow-hidden bg-charcoal">
                  <img
                    src={photo.src}
                    alt={photo.label}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-transparent to-transparent" />
                  <p className="absolute bottom-4 left-5 text-xs uppercase tracking-[0.22em] text-champagne">
                    {photo.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 12. Contact & Event Inquiry Section */}
        <section id="contact" className="py-24 lg:py-36 bg-ivory">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-14">
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.28em] text-gold">INQUIRIES</p>
                <h2 className="font-serif text-4xl sm:text-5xl uppercase leading-tight">
                  LET&apos;S CREATE SOMETHING UNFORGETTABLE.
                </h2>
                <p className="text-base text-charcoal/80 font-light leading-relaxed">
                  Have a celebration in mind? Let&apos;s talk about your vision and create an
                  experience worth remembering.
                </p>
              </div>

              <div className="border-t border-b border-champagne py-6 space-y-3">
                <p className="text-xs uppercase tracking-[0.24em] text-charcoal/60">
                  Direct Contact
                </p>
                <p className="font-serif text-3xl">Gerardo</p>
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2.5 text-lg font-medium hover:text-gold transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold" />
                  {PHONE_DISPLAY}
                </a>
                <p className="text-sm text-charcoal/70">Houston, Texas (HTX)</p>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2 bg-charcoal text-ivory px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-obsidian transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-charcoal text-charcoal px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-sand transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                  Instagram DM
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-champagne/60 p-8 sm:p-12 shadow-sm">
              {submitted ? (
                <div className="py-12 text-center space-y-5">
                  <div className="w-12 h-12 mx-auto rounded-full bg-sand flex items-center justify-center text-charcoal">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl">
                    Inquiry Preview Recorded
                  </h3>
                  <p className="text-sm text-charcoal/75 max-w-md mx-auto leading-relaxed">
                    This website runs as a frontend-only preview and does not transmit form
                    submissions to a server. To reach Gerardo directly, call{" "}
                    <a href={PHONE_HREF} className="underline text-charcoal">
                      {PHONE_DISPLAY}
                    </a>{" "}
                    or message{" "}
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-charcoal"
                    >
                      @alys.decor
                    </a>{" "}
                    on Instagram.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm(INITIAL_FORM);
                    }}
                    className="text-xs uppercase tracking-[0.22em] border border-charcoal px-6 py-3 hover:bg-charcoal hover:text-ivory transition-colors"
                  >
                    Reset Form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="w-full bg-ivory/60 border border-champagne px-4 py-3 text-sm focus:outline-none focus:border-charcoal"
                        placeholder="Your name"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full bg-ivory/60 border border-champagne px-4 py-3 text-sm focus:outline-none focus:border-charcoal"
                        placeholder="(832) 000-0000"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-700 mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-ivory/60 border border-champagne px-4 py-3 text-sm focus:outline-none focus:border-charcoal"
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] mb-2">
                        Event Type
                      </label>
                      <select
                        value={form.eventType}
                        onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                        className="w-full bg-ivory/60 border border-champagne px-4 py-3 text-sm focus:outline-none focus:border-charcoal"
                      >
                        <option>Luxury Wedding</option>
                        <option>Custom Quinceañera</option>
                        <option>Luxury Event Styling</option>
                        <option>Modern &amp; Colorful Event</option>
                        <option>Custom Event Installation</option>
                        <option>Reception &amp; Venue Decoration</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] mb-2">
                        <Calendar className="w-3.5 h-3.5 text-gold" />
                        Event Date *
                      </label>
                      <input
                        type="date"
                        value={form.eventDate}
                        onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                        className="w-full bg-ivory/60 border border-champagne px-4 py-3 text-sm focus:outline-none focus:border-charcoal"
                      />
                      {errors.eventDate && (
                        <p className="text-xs text-red-700 mt-1">{errors.eventDate}</p>
                      )}
                    </div>

                    <div>
                      <label className="flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] mb-2">
                        <Users className="w-3.5 h-3.5 text-gold" />
                        Estimated Guest Count
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className="w-full bg-ivory/60 border border-champagne px-4 py-3 text-sm focus:outline-none focus:border-charcoal"
                        placeholder="e.g. 180"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.2em] mb-2">
                      Tell Us About Your Vision *
                    </label>
                    <textarea
                      rows={4}
                      value={form.vision}
                      onChange={(e) => setForm({ ...form, vision: e.target.value })}
                      className="w-full bg-ivory/60 border border-champagne px-4 py-3 text-sm focus:outline-none focus:border-charcoal"
                      placeholder="Color palette, venue vibe, floral installations, or special moments..."
                    />
                    {errors.vision && (
                      <p className="text-xs text-red-700 mt-1">{errors.vision}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-obsidian text-ivory px-9 py-4 text-xs uppercase tracking-[0.24em] hover:bg-charcoal transition-colors"
                  >
                    START YOUR EVENT INQUIRY
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* 13. Footer */}
      <footer className="bg-charcoal text-ivory/85 pt-20 pb-10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <div>
              <span className="font-serif text-3xl tracking-[0.2em] text-white block">
                ALYS DESIGN &amp; DECOR
              </span>
              <p className="font-serif italic text-champagne text-lg mt-2">
                &ldquo;Creating modern, colorful, and unforgettable experiences.&rdquo;
              </p>
            </div>
            <p className="text-sm text-ivory/70">Houston, Texas</p>
            <a href={PHONE_HREF} className="block text-sm text-white hover:text-champagne">
              {PHONE_DISPLAY}
            </a>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs uppercase tracking-[0.24em] text-champagne">Navigation</p>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#home" className="hover:text-champagne">Home</a></li>
              <li><a href="#services" className="hover:text-champagne">Services</a></li>
              <li><a href="#portfolio" className="hover:text-champagne">Portfolio</a></li>
              <li><a href="#about" className="hover:text-champagne">About</a></li>
              <li><a href="#contact" className="hover:text-champagne">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-[0.24em] text-champagne">Social</p>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-champagne"
              >
                <InstagramIcon className="w-4 h-4" />
                Instagram
              </a>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-champagne"
              >
                <TikTokIcon className="w-4 h-4" />
                TikTok
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-ivory/60">
          <p>© 2026 Alys Design &amp; Decor. All Rights Reserved.</p>
          <p className="text-champagne">DESIGNED TO MAKE EVERY MOMENT MATTER.</p>
        </div>
      </footer>

      {/* Portfolio Lightbox Modal */}
      <AnimatePresence>
        {activePortfolio && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePortfolio(null)}
            className="fixed inset-0 z-[70] bg-obsidian/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-ivory text-charcoal max-w-4xl w-full overflow-hidden grid md:grid-cols-12 shadow-2xl"
            >
              <div className="md:col-span-7 bg-obsidian aspect-[4/3] md:aspect-auto">
                <img
                  src={activePortfolio.image}
                  alt={activePortfolio.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-5 p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-gold">
                      {activePortfolio.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActivePortfolio(null)}
                      aria-label="Close project preview"
                      className="p-1 text-charcoal/70 hover:text-charcoal"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <h3 className="font-serif text-3xl leading-tight">
                    {activePortfolio.title}
                  </h3>
                  <p className="text-sm text-charcoal/80 leading-relaxed">
                    {activePortfolio.summary}
                  </p>
                </div>

                <a
                  href="#contact"
                  onClick={() => setActivePortfolio(null)}
                  className="inline-flex items-center justify-center gap-2 bg-obsidian text-ivory px-6 py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-charcoal transition-colors"
                >
                  Inquire About Similar Styling
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}