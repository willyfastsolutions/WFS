"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  Send, 
  CheckCircle2, 
  Loader2, 
  ExternalLink,
  MessageCircle,
  Truck,
  ShieldCheck,
  Building2
} from "lucide-react";

export default function ContactPage() {
  const [lang, setLang] = useState<"en" | "es">("en");

  // Form State
  const [quoteCompany, setQuoteCompany] = useState("");
  const [quoteName, setQuoteName] = useState("");
  const [quotePhone, setQuotePhone] = useState("");
  const [quoteEmail, setQuoteEmail] = useState("");
  const [quoteServiceType, setQuoteServiceType] = useState("Forklift Repair");
  const [quoteUrgency, setQuoteUrgency] = useState("Immediate Dispatch (Emergency)");
  const [quoteMessage, setQuoteMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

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
        setIsSubmitting(false);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 6000);
      }, 1000);
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/quotes/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Could not send dispatch request.");
      setSuccess(true);
      setQuoteCompany("");
      setQuoteName("");
      setQuotePhone("");
      setQuoteEmail("");
      setQuoteMessage("");
      setTimeout(() => setSuccess(false), 6000);
    } catch (err: any) {
      setError(err?.message || "Failed to submit request.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-amber-500 selection:text-slate-950 flex flex-col justify-between">
      
      {/* 1. TOP BAR */}
      <div className="bg-[#0B2545] text-white text-xs py-2 px-4 border-b border-blue-900/60">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="font-semibold text-amber-300">
              {lang === "es" ? "DESPACHO RÁPIDO & TALLER EN OZONE PARK, NY" : "RAPID FIELD DISPATCH & DEPOT IN OZONE PARK, NY"}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline text-slate-300">📍 97-20 102nd St, Ozone Park, Queens NY 11416</span>
            <a href="tel:+17184042038" className="font-bold text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1.5">
              <Phone className="h-3 w-3" /> +1 (718) 404-2038
            </a>
          </div>
        </div>
      </div>

      {/* 2. HEADER */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <img src="/logo/logo.webp" alt="Willy Fast Solutions Logo" width={44} height={44} className="h-11 w-auto object-contain" />
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight text-[#0B2545] leading-none">
                WILLY FAST SOLUTIONS
              </span>
              <span className="text-[10px] font-bold text-amber-600 tracking-wider uppercase mt-1">
                Facility & Contact Center
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700">
            <Link href="/" className="hover:text-[#0B2545] transition-colors">
              {lang === "es" ? "Inicio" : "Home"}
            </Link>
            <Link href="/services/" className="hover:text-[#0B2545] transition-colors">
              {lang === "es" ? "Servicios" : "Services"}
            </Link>
            <Link href="/equipment-sales/" className="hover:text-[#0B2545] transition-colors">
              {lang === "es" ? "Venta Equipos" : "Equipment Sales"}
            </Link>
            <Link href="/contact/" className="text-[#0B2545] font-bold underline decoration-amber-500 underline-offset-8">
              {lang === "es" ? "Contacto & Horarios" : "Map & Hours"}
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === "en" ? "es" : "en")}
              className="inline-flex items-center px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-100 text-xs font-bold text-slate-700 hover:bg-slate-200 transition-colors"
            >
              {lang === "en" ? "🇺🇸 EN" : "🇪🇸 ES"}
            </button>
            <a 
              href="tel:+17184042038"
              className="inline-flex items-center justify-center h-10 px-4 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 shadow-sm gap-2"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>(718) 404-2038</span>
            </a>
          </div>
        </div>
      </header>

      {/* 3. HERO BANNER */}
      <section className="bg-gradient-to-b from-slate-100 via-white to-slate-50 py-12 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 bg-white px-3 py-1 rounded-full border border-slate-200">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-[#0B2545]">Map & Hours</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-[#0B2545] tracking-tight">
            {lang === "es" 
              ? "Ubicación del Taller, Horarios de Atención y Contacto" 
              : "Facility Map, Operating Hours & Service Dispatch"}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
            {lang === "es"
              ? "Visite nuestras instalaciones principales en Ozone Park, Queens NY o solicite asistencia técnica móvil inmediata las 24 horas."
              : "Visit our Ozone Park physical equipment depot in Queens, NY or request rapid mobile emergency dispatch directly to your warehouse."}
          </p>
        </div>
      </section>

      {/* 4. MAIN CONTENT: 2-COLUMN GRID (Map & Hours + Form) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (5 cols): Depot Information & Hours */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Facility Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-[#0B2545] text-amber-400 flex items-center justify-center font-bold">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#0B2545]">
                    {lang === "es" ? "Taller Principal Queens" : "Queens Heavy Equipment Depot"}
                  </h2>
                  <p className="text-xs text-slate-500">Willy Fast Solutions Corp Facility</p>
                </div>
              </div>

              <div className="space-y-4 text-xs text-slate-700">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <MapPin className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0B2545]">
                      {lang === "es" ? "Dirección Física:" : "Physical Depot Address:"}
                    </div>
                    <div>97-20 102nd St, Ozone Park, Queens NY 11416</div>
                    <div className="text-[11px] text-slate-500 mt-1">
                      {lang === "es"
                        ? "A minutos de Van Wyck Expy, Belt Pkwy y JFK Cargo"
                        : "Minutes from Van Wyck Expy, Belt Pkwy & JFK Cargo"}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <Clock className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div className="space-y-1 w-full">
                    <div className="font-bold text-[#0B2545]">
                      {lang === "es" ? "Horarios de Taller & Atención:" : "Shop & Counter Operating Hours:"}
                    </div>
                    <div className="flex justify-between">
                      <span>{lang === "es" ? "Lunes – Sábado:" : "Monday – Saturday:"}</span>
                      <span className="font-semibold text-slate-900">8:00 AM – 8:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{lang === "es" ? "Domingos:" : "Sunday:"}</span>
                      <span className="font-bold text-amber-700">
                        {lang === "es" ? "Guardia Móvil 24/7" : "Emergency Mobile 24/7"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <Truck className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0B2545]">
                      {lang === "es" ? "Despacho Móvil de Emergencia:" : "Emergency Mobile Field Dispatch:"}
                    </div>
                    <div className="text-emerald-700 font-semibold">
                      {lang === "es" ? "Disponible 24 Horas / 7 Días" : "Available 24 Hours / 7 Days"}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {lang === "es"
                        ? "Llegada en < 45 minutos a bodegas en Queens y Brooklyn"
                        : "Arrival in < 45 minutes to Queens & Brooklyn warehouses"}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <a 
                  href="https://maps.google.com/?q=Willy+Fast+Solutions+Corp+97-20+102nd+St+Ozone+Park+NY+11416"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center py-3 rounded-lg bg-[#0B2545] text-white font-bold text-xs hover:bg-[#133b68] gap-2 shadow-xs"
                >
                  <MapPin className="h-4 w-4 text-amber-400" />
                  <span>{lang === "es" ? "Abrir en Google Maps" : "Open in Google Maps"}</span>
                  <ExternalLink className="h-3.5 w-3.5 ml-1 text-slate-300" />
                </a>

                <a 
                  href="https://wa.me/17184042038?text=Hello%20WillyFastSolutions,%20I%20need%20service"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center py-2.5 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-800 font-bold text-xs hover:bg-emerald-100 gap-2"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  <span>WhatsApp: +1 (718) 404-2038</span>
                </a>
              </div>
            </div>

            {/* Quick Contact Info */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 text-xs space-y-3 text-slate-600">
              <div className="font-bold text-[#0B2545] text-sm">
                {lang === "es" ? "Contacto Directo de Oficina" : "Direct Office & Dispatch Contact"}
              </div>
              <div>
                {lang === "es" ? "Teléfono:" : "Phone:"}{" "}
                <a href="tel:+17184042038" className="font-bold text-[#0B2545] hover:underline">+1 (718) 404-2038</a>
              </div>
              <div>
                Email:{" "}
                <a href="mailto:info@willyfastsolutions.com" className="font-bold text-[#0B2545] hover:underline">info@willyfastsolutions.com</a>
              </div>
              <div>
                {lang === "es" ? "Idioma: Atención en Inglés y Español" : "Languages: English & Spanish Support"}
              </div>
              
              <div className="pt-2 border-t border-slate-100">
                <div className="font-bold text-slate-700 text-[11px] mb-2 uppercase tracking-wider">
                  {lang === "es" ? "Redes Oficiales:" : "Official Channels:"}
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href="https://www.facebook.com/profile.php?id=61595031945379"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-7 w-7 rounded-md bg-slate-100 hover:bg-[#1877F2] text-slate-600 hover:text-white flex items-center justify-center transition-colors"
                    title="Facebook"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </a>
                  <a
                    href="https://www.instagram.com/willyfastsolution/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-7 w-7 rounded-md bg-slate-100 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 text-slate-600 hover:text-white flex items-center justify-center transition-colors"
                    title="Instagram @willyfastsolution"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </a>
                  <a
                    href="https://www.tiktok.com/@willyfastsolution"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-7 w-7 rounded-md bg-slate-100 hover:bg-black text-slate-600 hover:text-white flex items-center justify-center transition-colors"
                    title="TikTok @willyfastsolution"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.97-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column (7 cols): Service Request Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-md space-y-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase tracking-wider bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                <Clock className="h-3.5 w-3.5" />
                <span>{lang === "es" ? "Ticket de Despacho Rápido" : "Rapid Dispatch Ticket"}</span>
              </div>
              <h2 className="text-2xl font-black text-[#0B2545]">
                {lang === "es" ? "Solicitar Asistencia o Cotización" : "Request Rapid Service Dispatch or Quote"}
              </h2>
              <p className="text-xs text-slate-600">
                {lang === "es" 
                  ? "Nuestro equipo de coordinación técnica le responderá en menos de 15 minutos." 
                  : "Our technical coordination dispatch team will respond in under 15 minutes."}
              </p>
            </div>

            {success && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <span>
                  {lang === "es"
                    ? "¡Solicitud recibida con éxito! Nuestro despachador le llamará en breve."
                    : "Request received! Our Queens dispatch coordinator will call you shortly."}
                </span>
              </div>
            )}

            {error && (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-semibold">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    {lang === "es" ? "Empresa / Almacén" : "Company / Warehouse"}
                  </label>
                  <input 
                    type="text" 
                    required 
                    value={quoteCompany}
                    onChange={(e) => setQuoteCompany(e.target.value)}
                    placeholder="e.g. Queens Freight LLC"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    {lang === "es" ? "Nombre de Contacto" : "Contact Name"}
                  </label>
                  <input 
                    type="text" 
                    required 
                    value={quoteName}
                    onChange={(e) => setQuoteName(e.target.value)}
                    placeholder="e.g. John Doe / Carlos M."
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    {lang === "es" ? "Teléfono Directo" : "Direct Phone"}
                  </label>
                  <input 
                    type="tel" 
                    required 
                    value={quotePhone}
                    onChange={(e) => setQuotePhone(e.target.value)}
                    placeholder="+1 (718) 000-0000"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    {lang === "es" ? "Correo Electrónico" : "Email Address"}
                  </label>
                  <input 
                    type="email" 
                    required 
                    value={quoteEmail}
                    onChange={(e) => setQuoteEmail(e.target.value)}
                    placeholder="operations@company.com"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    {lang === "es" ? "Servicio Requerido" : "Service Required"}
                  </label>
                  <select 
                    value={quoteServiceType}
                    onChange={(e) => setQuoteServiceType(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                  >
                    <option value="Forklift Repair">
                      {lang === "es" ? "Reparación de Montacargas (Mecánica/Eléctrica)" : "Forklift Repair (Mechanical / Electrical)"}
                    </option>
                    <option value="Hydraulic Hoses">
                      {lang === "es" ? "Prensado Móvil de Mangueras (6,000 PSI)" : "Mobile Hydraulic Hoses (Up to 6,000 PSI)"}
                    </option>
                    <option value="Backhoe / Excavator Service">
                      {lang === "es" ? "Retroexcavadoras / Excavadoras (Backhoe)" : "Backhoe & Excavator Hydraulic Service"}
                    </option>
                    <option value="Pallet Jack Service">
                      {lang === "es" ? "Pallet Jacks (Venta / Reparación)" : "Pallet Jacks (Sales / Pump Rebuild)"}
                    </option>
                    <option value="Forklift Tires">
                      {lang === "es" ? "Llantas de Montacargas & Prensa Móvil" : "Forklift Tires & Mobile Pressing"}
                    </option>
                    <option value="Equipment Purchase">
                      {lang === "es" ? "Compra / Alquiler de Montacargas" : "Certified Forklift Sales / Rental"}
                    </option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    {lang === "es" ? "Urgencia" : "Urgency"}
                  </label>
                  <select 
                    value={quoteUrgency}
                    onChange={(e) => setQuoteUrgency(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                  >
                    <option value="Immediate Dispatch (Emergency)">
                      {lang === "es" ? "🚨 Emergencia Inmediata (Máquina Parada)" : "🚨 Immediate Dispatch (Machine Down)"}
                    </option>
                    <option value="Same Day Service">
                      {lang === "es" ? "Mismo Día (Hoy)" : "Same-Day Service (Today)"}
                    </option>
                    <option value="Next 24-48 Hours">
                      {lang === "es" ? "Próximas 24-48 Horas" : "Next 24–48 Hours"}
                    </option>
                    <option value="Quote / Scheduled PM">
                      {lang === "es" ? "Cotización / Mantenimiento Programado" : "Commercial Quote / Scheduled PM"}
                    </option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">
                  {lang === "es" ? "Detalles de la Falla o Equipo" : "Equipment & Issue Details"}
                </label>
                <textarea 
                  rows={3}
                  value={quoteMessage}
                  onChange={(e) => setQuoteMessage(e.target.value)}
                  placeholder={lang === "es" ? "Indique marca, modelo y falla del equipo..." : "Enter brand, model, warehouse location, and issue..."}
                  className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 inline-flex items-center justify-center rounded-lg bg-[#0B2545] text-white font-bold text-sm hover:bg-[#133b68] disabled:opacity-50 transition-colors shadow-sm gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{lang === "es" ? "Enviando..." : "Submitting..."}</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 text-amber-400" />
                    <span>{lang === "es" ? "Enviar Solicitud de Despacho" : "Submit Dispatch Request"}</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </main>

      {/* 5. FOOTER */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>© 2026 Willy Fast Solutions Corp. 97-20 102nd St, Ozone Park, Queens NY 11416.</div>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/services/" className="hover:text-white transition-colors">Services</Link>
            <Link href="/equipment-sales/" className="hover:text-white transition-colors">Equipment</Link>
            <Link href="/contact/" className="hover:text-white transition-colors">Map & Hours</Link>
            <Link href="/software/" className="hover:text-white transition-colors">Software</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}
