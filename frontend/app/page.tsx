"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Wrench, 
  ShieldCheck, 
  Phone, 
  MapPin, 
  Star, 
  MessageCircle, 
  Truck, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  ArrowUpRight,
  AlertTriangle,
  ChevronDown,
  ChevronRight,
  Layers,
  Settings,
  Flame,
  Award,
  CircleDot,
  FileText,
  Mail,
  Send,
  Loader2,
  Calendar,
  Building2,
  Cpu,
  Search,
  ExternalLink,
  Zap,
  Package,
  RotateCw
} from "lucide-react";

interface ReviewItem {
  id?: string;
  author_name: string;
  company_name?: string | null;
  rating: number;
  comment: string;
  service_type: string;
  location?: string | null;
  created_at?: string;
}

const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author_name: "Carlos Mendez",
    company_name: "Queens Logistics Depot",
    rating: 5,
    comment: "Excelente servicio de emergencia. Se nos reventó una manguera hidráulica en un forklift Toyota en plena faena y Willy llegó en menos de 40 minutos a prensar la manguera nueva. Cero tiempo muerto y 100% recomendado en Queens.",
    service_type: "Emergency Hydraulic Hose & Forklift Repair",
    location: "Ozone Park / Queens, NY"
  },
  {
    id: "rev-2",
    author_name: "Robert Kowalski",
    company_name: "Kowalski Steel & Construction",
    rating: 5,
    comment: "Best forklift field service team in New York. They handle routine PM checks and heavy mechanical repairs for our 4 Bobcat skid steers and Caterpillar machines. Honest pricing and fast turnaround.",
    service_type: "Preventive Maintenance & Safety Service",
    location: "Long Island City, NY"
  },
  {
    id: "rev-3",
    author_name: "David Rodriguez",
    company_name: "DR Warehouse Solutions",
    rating: 5,
    comment: "Compramos un montacargas Toyota certificado con Willy Fast Solutions y el equipo vino impecable, con garantía y listo para trabajar. Gran honestidad y profesionalismo.",
    service_type: "Machinery Sales & Certification",
    location: "Brooklyn / Queens, NY"
  },
  {
    id: "rev-4",
    author_name: "Michael Chang",
    company_name: "Metro Freight Cargo",
    rating: 5,
    comment: "Top notch mobile hydraulic repair. Fabricated high-pressure spiral hoses directly on-site at our depot in Queens. Fast turnaround, quality crimping and fair pricing.",
    service_type: "Hydraulic Hoses & Fittings",
    location: "Jamaica, Queens, NY"
  },
  {
    id: "rev-5",
    author_name: "Luis Morales",
    company_name: "Morales Demolition & Excavation",
    rating: 5,
    comment: "Muy buen mecánico de montacargas y maquinaria pesada en Nueva York. Nos resolvió una fuga hidráulica y calibró el mástil en tiempo récord directamente en nuestra bodega.",
    service_type: "Forklift Repair & Diagnostics",
    location: "Queens, NY"
  },
  {
    id: "rev-6",
    author_name: "Antonio Silveira",
    company_name: "Silveira Transport LLC",
    rating: 5,
    comment: "5 stars all the way. Reliable, prompt, and knowledgeable mechanics. Their mobile tire pressing service saved us days of waiting for dealer service.",
    service_type: "Forklift Tires & Mobile Pressing",
    location: "Ozone Park, NY"
  }
];

export default function CorporateHomePage() {
  const [lang, setLang] = useState<"en" | "es">("en");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Quote Form State
  const [quoteCompany, setQuoteCompany] = useState("");
  const [quoteName, setQuoteName] = useState("");
  const [quotePhone, setQuotePhone] = useState("");
  const [quoteEmail, setQuoteEmail] = useState("");
  const [quoteServiceType, setQuoteServiceType] = useState("Forklift Repair");
  const [quoteUrgency, setQuoteUrgency] = useState("Immediate Dispatch (Emergency)");
  const [quoteMessage, setQuoteMessage] = useState("");
  const [isSubmittingQuote, setIsSubmittingQuote] = useState(false);
  const [quoteSuccess, setQuoteSuccess] = useState(false);
  const [quoteError, setQuoteError] = useState<string | null>(null);

  // Reviews State
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [newAuthor, setNewAuthor] = useState("");
  const [newCompany, setNewCompany] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [newService, setNewService] = useState("Forklift Repair");
  const [newLocation, setNewLocation] = useState("Queens, NY");
  const [newComment, setNewComment] = useState("");
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [reviewSuccessMessage, setReviewSuccessMessage] = useState<string | null>(null);

  // Load reviews from API
  useEffect(() => {
    const isOffline = typeof window !== "undefined" && window.location.protocol === "file:";
    const API_BASE_URL = typeof window !== "undefined" && (window.location.port === "3000" || window.location.port === "5000" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ? `${window.location.protocol}//${window.location.hostname}:8000`
      : "";

    if (!isOffline) {
      fetch(`${API_BASE_URL}/api/reviews/`)
        .then(res => res.ok ? res.json() : null)
        .then(data => {
          if (data && Array.isArray(data.reviews) && data.reviews.length > 0) {
            setReviews(data.reviews);
          }
        })
        .catch(err => {
          console.warn("Could not fetch public reviews, using defaults:", err);
        });
    }
  }, []);

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingQuote(true);
    setQuoteError(null);

    const payload = {
      full_name: quoteName,
      email: quoteEmail,
      company_name: quoteCompany,
      message: `[SERVICE: ${quoteServiceType}] [URGENCY: ${quoteUrgency}] [PHONE: ${quotePhone}] - ${quoteMessage}`
    };

    const isOffline = typeof window !== "undefined" && window.location.protocol === "file:";
    const API_BASE_URL = typeof window !== "undefined" && (window.location.port === "3000" || window.location.port === "5000" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ? `${window.location.protocol}//${window.location.hostname}:8000`
      : "";

    if (isOffline) {
      setTimeout(() => {
        setIsSubmittingQuote(false);
        setQuoteSuccess(true);
        setTimeout(() => setQuoteSuccess(false), 6000);
      }, 1000);
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/quotes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        setIsSubmittingQuote(false);
        setQuoteSuccess(true);
        setQuoteCompany("");
        setQuoteName("");
        setQuotePhone("");
        setQuoteEmail("");
        setQuoteMessage("");
        setTimeout(() => setQuoteSuccess(false), 6000);
      } else {
        const err = await res.json();
        setIsSubmittingQuote(false);
        setQuoteError(err.detail || "Error submitting request. Please call (718) 404-2038 directly.");
      }
    } catch (err) {
      console.error(err);
      setIsSubmittingQuote(false);
      setQuoteError("Network connection error. Please call +1 (718) 404-2038 directly.");
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingReview(true);

    const payload = {
      author_name: newAuthor.trim(),
      company_name: newCompany.trim() || undefined,
      rating: newRating,
      comment: newComment.trim(),
      service_type: newService,
      location: newLocation
    };

    const isOffline = typeof window !== "undefined" && window.location.protocol === "file:";
    const API_BASE_URL = typeof window !== "undefined" && (window.location.port === "3000" || window.location.port === "5000" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ? `${window.location.protocol}//${window.location.hostname}:8000`
      : "";

    if (!isOffline) {
      try {
        const res = await fetch(`${API_BASE_URL}/api/reviews/`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const created = await res.json();
          setReviews([created, ...reviews]);
          setReviewSuccessMessage(lang === "es" ? "¡Gracias! Tu reseña ha sido registrada exitosamente." : "Thank you! Your verified review has been submitted.");
          setTimeout(() => {
            setReviewModalOpen(false);
            setReviewSuccessMessage(null);
            setNewAuthor("");
            setNewCompany("");
            setNewComment("");
          }, 2000);
        }
      } catch (err) {
        console.error(err);
      }
    } else {
      setReviews([{ ...payload, id: `rev-${Date.now()}` }, ...reviews]);
      setReviewSuccessMessage("Thank you! Review saved locally.");
      setTimeout(() => {
        setReviewModalOpen(false);
        setReviewSuccessMessage(null);
      }, 2000);
    }
    setIsSubmittingReview(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* 1. TOP EMERGENCY RAPID DISPATCH BANNER (Deep Navy + Safety Amber) */}
      <div className="bg-[#0B2545] text-white border-b border-blue-900/60 text-xs py-2 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <span className="flex h-2.5 w-2.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="font-semibold text-amber-300">
              {lang === "es" ? "DESPACHO MÓVIL 24/7 EN NUEVA YORK:" : "24/7 RAPID MOBILE FIELD SERVICE:"}
            </span>
            <span className="text-slate-200">
              {lang === "es" 
                ? "Taller móvil con prensa de mangueras hidráulicas y mecánicos en sitio en <45 min." 
                : "On-site forklift mechanics & mobile hydraulic hose press in <45 min."}
            </span>
          </div>
          
          <div className="flex items-center gap-4 text-slate-200">
            <span className="hidden md:inline text-slate-400">📍 97-20 102nd St, Ozone Park, Queens NY</span>
            <a 
              href="tel:+17184042038" 
              className="font-bold text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1.5 bg-white/10 px-2.5 py-0.5 rounded border border-white/15"
            >
              <Phone className="h-3 w-3" /> +1 (718) 404-2038
            </a>
          </div>
        </div>
      </div>

      {/* 2. CORPORATE HEADER / NAVBAR (Clean White & Slate) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          {/* Logo & Corporate Name */}
          <Link href="/" className="flex items-center gap-3 group">
            <img 
              src="/logo/logo.webp" 
              alt="Willy Fast Solutions Corp Logo" 
              width={48}
              height={48}
              className="h-12 w-auto object-contain transition-transform group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight text-[#0B2545] leading-none">
                WILLY FAST SOLUTIONS
              </span>
              <span className="text-[10px] font-bold text-amber-600 tracking-wider uppercase mt-1">
                Corp • Commercial Lift Trucks & Heavy Equipment
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (Clean & Direct) */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700">
            <a href="#services" className="hover:text-[#0B2545] transition-colors">
              {lang === "es" ? "Servicios" : "Services"}
            </a>
            <a href="#reviews" className="hover:text-[#0B2545] transition-colors flex items-center gap-1">
              <span>{lang === "es" ? "Reseñas" : "Reviews"}</span>
              <span className="text-amber-500 font-bold text-xs">★ 5.0</span>
            </a>
            <a href="#contact" className="hover:text-[#0B2545] transition-colors">
              {lang === "es" ? "Contacto" : "Contact"}
            </a>
          </nav>

          {/* Right Header CTAs: Language Switcher & Direct Quote Action */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Language Switcher */}
            <button
              onClick={() => setLang(lang === "en" ? "es" : "en")}
              className="inline-flex items-center px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-100 text-xs font-bold text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              {lang === "en" ? "🇺🇸 EN" : "🇪🇸 ES"}
            </button>

            {/* Quick Action: Request Quote */}
            <a 
              href="#contact"
              className="inline-flex items-center justify-center h-10 px-4 rounded-lg bg-[#0B2545] text-white font-bold text-xs hover:bg-[#133b68] transition-all shadow-sm gap-1.5"
            >
              <FileText className="h-3.5 w-3.5 text-amber-400" />
              <span>{lang === "es" ? "Solicitar Cotización" : "Request Quote"}</span>
            </a>
          </div>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
            aria-label="Toggle mobile menu"
          >
            <Layers className="h-5 w-5" />
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-3 text-sm font-semibold shadow-lg">
            <a 
              href="#services" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-700 hover:text-[#0B2545]"
            >
              {lang === "es" ? "Servicios Comerciales" : "Commercial Services"}
            </a>
            <a 
              href="#reviews" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-700 hover:text-[#0B2545]"
            >
              {lang === "es" ? "Reseñas Verificadas (★ 5.0)" : "Verified Reviews (★ 5.0)"}
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-700 hover:text-[#0B2545]"
            >
              {lang === "es" ? "Solicitar Cotización" : "Request Quote"}
            </a>
            
            <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={() => setLang(lang === "en" ? "es" : "en")}
                className="px-3 py-1.5 rounded border border-slate-300 bg-slate-100 font-bold text-xs text-slate-700"
              >
                {lang === "en" ? "Cambiar a Español" : "Switch to English"}
              </button>
              <a 
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-bold text-[#0B2545] underline"
              >
                {lang === "es" ? "Contacto Directo" : "Contact Us"}
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 3. HERO SECTION (Classic Corporate Heavy Equipment B2B) */}
      <section className="relative bg-gradient-to-b from-white via-slate-50 to-blue-50/30 border-b border-slate-200 py-12 md:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hero Column: Value Proposition & Direct Dispatch */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0B2545] text-xs font-bold">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>
                  {lang === "es" 
                    ? "Taller Industrial Especializado • Ozone Park, Queens NY" 
                    : "Commercial Forklift & Industrial Hydraulic Specialists • Metro NYC"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B2545] tracking-tight leading-[1.15]">
                {lang === "es" ? (
                  <>
                    Servicio Mecánico de Montacargas, Mangueras Hidráulicas y Maquinaria Pesada en Nueva York
                  </>
                ) : (
                  <>
                    Commercial Forklift Repair, Mobile Hydraulic Hoses & Heavy Machinery in New York
                  </>
                )}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
                {lang === "es" ? (
                  <>
                    Servicio móvil en sitio las 24 horas. Prensado de mangueras hidráulicas de alta presión hasta 6,000 PSI, reparación y venta de pallet jacks manuales y eléctricos, prensa móvil para llantas sólidas y mantenimiento de retroexcavadoras. Llegamos a su bodega u obra en menos de 45 minutos.
                  </>
                ) : (
                  <>
                    Rapid-response on-site field service 24/7. Mobile hydraulic hose replacement crimped up to 6,000 PSI, manual & electric pallet jack repair and sales, on-site solid tire pressing, and heavy excavator maintenance. Dispatched directly from Ozone Park, Queens across all 5 boroughs.
                  </>
                )}
              </p>

              {/* Direct Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a 
                  href="tel:+17184042038"
                  className="inline-flex items-center justify-center h-12 px-6 rounded-lg bg-amber-500 text-slate-950 font-black text-sm hover:bg-amber-400 transition-all shadow-md hover:shadow-lg gap-2"
                >
                  <Phone className="h-4 w-4" />
                  <span>{lang === "es" ? "Llamar Despacho 24/7: (718) 404-2038" : "24/7 Rapid Dispatch: (718) 404-2038"}</span>
                </a>

                <a 
                  href="#contact"
                  className="inline-flex items-center justify-center h-12 px-6 rounded-lg bg-[#0B2545] text-white font-bold text-sm hover:bg-[#133b68] transition-all shadow-sm gap-2"
                >
                  <Wrench className="h-4 w-4 text-amber-400" />
                  <span>{lang === "es" ? "Solicitar Cotización de Servicio" : "Request Rapid Service Quote"}</span>
                </a>

                <a 
                  href="https://wa.me/17184042038?text=Hello%20Willy%20Fast%20Solutions,%20I%20need%20forklift/hydraulic%20service"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center h-12 px-4 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-800 font-bold text-sm hover:bg-emerald-100 transition-all gap-2"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* Trust Metrics Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-200">
                <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
                  <div className="text-2xl font-black text-[#0B2545]">&lt; 45 Min</div>
                  <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {lang === "es" ? "Llegada a Queens" : "Queens Arrival"}
                  </div>
                </div>

                <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
                  <div className="text-2xl font-black text-[#0B2545]">6,000 PSI</div>
                  <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {lang === "es" ? "Prensado Móvil" : "Mobile Hose Press"}
                  </div>
                </div>

                <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
                  <div className="text-2xl font-black text-[#0B2545]">
                    {lang === "es" ? "15+ Años" : "15+ Years"}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {lang === "es" ? "Experiencia Mecánica" : "Heavy Mechanical Exp"}
                  </div>
                </div>

                <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
                  <div className="text-2xl font-black text-amber-600 flex items-center gap-1">
                    <span>5.0</span>
                    <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {lang === "es" ? "21 Reseñas Google" : "21 Google Reviews"}
                  </div>
                </div>
              </div>

            </div>

            {/* Right Hero Column: Corporate Equipment Showcase Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
                <div className="bg-[#0B2545] text-white p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Truck className="h-5 w-5 text-amber-400" />
                    <span className="font-bold text-sm tracking-wide">
                      {lang === "es" ? "Unidad Móvil de Despacho Rápido" : "Mobile Heavy Service Dispatch"}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold bg-amber-500 text-slate-950 px-2 py-0.5 rounded uppercase">
                    Ready 24/7
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <div className="relative rounded-xl overflow-hidden bg-slate-100 border border-slate-200 aspect-video flex items-center justify-center">
                    <img 
                      src="/images/forklift.webp" 
                      alt="Commercial Forklift Repair Toyota Ozone Park Queens NY" 
                      className="w-full h-full object-contain p-2"
                    />
                    <div className="absolute bottom-2 left-2 bg-slate-900/80 backdrop-blur-sm text-white text-[11px] font-bold px-2.5 py-1 rounded border border-white/20">
                      Toyota 8FGU25 • On-Site Hydraulic Service
                    </div>
                  </div>

                  <div className="space-y-2.5 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                      <span><strong>{lang === "es" ? "Camión Taller:" : "Mobile Workshop:"}</strong> {lang === "es" ? "Prensa hidráulica y stock de conexiones en sitio." : "Hydraulic crimper & high-pressure fitting inventory on board."}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>
                        <strong>{lang === "es" ? "Marcas Forklift:" : "Forklift Brands:"}</strong> Doosan, Yale, Hyster, Linde, Shantui, Hangcha, Heli, LiuGong, Mitsubishi, Toyota & Nissan.{" "}
                        <strong>{lang === "es" ? "Excavadoras:" : "Excavators:"}</strong> LiuGong, Caterpillar, Komatsu & SANY.
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                      <span><strong>{lang === "es" ? "Ubicación taller:" : "Physical Facility:"}</strong> 97-20 102nd St, Ozone Park, Queens NY 11416.</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">
                      {lang === "es" ? "¿Emergencia mecánica hoy?" : "Machinery down right now?"}
                    </span>
                    <a 
                      href="tel:+17184042038"
                      className="font-black text-[#0B2545] hover:text-blue-700 transition-colors flex items-center gap-1"
                    >
                      Call Direct →
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. COMMERCIAL SERVICES CATALOG (6 Core Commercial Capabilities) */}
      <section id="services" className="py-16 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              <Award className="h-3.5 w-3.5" />
              <span>{lang === "es" ? "Especialistas Mecánicos e Industriales en NY" : "Core Commercial Capabilities"}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0B2545] tracking-tight">
              {lang === "es" 
                ? "Servicios Industriales & Soluciones de Flota WFS" 
                : "Commercial Forklift Services & Fleet Solutions"}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {lang === "es"
                ? "Desde reparaciones mecánicas de emergencia en menos de 45 minutos hasta prensado móvil de mangueras, venta de equipos certificados y nuestra plataforma digital de telemetría."
                : "From emergency on-site field repairs in under 45 minutes to mobile hose crimping, certified equipment sales, and our dedicated digital fleet platform."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* CARD 1: Field Service 24/7 */}
            <div id="field-service" className="bg-slate-50 rounded-2xl border border-slate-200 hover:border-blue-400 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all group">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-[#0B2545] text-amber-400 flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-transform shadow-sm">
                  <Wrench className="h-6 w-6" />
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
                  {lang === "es" ? "Mecánica Móvil 24/7" : "24/7 Field Service"}
                </div>
                <h3 className="text-xl font-bold text-[#0B2545] leading-tight">
                  {lang === "es" ? "Reparación Mecánica en Sitio" : "Emergency On-Site Field Repairs"}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {lang === "es"
                    ? "Diagnóstico y reparación completa de mástiles, cilindros, frenos, transmisiones, motores a gas/diésel y sistemas eléctricos para Doosan, Yale, Hyster, Linde, Shantui, Hangcha, Heli, LiuGong, Mitsubishi, Toyota y Nissan."
                    : "Full mast overhaul, hydraulic cylinder repacking, brakes, starters, engines, and electrical diagnostics on Doosan, Yale, Hyster, Linde, Shantui, Hangcha, Heli, LiuGong, Mitsubishi, Toyota, and Nissan lift trucks."}
                </p>
                <ul className="text-xs text-slate-600 space-y-1.5 pt-2 border-t border-slate-200">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{lang === "es" ? "Despacho a bodega < 45 min" : "< 45 min warehouse arrival"}</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{lang === "es" ? "Calibración de válvulas y mástil" : "Mast & valve recalibration"}</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{lang === "es" ? "Mecánicos certificados en NYC" : "Fully certified NY mechanics"}</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6">
                <a 
                  href="tel:+17184042038"
                  className="w-full inline-flex items-center justify-center py-2.5 rounded-lg bg-[#0B2545] text-white font-bold text-xs hover:bg-[#133b68] transition-colors gap-1.5"
                >
                  <Phone className="h-3.5 w-3.5 text-amber-400" />
                  <span>{lang === "es" ? "Solicitar Mecánico" : "Dispatch Mechanic"}</span>
                </a>
              </div>
            </div>

            {/* CARD 2: Hydraulic Hoses 6,000 PSI */}
            <div id="hydraulic-hoses" className="bg-slate-50 rounded-2xl border border-slate-200 hover:border-amber-400 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all group">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-transform shadow-sm">
                  <Flame className="h-6 w-6" />
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
                  {lang === "es" ? "Prensado en Sitio" : "Mobile Crimping"}
                </div>
                <h3 className="text-xl font-bold text-[#0B2545] leading-tight">
                  {lang === "es" ? "Mangueras Hidráulicas 6,000 PSI" : "High-Pressure Hydraulic Hoses"}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {lang === "es"
                    ? "Fabricación y prensado móvil directo en su bodega u obra. Mangueras de 2, 4 y 6 espirales hasta 6,000 PSI con acoples JIC, ORFS, DIN, BSP para montacargas, retroexcavadoras (backhoes), excavadoras y skid steers."
                    : "Custom on-site hydraulic hose fabrication. 2-wire, 4-spiral & 6-spiral hoses up to 6,000 PSI with JIC, ORFS, DIN, BSP fittings for forklifts, backhoes (retroexcavadoras), excavators & skid steers."}
                </p>
                <ul className="text-xs text-slate-600 space-y-1.5 pt-2 border-t border-slate-200">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{lang === "es" ? "Prensa móvil en camión taller" : "On-board van hydraulic press"}</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{lang === "es" ? "Solución a fugas en tiempo récord" : "Instant fluid leak elimination"}</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{lang === "es" ? "Para montacargas y retroexcavadoras" : "For forklifts & excavators"}</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6 space-y-2">
                <a 
                  href="tel:+17184042038"
                  className="w-full inline-flex items-center justify-center py-2.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition-colors gap-1.5 shadow-xs"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{lang === "es" ? "Prensado Urgente" : "Call Hose Press"}</span>
                </a>
                <Link
                  href="/hydraulic-hoses/"
                  className="w-full inline-flex items-center justify-center py-2 rounded-lg border border-slate-300 bg-white text-[#0B2545] font-bold text-xs hover:bg-slate-100 transition-colors gap-1.5"
                >
                  <span>{lang === "es" ? "Ver Especificaciones 6,000 PSI" : "View 6,000 PSI Hose Specs"}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-amber-600" />
                </Link>
              </div>
            </div>

            {/* CARD 3: Pallet Jacks (Sales & Repairs) */}
            <div id="pallet-jacks" className="bg-slate-50 rounded-2xl border border-slate-200 hover:border-blue-400 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all group">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-[#0B2545] text-amber-400 flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-transform shadow-sm">
                  <Package className="h-6 w-6" />
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
                  {lang === "es" ? "Venta & Reparación" : "Sales & Service"}
                </div>
                <h3 className="text-xl font-bold text-[#0B2545] leading-tight">
                  {lang === "es" ? "Pallet Jacks Manuales & Eléctricos" : "Pallet Jack Sales & Pump Rebuilds"}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {lang === "es"
                    ? "Venta y reparación de transpaletas manuales de 5,500 lbs y eléctricas tipo walkie. Reconstrucción de bombas hidráulicas, cambio de ruedas de poliuretano y garantía."
                    : "Manual hand pallet jacks (5,500 lbs) and electric walkies. Hydraulic pump overhauls, polyurethane floor-protective wheel replacements, and warranty units."}
                </p>
                <ul className="text-xs text-slate-600 space-y-1.5 pt-2 border-t border-slate-200">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{lang === "es" ? "Equipos nuevos y reacondicionados" : "New & certified rebuilt units"}</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{lang === "es" ? "Ruedas de uretano y nylon" : "Polyurethane & nylon rollers"}</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{lang === "es" ? "Empaques y retenedores de bomba" : "Pump seal kit repacking"}</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6">
                <a 
                  href="#contact"
                  className="w-full inline-flex items-center justify-center py-2.5 rounded-lg bg-[#0B2545] text-white font-bold text-xs hover:bg-[#133b68] transition-colors gap-1.5"
                >
                  <Package className="h-3.5 w-3.5 text-amber-400" />
                  <span>{lang === "es" ? "Cotizar Pallet Jack" : "Quote Pallet Jack"}</span>
                </a>
              </div>
            </div>

            {/* CARD 4: Forklift Tires & Mobile Pressing */}
            <div id="tires-pressing" className="bg-slate-50 rounded-2xl border border-slate-200 hover:border-blue-400 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all group">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-[#0B2545] text-amber-400 flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-transform shadow-sm">
                  <RotateCw className="h-6 w-6" />
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
                  {lang === "es" ? "Prensa Móvil Montacargas • No Carros" : "Mobile Forklift Tire Press • No Cars"}
                </div>
                <h3 className="text-xl font-bold text-[#0B2545] leading-tight">
                  {lang === "es" ? "Llantas Sólidas de Montacargas" : "Forklift Solid Tires & Mobile Press"}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {lang === "es"
                    ? "Llantas sólidas cushion y neumáticas industriales prensadas en su almacén con camión prensa móvil. Exclusivo para montacargas (no llantas de carros particulares)."
                    : "Smooth cushion, traction, and solid pneumatic forklift tires pressed on-site with our mobile hydraulic press truck. Commercial forklifts & industrial equipment only (no passenger car tires)."}
                </p>
                <ul className="text-xs text-slate-600 space-y-1.5 pt-2 border-t border-slate-200">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{lang === "es" ? "Prensado in-situ en su muelle" : "On-site press-on at your dock"}</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{lang === "es" ? "Compuestos non-marking para bodega" : "Non-marking warehouse compounds"}</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{lang === "es" ? "Solo montacargas (no automóviles)" : "Industrial forklifts only (no cars)"}</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6">
                <a 
                  href="tel:+17184042038"
                  className="w-full inline-flex items-center justify-center py-2.5 rounded-lg bg-[#0B2545] text-white font-bold text-xs hover:bg-[#133b68] transition-colors gap-1.5"
                >
                  <Phone className="h-3.5 w-3.5 text-amber-400" />
                  <span>{lang === "es" ? "Prensar Llantas Montacargas" : "Schedule Forklift Tire Press"}</span>
                </a>
              </div>
            </div>

            {/* CARD 5: Certified Forklift Sales */}
            <div id="certified-sales" className="bg-slate-50 rounded-2xl border border-slate-200 hover:border-blue-400 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all group">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-[#0B2545] text-amber-400 flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-transform shadow-sm">
                  <Award className="h-6 w-6" />
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
                  {lang === "es" ? "Equipos Certificados" : "Certified Machinery"}
                </div>
                <h3 className="text-xl font-bold text-[#0B2545] leading-tight">
                  {lang === "es" ? "Venta de Montacargas Certificados" : "Certified Forklifts & Equipment"}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {lang === "es"
                    ? "Montacargas usados certificados Toyota, Doosan, Yale, Hyster, Linde, Mitsubishi, Nissan, Hangcha, Heli, LiuGong y Shantui con garantía e inspección multipunto."
                    : "Pre-owned Toyota, Doosan, Yale, Hyster, Linde, Mitsubishi, Nissan, Hangcha, Heli, LiuGong, and Shantui lift trucks with warranty and full multi-point inspection."}
                </p>
                <ul className="text-xs text-slate-600 space-y-1.5 pt-2 border-t border-slate-200">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{lang === "es" ? "Equipos listos para entrega inmediata" : "Ready for immediate delivery"}</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{lang === "es" ? "Opciones a gas LP, eléctricos y diésel" : "LP gas, electric & diesel models"}</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{lang === "es" ? "Garantía de tren motriz WFS" : "WFS powertrain warranty included"}</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6">
                <a 
                  href="#equipment-sales"
                  className="w-full inline-flex items-center justify-center py-2.5 rounded-lg bg-[#0B2545] text-white font-bold text-xs hover:bg-[#133b68] transition-colors gap-1.5"
                >
                  <Award className="h-3.5 w-3.5 text-amber-400" />
                  <span>{lang === "es" ? "Ver Inventario de Equipos" : "View Forklift Inventory"}</span>
                </a>
              </div>
            </div>

            {/* CARD 6: WFS Fleet Software & Telemetry Platform */}
            <div id="fleet-software-card" className="bg-gradient-to-b from-blue-50/70 to-slate-50 rounded-2xl border-2 border-blue-200 hover:border-blue-400 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all group">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-[#0B2545] text-blue-300 flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-transform shadow-sm">
                  <Cpu className="h-6 w-6" />
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-blue-700 flex items-center gap-1.5">
                  <span className="flex h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse" />
                  <span>{lang === "es" ? "División Software Digital" : "Dedicated Digital Platform"}</span>
                </div>
                <h3 className="text-xl font-bold text-[#0B2545] leading-tight">
                  {lang === "es" ? "Software de Flotas WFS" : "WFS Fleet Telemetry & Software"}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {lang === "es"
                    ? "Plataforma SaaS en la nube para empresas: control autónomo de horómetros, alertas predictivas de mantenimiento, cálculo de ROI y checklists digitales diarios OSHA."
                    : "Dedicated cloud SaaS suite for fleet managers: autonomous horometer tracking, predictive maintenance alerts, and digital OSHA daily pre-shift inspections."}
                </p>
                <ul className="text-xs text-slate-600 space-y-1.5 pt-2 border-t border-blue-200/60">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 flex-shrink-0" />
                    <span>{lang === "es" ? "Horómetros y telemetría de uso" : "Autonomous horometers & telemetry"}</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 flex-shrink-0" />
                    <span>{lang === "es" ? "Alertas preventivas programadas" : "Scheduled maintenance alerts"}</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 flex-shrink-0" />
                    <span>{lang === "es" ? "Checklists digitales OSHA por QR" : "Digital OSHA pre-shift QR checklists"}</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6">
                <a 
                  href="software/"
                  onClick={(e) => {
                    if (typeof window !== "undefined" && window.location.protocol === "file:") {
                      e.preventDefault();
                      window.location.href = "software/index.html";
                    }
                  }}
                  className="w-full inline-flex items-center justify-center py-2.5 rounded-lg bg-[#0B2545] text-white font-bold text-xs hover:bg-[#133b68] transition-colors gap-2 shadow-sm"
                >
                  <Cpu className="h-3.5 w-3.5 text-amber-400" />
                  <span>{lang === "es" ? "Acceder a División Software →" : "Launch Fleet Platform →"}</span>
                </a>
              </div>
            </div>

          </div>

          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div className="text-xs font-black uppercase tracking-wider text-[#0B2545]">
                {lang === "es" ? "Marcas Oficiales que Reparamos & Mantenemos en NY" : "Certified Forklift & Excavator Brands We Service in NYC"}
              </div>
              <Link href="/services/#heavy-equipment" className="text-xs font-bold text-amber-700 hover:underline">
                {lang === "es" ? "Ver detalle por marca →" : "View brand service specs →"}
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-2">
                <div className="font-bold text-slate-700 uppercase tracking-wider text-[11px]">
                  {lang === "es" ? "Montacargas (Forklifts)" : "Forklift OEMs Serviced"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["Doosan", "Yale", "Hyster", "Linde", "Shantui", "Hangcha", "Heli", "LiuGong", "Mitsubishi", "Toyota", "Nissan"].map((brand) => (
                    <span key={brand} className="px-2.5 py-1 rounded-md bg-white border border-slate-200 font-bold text-[#0B2545] text-[11px]">
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <div className="font-bold text-slate-700 uppercase tracking-wider text-[11px]">
                  {lang === "es" ? "Excavadoras & Maquinaria Pesada" : "Excavator OEMs Serviced"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["LiuGong", "Caterpillar (CAT)", "Komatsu", "SANY"].map((brand) => (
                    <span key={brand} className="px-2.5 py-1 rounded-md bg-white border border-amber-200 font-bold text-[#0B2545] text-[11px]">
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-2">
            <Link
              href="/services/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-[#0B2545] hover:border-[#0B2545] hover:bg-slate-50 font-bold text-xs transition-colors shadow-xs"
            >
              <span>
                {lang === "es"
                  ? "Ver Todos los Servicios de Montacargas, Mangueras y Retroexcavadoras"
                  : "Explore Full Commercial Forklift, Hydraulic & Backhoe Services"}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-amber-600" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. CERTIFIED EQUIPMENT SALES SHOWCASE */}
      <section id="equipment-sales" className="py-16 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <div className="text-xs font-bold text-amber-600 uppercase tracking-wider">
                {lang === "es" ? "Inventario Listo Para Trabajar" : "Inspected & Certified Inventory"}
              </div>
              <h2 className="text-3xl font-black text-[#0B2545] tracking-tight mt-1">
                {lang === "es" ? "Venta de Montacargas Certificados" : "Certified Pre-Owned Forklifts for Sale"}
              </h2>
            </div>
            <Link 
              href="/equipment-sales/" 
              className="text-xs font-bold text-[#0B2545] hover:text-blue-700 flex items-center gap-1"
            >
              <span>{lang === "es" ? "Ver Catálogo Completo de Equipos" : "View Full Certified Inventory"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Equipment Card 1 */}
            <div className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow">
              <div className="bg-white p-6 border-b border-slate-200 flex items-center justify-center h-48">
                <img 
                  src="/images/forklift.webp" 
                  alt="Toyota 8FGU25 Forklift For Sale Queens NY" 
                  loading="lazy"
                  className="max-h-full object-contain"
                />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg text-[#0B2545]">Toyota 8FGU25</h3>
                    <p className="text-xs text-slate-500">5,000 lbs • LP Gas • Triple Mast 189"</p>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    Ready
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  {lang === "es" 
                    ? "Inspeccionado al 100%, cilindros hidráulicos repacados, llantas sólidas nuevas y garantía de tren motriz." 
                    : "100% inspection verified, repacked hydraulic cylinders, new solid cushion tires, powertrain warranty."}
                </p>
                <div className="pt-3 border-t border-slate-200 flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-700">WFS Certified</span>
                  <a 
                    href="#contact" 
                    className="text-xs font-bold text-[#0B2545] hover:underline"
                  >
                    {lang === "es" ? "Pedir Cotización →" : "Request Pricing →"}
                  </a>
                </div>
              </div>
            </div>

            {/* Equipment Card 2 */}
            <div className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow">
              <div className="bg-white p-6 border-b border-slate-200 flex items-center justify-center h-48">
                <img 
                  src="/images/forklift.webp" 
                  alt="Crown Electric Forklift For Sale Ozone Park NY" 
                  loading="lazy"
                  className="max-h-full object-contain grayscale-30"
                />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg text-[#0B2545]">Crown SC 5200 Electric</h3>
                    <p className="text-xs text-slate-500">4,000 lbs • 36V Electric • Non-Marking Tires</p>
                  </div>
                  <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    Certified
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  {lang === "es" 
                    ? "Ideal para almacenes cerrados, cargador incluido, batería regenerada con prueba de descarga certificada." 
                    : "Zero emissions for food & pharmaceutical depots. Includes industrial charger and load-tested battery."}
                </p>
                <div className="pt-3 border-t border-slate-200 flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-700">WFS Certified</span>
                  <a 
                    href="#contact" 
                    className="text-xs font-bold text-[#0B2545] hover:underline"
                  >
                    {lang === "es" ? "Pedir Cotización →" : "Request Pricing →"}
                  </a>
                </div>
              </div>
            </div>

            {/* Equipment Card 3 */}
            <div className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow">
              <div className="bg-white p-6 border-b border-slate-200 flex items-center justify-center h-48">
                <img 
                  src="/images/forklift.webp" 
                  alt="Hyster Pneumatic Forklift For Sale Queens NY" 
                  loading="lazy"
                  className="max-h-full object-contain hue-rotate-15"
                />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg text-[#0B2545]">Hyster H50FT Heavy Duty</h3>
                    <p className="text-xs text-slate-500">5,000 lbs • Dual Fuel • Solid Pneumatic</p>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    Ready
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  {lang === "es" 
                    ? "Diseñado para patios exteriores y aserraderos. Llantas sólidas para grava, frenos de disco en aceite." 
                    : "Built for rugged lumber & masonry yards. Solid pneumatic tires, wet disc brakes, heavy-duty mast."}
                </p>
                <div className="pt-3 border-t border-slate-200 flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-700">WFS Certified</span>
                  <a 
                    href="#contact" 
                    className="text-xs font-bold text-[#0B2545] hover:underline"
                  >
                    {lang === "es" ? "Pedir Cotización →" : "Request Pricing →"}
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. FACILITY MAP, OPERATING HOURS & RAPID SERVICE DISPATCH */}
      <section id="contact" className="py-16 md:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase tracking-wider bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              <Clock className="h-3.5 w-3.5" />
              <span>{lang === "es" ? "Taller Físico & Despacho Rápido" : "Physical Facility & Rapid Field Dispatch"}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0B2545]">
              {lang === "es" ? "Ubicación del Taller, Horarios & Cotización" : "Depot Map, Operating Hours & Service Dispatch"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {lang === "es" 
                ? "Visite nuestras instalaciones principales en Ozone Park, Queens o solicite un mecánico móvil con llegada en menos de 45 minutos." 
                : "Visit our Ozone Park physical equipment shop or request on-site mobile field service dispatched in under 45 minutes."}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column (5 cols): Depot Information, Map & Hours */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-[#0B2545] text-amber-400 flex items-center justify-center font-bold">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0B2545]">
                      {lang === "es" ? "Taller Principal en Queens" : "Queens Heavy Equipment Depot"}
                    </h3>
                    <p className="text-xs text-slate-500">Willy Fast Solutions Corp Facility</p>
                  </div>
                </div>

                <div className="space-y-4 text-xs text-slate-700">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <MapPin className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#0B2545]">
                        {lang === "es" ? "Dirección del Taller:" : "Depot Address:"}
                      </div>
                      <div>97-20 102nd St, Ozone Park, Queens NY 11416</div>
                      <div className="text-[11px] text-slate-500 mt-1">
                        {lang === "es" ? "Acceso directo a Belt Pkwy, Van Wyck Expy & JFK Cargo" : "Minutes from Belt Pkwy, Van Wyck Expy & JFK Cargo"}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <Clock className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div className="space-y-1 w-full">
                      <div className="font-bold text-[#0B2545]">
                        {lang === "es" ? "Horarios de Taller & Atención:" : "Shop Hours & Counter:"}
                      </div>
                      <div className="flex justify-between">
                        <span>{lang === "es" ? "Lunes – Sábado:" : "Monday – Saturday:"}</span>
                        <span className="font-semibold text-slate-900">8:00 AM – 8:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{lang === "es" ? "Domingos:" : "Sunday:"}</span>
                        <span className="font-bold text-amber-700">{lang === "es" ? "Guardia Móvil 24/7" : "Emergency Mobile 24/7"}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <Truck className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#0B2545]">
                        {lang === "es" ? "Despacho Móvil In-Situ:" : "On-Site Field Dispatch:"}
                      </div>
                      <div className="text-emerald-700 font-semibold">
                        {lang === "es" ? "Disponible 24 Horas / 7 Días" : "24/7 Rapid Emergency Response"}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {lang === "es" ? "< 45 min a bodegas en Queens, Brooklyn, Bronx y Long Island" : "< 45 min warehouse arrival across NYC Tri-State"}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2.5">
                  <a 
                    href="https://maps.google.com/?q=Willy+Fast+Solutions+Corp+97-20+102nd+St+Ozone+Park+NY+11416"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center py-2.5 rounded-lg bg-[#0B2545] text-white font-bold text-xs hover:bg-[#133b68] gap-2 shadow-xs transition-colors"
                  >
                    <MapPin className="h-3.5 w-3.5 text-amber-400" />
                    <span>{lang === "es" ? "Ver en Google Maps" : "Open in Google Maps"}</span>
                    <ExternalLink className="h-3.5 w-3.5 ml-1 text-slate-300" />
                  </a>

                  <a 
                    href="tel:+17184042038"
                    className="w-full inline-flex items-center justify-center py-2.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 gap-2 shadow-xs transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{lang === "es" ? "Llamar Despacho: (718) 404-2038" : "Call Dispatch: (718) 404-2038"}</span>
                  </a>

                  <Link
                    href="/contact/"
                    className="w-full inline-flex items-center justify-center py-2 rounded-lg border border-slate-200 text-[#0B2545] hover:bg-slate-50 font-bold text-xs gap-1.5 transition-colors"
                  >
                    <span>{lang === "es" ? "Ver Mapa Completo y Horarios del Taller" : "View Full Depot Map & Operating Hours"}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-amber-600" />
                  </Link>
                </div>
              </div>

            </div>

            {/* Right Column (7 cols): Service Request & Quote Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-md space-y-6">
              
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-[#0B2545]">
                  {lang === "es" ? "Ticket de Asistencia Técnica o Cotización" : "Request Dispatch or Commercial Quote"}
                </h3>
                <p className="text-xs text-slate-600">
                  {lang === "es" 
                    ? "Complete los datos y nuestro despachador se comunicará en menos de 15 minutos." 
                    : "Fill in the details below. Our field coordination team will call you within 15 minutes."}
                </p>
              </div>

              {quoteSuccess && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  <span>
                    {lang === "es" 
                      ? "¡Solicitud recibida! Nuestro despachador le contactará en menos de 15 minutos." 
                      : "Service request received! Our dispatch team will contact you within 15 minutes."}
                  </span>
                </div>
              )}

              {quoteError && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-semibold">
                  {quoteError}
                </div>
              )}

              <form onSubmit={handleQuoteSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">
                      {lang === "es" ? "Nombre de la Empresa / Almacén" : "Company / Warehouse Name"}
                    </label>
                    <input 
                      type="text" 
                      required
                      value={quoteCompany}
                      onChange={(e) => setQuoteCompany(e.target.value)}
                      placeholder="e.g. Metro Freight Corp"
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B2545] focus:ring-1 focus:ring-[#0B2545]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">
                      {lang === "es" ? "Nombre del Contacto" : "Contact Name"}
                    </label>
                    <input 
                      type="text" 
                      required
                      value={quoteName}
                      onChange={(e) => setQuoteName(e.target.value)}
                      placeholder="e.g. John Doe / Carlos M."
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B2545] focus:ring-1 focus:ring-[#0B2545]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">
                      {lang === "es" ? "Teléfono de Contacto (Directo)" : "Direct Phone Number"}
                    </label>
                    <input 
                      type="tel" 
                      required
                      value={quotePhone}
                      onChange={(e) => setQuotePhone(e.target.value)}
                      placeholder="+1 (718) 000-0000"
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B2545] focus:ring-1 focus:ring-[#0B2545]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">
                      {lang === "es" ? "Correo Electrónico Corporativo" : "Corporate Email"}
                    </label>
                    <input 
                      type="email" 
                      required
                      value={quoteEmail}
                      onChange={(e) => setQuoteEmail(e.target.value)}
                      placeholder="operations@company.com"
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B2545] focus:ring-1 focus:ring-[#0B2545]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">
                      {lang === "es" ? "Tipo de Servicio Requerido" : "Service Category"}
                    </label>
                    <select 
                      value={quoteServiceType}
                      onChange={(e) => setQuoteServiceType(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B2545]"
                    >
                      <option value="Forklift Repair">Forklift Repair (Mechanical/Electrical)</option>
                      <option value="Hydraulic Hoses">Mobile Hydraulic Hose Replacement (6,000 PSI)</option>
                      <option value="Pallet Jack Service">Pallet Jack Repair / Purchase / Rental</option>
                      <option value="Forklift Tires">Forklift Tires & Mobile Pressing</option>
                      <option value="Heavy Equipment">Heavy Machinery / Backhoe Service</option>
                      <option value="Equipment Purchase">Certified Equipment Purchase Inquiry</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">
                      {lang === "es" ? "Nivel de Urgencia" : "Urgency Level"}
                    </label>
                    <select 
                      value={quoteUrgency}
                      onChange={(e) => setQuoteUrgency(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B2545]"
                    >
                      <option value="Immediate Dispatch (Emergency)">🚨 Emergency - Machine Down (Immediate Dispatch)</option>
                      <option value="Same Day Service">Same Day Service</option>
                      <option value="Next 24-48 Hours">Next 24-48 Hours</option>
                      <option value="Quote / Scheduled PM">Quote / Routine Maintenance</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    {lang === "es" ? "Detalles de la Máquina o Síntomas" : "Equipment Details / Symptoms"}
                  </label>
                  <textarea 
                    rows={3}
                    value={quoteMessage}
                    onChange={(e) => setQuoteMessage(e.target.value)}
                    placeholder={lang === "es" 
                      ? "Indique marca, modelo y falla (ej: Toyota 8FGU25 con fuga de aceite hidráulico en el mástil)..." 
                      : "Specify machine brand, model and issue (e.g. Toyota 8FGU25 leaking hydraulic fluid at mast)..."}
                    className="w-full p-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B2545] focus:ring-1 focus:ring-[#0B2545] resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={isSubmittingQuote}
                    className="flex-1 h-12 inline-flex items-center justify-center rounded-lg bg-[#0B2545] text-white font-bold text-sm hover:bg-[#133b68] disabled:opacity-50 transition-colors shadow-sm gap-2 cursor-pointer"
                  >
                    {isSubmittingQuote ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>{lang === "es" ? "Enviando Solicitud..." : "Submitting Dispatch Request..."}</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-amber-400" />
                        <span>{lang === "es" ? "Enviar Solicitud de Servicio" : "Submit Service Request"}</span>
                      </>
                    )}
                  </button>

                  <a 
                    href={`https://wa.me/17184042038?text=Hello%20WillyFastSolutions,%20I%20need%20${encodeURIComponent(quoteServiceType)}%20for%20company%20${encodeURIComponent(quoteCompany || "Client")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-12 px-5 inline-flex items-center justify-center rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-800 font-bold text-sm hover:bg-emerald-100 transition-colors gap-2"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-600" />
                    <span>{lang === "es" ? "WhatsApp Directo" : "Direct WhatsApp"}</span>
                  </a>
                </div>

              </form>
            </div>

          </div>
        </div>
      </section>

      {/* 7. VERIFIED GOOGLE COMMERCIAL REVIEWS (21 Reviews • 5.0 Stars) */}
      <section id="reviews" className="py-16 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <div className="flex items-center gap-1.5 text-amber-500 mb-1">
                <Star className="h-4 w-4 fill-amber-500" />
                <Star className="h-4 w-4 fill-amber-500" />
                <Star className="h-4 w-4 fill-amber-500" />
                <Star className="h-4 w-4 fill-amber-500" />
                <Star className="h-4 w-4 fill-amber-500" />
                <span className="text-xs font-bold text-slate-700 ml-1">5.0 Star Rated on Google (21 Reviews)</span>
              </div>
              <h2 className="text-3xl font-black text-[#0B2545] tracking-tight">
                {lang === "es" ? "Opiniones de Clientes Comerciales" : "Verified Customer Testimonials"}
              </h2>
            </div>
            
            <button
              onClick={() => setReviewModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#0B2545] text-[#0B2545] hover:bg-blue-50 font-bold text-xs transition-colors cursor-pointer"
            >
              <span>{lang === "es" ? "Dejar Reseña Verificada" : "Write a Verified Review"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((rev, idx) => (
              <div 
                key={rev.id || idx}
                className="bg-slate-50 rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-4 shadow-xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-500">
                      {[...Array(rev.rating || 5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-500" />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-slate-600 bg-slate-200 px-2 py-0.5 rounded">
                      Google Verified
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed italic">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200">
                  <div className="font-bold text-xs text-[#0B2545]">{rev.author_name}</div>
                  {rev.company_name && (
                    <div className="text-[11px] text-slate-500 font-medium">{rev.company_name}</div>
                  )}
                  <div className="text-[10px] text-amber-700 font-semibold mt-1">
                    {rev.service_type} • {rev.location || "Queens, NY"}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. SERVICE COVERAGE RADIUS (Metro NY & Tri-State Area) */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2545]">
              {lang === "es" ? "Zonas de Cobertura y Despacho Rápido" : "Rapid Mobile Dispatch Coverage Zones"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {lang === "es"
                ? "Con base en Ozone Park, Queens, nuestros camiones taller cubren los 5 condados de Nueva York y Long Island."
                : "Stationed at our Ozone Park facility in Queens, our mobile service trucks cover all 5 boroughs & Long Island daily."}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
              <div className="font-bold text-sm text-[#0B2545]">Queens</div>
              <div className="text-[10px] text-slate-500 mt-1">Ozone Park, Jamaica, LIC, Maspeth, JFK Cargo</div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
              <div className="font-bold text-sm text-[#0B2545]">Brooklyn</div>
              <div className="text-[10px] text-slate-500 mt-1">Greenpoint, Bushwick, Navy Yard, Sunset Park</div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
              <div className="font-bold text-sm text-[#0B2545]">Long Island</div>
              <div className="text-[10px] text-slate-500 mt-1">Nassau County, Suffolk, Hicksville, Elmont</div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
              <div className="font-bold text-sm text-[#0B2545]">Manhattan</div>
              <div className="text-[10px] text-slate-500 mt-1">Midtown, Downtown, Industrial Docks</div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
              <div className="font-bold text-sm text-[#0B2545]">The Bronx</div>
              <div className="text-[10px] text-slate-500 mt-1">Hunts Point Food Market, Port Morris</div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
              <div className="font-bold text-sm text-[#0B2545]">Staten Island</div>
              <div className="text-[10px] text-slate-500 mt-1">Teleport, Howland Hook Marine Terminal</div>
            </div>
          </div>
        </div>
      </section>

      {/* 8.5 LOCAL FAQ SECTION (Clean Native Accordion for Queens / NYC Search Intent) */}
      <section id="faq" className="py-16 bg-white border-b border-slate-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "How fast can a mobile forklift mechanic arrive in Ozone Park, Queens, or Brooklyn?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Our mobile service trucks are dispatched directly from our depot at 97-20 102nd St, Ozone Park, Queens NY 11416, reaching most Queens and Brooklyn warehouses in under 45 minutes, 24/7."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Which forklift and excavator brands do you repair and fabricate hydraulic hoses for in Queens, NY?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Our certified mobile mechanics repair and fabricate custom 6,000 PSI hydraulic hoses on-site for Doosan, Yale, Hyster, Linde, Shantui, Hangcha, Heli, LiuGong, Mitsubishi, Toyota, and Nissan forklifts, as well as LiuGong, Caterpillar (CAT), Komatsu, and SANY excavators across Queens, Brooklyn, NYC, and Long Island."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Do you repair and sell manual and electric pallet jacks in Queens, NY?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Willy Fast Solutions Corp sells new and reconditioned 5,500 lb manual pallet jacks and electric walkies, and performs on-site hydraulic pump seal rebuilds and polyurethane wheel replacements."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What are your shop hours in Ozone Park, NY?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Our physical shop in Ozone Park, Queens is open Monday through Saturday from 8:00 AM to 8:00 PM, with 24/7 emergency mobile field dispatch available across all 5 NYC boroughs and Long Island. Call +1 (718) 404-2038."
                  }
                }
              ]
            })
          }}
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2545]">
              {lang === "es"
                ? "Preguntas Frecuentes sobre Reparación de Montacargas en Queens, NY"
                : "Forklift, Pallet Jack & Heavy Machinery Repair FAQ — Queens, NY"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {lang === "es"
                ? "Respuestas rápidas sobre despacho móvil 24/7, mangueras de 6,000 PSI, retroexcavadoras y horarios en Ozone Park."
                : "Quick answers on 24/7 mobile field service, 6,000 PSI hydraulic hoses, backhoes, excavators, and our Ozone Park depot."}
            </p>
          </div>

          <div className="space-y-3">
            <details className="group bg-slate-50 rounded-xl border border-slate-200 p-4 open:bg-white open:shadow-xs transition-all">
              <summary className="font-bold text-sm text-[#0B2545] cursor-pointer flex items-center justify-between list-none">
                <span>
                  {lang === "es"
                    ? "¿Qué tan rápido llega un mecánico móvil de montacargas en Ozone Park, Queens o Brooklyn?"
                    : "How fast can a mobile forklift mechanic arrive in Ozone Park, Queens, or Brooklyn?"}
                </span>
                <ChevronDown className="h-4 w-4 text-amber-600 transition-transform group-open:rotate-180 flex-shrink-0" />
              </summary>
              <p className="text-xs text-slate-600 leading-relaxed pt-3 mt-3 border-t border-slate-200">
                {lang === "es"
                  ? "Despachamos camiones taller equipados directamente desde nuestra sede en 97-20 102nd St, Ozone Park, Queens NY 11416, llegando a bodegas en Queens, JFK Cargo y Brooklyn en menos de 45 minutos, las 24 horas."
                  : "Our fully equipped mobile repair trucks dispatch directly from 97-20 102nd St, Ozone Park, Queens NY 11416, reaching warehouses across Queens, JFK Cargo, and Brooklyn in under 45 minutes, 24/7."}
              </p>
            </details>

            <details className="group bg-slate-50 rounded-xl border border-slate-200 p-4 open:bg-white open:shadow-xs transition-all">
              <summary className="font-bold text-sm text-[#0B2545] cursor-pointer flex items-center justify-between list-none">
                <span>
                  {lang === "es"
                    ? "¿Qué marcas de montacargas y excavadoras reparan y fabrican mangueras hidráulicas en sitio?"
                    : "Which forklift and excavator brands do you repair and fabricate hydraulic hoses for in Queens, NY?"}
                </span>
                <ChevronDown className="h-4 w-4 text-amber-600 transition-transform group-open:rotate-180 flex-shrink-0" />
              </summary>
              <p className="text-xs text-slate-600 leading-relaxed pt-3 mt-3 border-t border-slate-200">
                {lang === "es"
                  ? "Reparamos y prensamos mangueras hidráulicas hasta 6,000 PSI en sitio para montacargas Doosan, Yale, Hyster, Linde, Shantui, Hangcha, Heli, LiuGong, Mitsubishi, Toyota y Nissan, así como excavadoras y retroexcavadoras LiuGong, Caterpillar (CAT), Komatsu y SANY en todo Queens, Brooklyn, NYC y Long Island."
                  : "Our mobile workshop repairs and crimps custom 2-wire, 4-spiral, and 6-spiral hydraulic hoses up to 6,000 PSI on-site for Doosan, Yale, Hyster, Linde, Shantui, Hangcha, Heli, LiuGong, Mitsubishi, Toyota, and Nissan forklifts, plus LiuGong, Caterpillar (CAT), Komatsu, and SANY excavators across Queens, Brooklyn, NYC, and Long Island."}
              </p>
            </details>

            <details className="group bg-slate-50 rounded-xl border border-slate-200 p-4 open:bg-white open:shadow-xs transition-all">
              <summary className="font-bold text-sm text-[#0B2545] cursor-pointer flex items-center justify-between list-none">
                <span>
                  {lang === "es"
                    ? "¿Reparan y venden pallet jacks manuales y eléctricos en Queens y Long Island?"
                    : "Do you repair and sell manual and electric pallet jacks in Queens and Long Island?"}
                </span>
                <ChevronDown className="h-4 w-4 text-amber-600 transition-transform group-open:rotate-180 flex-shrink-0" />
              </summary>
              <p className="text-xs text-slate-600 leading-relaxed pt-3 mt-3 border-t border-slate-200">
                {lang === "es"
                  ? "Sí. Vendemos transpaletas (pallet jacks) manuales de 5,500 lbs y eléctricas walkie nuevas y reacondicionadas, además de reconstrucción de bombas hidráulicas, sellos y cambio de ruedas de poliuretano."
                  : "Yes. We sell new and certified reconditioned 5,500 lb manual pallet jacks and electric walkies, and perform rapid hydraulic pump seal rebuilds, valve adjustments, and polyurethane load roller replacements."}
              </p>
            </details>

            <details className="group bg-slate-50 rounded-xl border border-slate-200 p-4 open:bg-white open:shadow-xs transition-all">
              <summary className="font-bold text-sm text-[#0B2545] cursor-pointer flex items-center justify-between list-none">
                <span>
                  {lang === "es"
                    ? "¿Cuáles son los horarios del taller en Ozone Park y hacen prensado móvil de llantas?"
                    : "What are your Ozone Park shop hours and do you offer on-site forklift tire pressing?"}
                </span>
                <ChevronDown className="h-4 w-4 text-amber-600 transition-transform group-open:rotate-180 flex-shrink-0" />
              </summary>
              <p className="text-xs text-slate-600 leading-relaxed pt-3 mt-3 border-t border-slate-200">
                {lang === "es"
                  ? "Nuestro taller en Ozone Park atiende de Lunes a Sábado de 8:00 AM a 8:00 PM, con servicio móvil de emergencia 24/7. Nuestro camión prensa instala llantas sólidas, cushion y non-marking exclusivamente para montacargas industriales (no llantas de carros particulares). Llame al +1 (718) 404-2038."
                  : "Our Ozone Park facility is open Monday–Saturday 8:00 AM – 8:00 PM, with 24/7 emergency mobile dispatch. Our mobile hydraulic tire press installs solid pneumatic, cushion, and non-marking forklift tires right at your dock (commercial forklifts & industrial equipment only — no passenger car tires). Call +1 (718) 404-2038."}
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* 9. CORPORATE FOOTER */}
      <footer className="bg-[#0B2545] text-white pt-16 pb-12 border-t border-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Column 1: Company Profile */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img 
                  src="/logo/logo.webp" 
                  alt="Willy Fast Solutions Logo" 
                  width={40}
                  height={40}
                  loading="lazy"
                  className="h-10 w-auto object-contain brightness-110"
                />
                <span className="font-black text-lg tracking-tight text-white leading-tight">
                  WILLY FAST SOLUTIONS CORP
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {lang === "es"
                  ? "Taller mecánico comercial y servicio móvil especializado en montacargas, mangueras hidráulicas de 6,000 PSI, transpaletas y retroexcavadoras en Nueva York."
                  : "Commercial forklift repair, mobile hydraulic hose manufacturing up to 6,000 PSI, pallet jacks, and heavy machinery services across Metro New York."}
              </p>
              <div className="text-xs text-amber-400 font-bold">
                Licensed & Insured Commercial Contractor
              </div>

              <div className="pt-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  {lang === "es" ? "Síguenos en Redes:" : "Follow Our Work:"}
                </div>
                <div className="flex items-center gap-2.5">
                  <a
                    href="https://www.facebook.com/profile.php?id=61595031945379"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook - Willy Fast Solutions"
                    className="h-8 w-8 rounded-lg bg-white/10 hover:bg-[#1877F2] text-white flex items-center justify-center transition-all duration-200 border border-white/10 hover:border-transparent"
                    title="Facebook"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </a>
                  <a
                    href="https://www.instagram.com/willyfastsolution/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram - @willyfastsolution"
                    className="h-8 w-8 rounded-lg bg-white/10 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 text-white flex items-center justify-center transition-all duration-200 border border-white/10 hover:border-transparent"
                    title="Instagram @willyfastsolution"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </a>
                  <a
                    href="https://www.tiktok.com/@willyfastsolution"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok - @willyfastsolution"
                    className="h-8 w-8 rounded-lg bg-white/10 hover:bg-black text-white flex items-center justify-center transition-all duration-200 border border-white/10 hover:border-transparent"
                    title="TikTok @willyfastsolution"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.97-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Column 2: Commercial Services */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                {lang === "es" ? "Servicios Comerciales" : "Commercial Services"}
              </h4>
              <ul className="text-xs text-slate-300 space-y-2">
                <li><Link href="/services/" className="hover:text-white transition-colors">24/7 Mobile Forklift Repair</Link></li>
                <li><Link href="/hydraulic-hoses/" className="hover:text-white transition-colors">Hydraulic Hoses up to 6,000 PSI</Link></li>
                <li><Link href="/services/#pallet-jacks" className="hover:text-white transition-colors">Pallet Jack Sales & Pump Rebuilds</Link></li>
                <li><Link href="/services/#tires-pressing" className="hover:text-white transition-colors">Forklift Tires & Mobile Pressing</Link></li>
                <li><Link href="/excavator-repair/" className="hover:text-white transition-colors">Excavator & Backhoe Repair</Link></li>
                <li><Link href="/equipment-sales/" className="hover:text-white transition-colors">Certified Equipment Sales</Link></li>
                <li><Link href="/contact/" className="hover:text-white transition-colors">Ozone Park Depot Map & Hours</Link></li>
              </ul>
            </div>

            {/* Column 3: Facility & Contacts */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                {lang === "es" ? "Taller & Contacto" : "Depot & Contact"}
              </h4>
              <ul className="text-xs text-slate-300 space-y-2.5">
                <li className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>97-20 102nd St, Ozone Park, Queens NY 11416</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-amber-400 flex-shrink-0" />
                  <a href="tel:+17184042038" className="hover:text-white transition-colors font-bold">+1 (718) 404-2038</a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-amber-400 flex-shrink-0" />
                  <a href="mailto:info@willyfastsolutions.com" className="hover:text-white transition-colors">info@willyfastsolutions.com</a>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-amber-400 flex-shrink-0" />
                  <span>Shop: Mon–Sat 8am–8pm • 24/7 Field Service</span>
                </li>
              </ul>
            </div>

            {/* Column 4: Dedicated Portals */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                {lang === "es" ? "Portales Corporativos" : "Corporate Portals"}
              </h4>
              <div className="space-y-2">
                <a 
                  href="software/"
                  onClick={(e) => {
                    if (typeof window !== "undefined" && window.location.protocol === "file:") {
                      e.preventDefault();
                      window.location.href = "software/index.html";
                    }
                  }}
                  className="block p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="text-xs font-bold text-white flex items-center justify-between">
                    <span>Fleet Software Division</span>
                    <Cpu className="h-3.5 w-3.5 text-blue-300" />
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">Autonomous telemetry & OSHA checklists</div>
                </a>

                <a 
                  href="login/"
                  onClick={(e) => {
                    if (typeof window !== "undefined" && window.location.protocol === "file:") {
                      e.preventDefault();
                      window.location.href = "login/index.html";
                    }
                  }}
                  className="block p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="text-xs font-bold text-white flex items-center justify-between">
                    <span>Client Maintenance Portal</span>
                    <Wrench className="h-3.5 w-3.5 text-amber-400" />
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">Company dashboard & repair histories</div>
                </a>
              </div>
            </div>

          </div>

          <div className="pt-8 border-t border-blue-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>
              © 2026 Willy Fast Solutions Corp. All rights reserved. Ozone Park, Queens, NY.
            </div>
            <div className="flex items-center gap-4">
              <span>English & Spanish Customer Service</span>
              <span>•</span>
              <a href="tel:+17184042038" className="text-amber-400 font-bold hover:underline">
                (718) 404-2038
              </a>
            </div>
          </div>

        </div>
      </footer>

      {/* 12. WRITE REVIEW MODAL */}
      <AnimatePresence>
        {reviewModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-4"
            >
              <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                <h3 className="text-lg font-black text-[#0B2545]">
                  {lang === "es" ? "Dejar Reseña Verificada de Servicio" : "Submit Verified Service Review"}
                </h3>
                <button
                  onClick={() => setReviewModalOpen(false)}
                  className="text-slate-400 hover:text-slate-700 text-sm font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {reviewSuccessMessage ? (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold text-center">
                  {reviewSuccessMessage}
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700">{lang === "es" ? "Su Nombre" : "Your Name"}</label>
                    <input 
                      type="text" 
                      required
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700">{lang === "es" ? "Empresa (Opcional)" : "Company (Optional)"}</label>
                    <input 
                      type="text" 
                      value={newCompany}
                      onChange={(e) => setNewCompany(e.target.value)}
                      placeholder="e.g. Queens Freight LLC"
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-700">{lang === "es" ? "Calificación" : "Rating"}</label>
                      <select 
                        value={newRating}
                        onChange={(e) => setNewRating(Number(e.target.value))}
                        className="w-full h-10 px-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                      >
                        <option value={5}>★★★★★ (5 Estrellas)</option>
                        <option value={4}>★★★★☆ (4 Estrellas)</option>
                        <option value={3}>★★★☆☆ (3 Estrellas)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700">{lang === "es" ? "Ubicación" : "Location"}</label>
                      <input 
                        type="text" 
                        value={newLocation}
                        onChange={(e) => setNewLocation(e.target.value)}
                        placeholder="Queens, NY"
                        className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700">{lang === "es" ? "Tipo de Servicio Recibido" : "Service Received"}</label>
                    <select 
                      value={newService}
                      onChange={(e) => setNewService(e.target.value)}
                      className="w-full h-10 px-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                    >
                      <option value="Forklift Repair">Forklift Repair & Diagnostics</option>
                      <option value="Hydraulic Hoses">Hydraulic Hoses (6,000 PSI)</option>
                      <option value="Pallet Jack Service">Pallet Jack Repair / Sales</option>
                      <option value="Forklift Tires">Forklift Tires & Mobile Pressing</option>
                      <option value="Preventive Maintenance">Preventive Maintenance (PM)</option>
                      <option value="Equipment Sales">Machinery Sales</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700">{lang === "es" ? "Comentario / Experiencia" : "Review Details"}</label>
                    <textarea 
                      rows={3} 
                      required
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Share your experience with our response time, mechanics, and pricing..."
                      className="w-full p-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545] resize-none"
                    />
                  </div>

                  <div className="pt-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setReviewModalOpen(false)}
                      className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-100"
                    >
                      {lang === "es" ? "Cancelar" : "Cancel"}
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmittingReview}
                      className="px-5 py-2 rounded-lg bg-[#0B2545] text-white text-xs font-bold hover:bg-[#133b68]"
                    >
                      {isSubmittingReview ? "Submitting..." : (lang === "es" ? "Publicar Reseña" : "Submit Review")}
                    </button>
                  </div>
                </form>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
