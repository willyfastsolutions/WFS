"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Wrench,
  Flame,
  ShieldCheck,
  Phone,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  Clock,
  MapPin,
  Cog,
  Gauge,
  Truck,
  ChevronDown,
  Cpu,
} from "lucide-react";

const EXCAVATOR_BRANDS = [
  {
    name: "LiuGong",
    tagEn: "E-Series & F-Series Excavators",
    tagEs: "Excavadoras Serie E y Serie F",
    descEn:
      "Complete mobile field service for LiuGong mini, medium, and heavy excavators across Queens and NYC — including Cummins diesel engine diagnostics, Kawasaki/Rexroth hydraulic pump troubleshooting, boom & bucket cylinder seal repacking, and 6,000 PSI hydraulic lines.",
    descEs:
      "Servicio móvil completo en obra para excavadoras LiuGong mini, medianas y pesadas en Queens y NYC: diagnóstico de motores diésel Cummins, bombas hidráulicas Kawasaki/Rexroth, empaquetadura de cilindros de pluma/balde y mangueras de 6,000 PSI.",
    pointsEn: [
      "Cummins diesel & cooling systems",
      "Main hydraulic pump & control valves",
      "Boom, stick & bucket cylinder seals",
    ],
    pointsEs: [
      "Motores diésel Cummins y refrigeración",
      "Bombas hidráulicas y válvulas de control",
      "Sellos de cilindros de pluma y balde",
    ],
  },
  {
    name: "Caterpillar (CAT)",
    tagEn: "CAT Excavators & 420 Backhoes",
    tagEs: "Excavadoras CAT y Retroexcavadoras 420",
    descEn:
      "Rapid on-site mechanical and hydraulic service for Caterpillar mini excavators, full-size 300-Series track excavators, and CAT backhoe loaders. Eliminate costly lowboy hauling with job-site repairs from our Ozone Park depot.",
    descEs:
      "Servicio mecánico e hidráulico rápido en obra para mini excavadoras Caterpillar, excavadoras Serie 300 y retroexcavadoras CAT. Evite costosos traslados en cama baja con mecánicos despachados desde Ozone Park.",
    pointsEn: [
      "CAT Code 61/62 flange hoses up to 6,000 PSI",
      "Backhoe stabilizer & loader cylinder rebuilds",
      "Final drives, starters, alternators & PM",
    ],
    pointsEs: [
      "Mangueras CAT brida Code 61/62 hasta 6,000 PSI",
      "Reconstrucción de cilindros de estabilizador y balde",
      "Mandos finales, arrancadores, alternadores y PM",
    ],
  },
  {
    name: "Komatsu",
    tagEn: "PC-Series Track & Utility Excavators",
    tagEs: "Excavadoras de Oruga Serie PC",
    descEn:
      "Experienced independent field mechanics servicing Komatsu PC-Series excavators across all 5 NYC boroughs and Long Island. Fast diagnostics for hydraulic pressure loss, swing/travel motor leaks, electrical faults, and undercarriage tension.",
    descEs:
      "Mecánicos de campo con experiencia en excavadoras Komatsu Serie PC en los 5 distritos de NYC y Long Island. Diagnóstico rápido de pérdida de presión hidráulica, fugas en motores de giro/traslación, fallas eléctricas y tensión de orugas.",
    pointsEn: [
      "Metric DIN/BSP & JIS hydraulic fittings",
      "Swing motor, swivel joint & travel seals",
      "Diesel fuel system & sensor diagnostics",
    ],
    pointsEs: [
      "Conexiones métricas DIN/BSP y JIS en stock",
      "Sellos de motor de giro, junta rotativa y orugas",
      "Sistema diésel y diagnóstico de sensores",
    ],
  },
  {
    name: "SANY",
    tagEn: "SY-Series Mini & Heavy Excavators",
    tagEs: "Excavadoras SANY Serie SY",
    descEn:
      "Dedicated mobile repair for SANY SY-Series compact and full-size excavators working in NYC demolition, utility, and foundation sites. We keep your SANY fleet running without waiting days for out-of-state dealer dispatch.",
    descEs:
      "Reparación móvil dedicada para excavadoras SANY Serie SY compactas y pesadas en obras de demolición, excavación y cimentación en NYC. Mantenemos su flota SANY operando sin esperar días por técnicos fuera de la ciudad.",
    pointsEn: [
      "Yanmar, Isuzu & Cummins engine service",
      "On-site hydraulic hose press (4 & 6 spiral)",
      "Track tensioners, rollers & cylinder repacking",
    ],
    pointsEs: [
      "Servicio a motores Yanmar, Isuzu y Cummins",
      "Prensado móvil de mangueras 4 y 6 espirales",
      "Tensores de oruga, rodillos y empaquetadura",
    ],
  },
];

const EXCAVATOR_FAQS = [
  {
    qEn: "Do you provide mobile repair for LiuGong and SANY excavators in Queens, NY?",
    qEs: "¿Ofrecen reparación móvil para excavadoras LiuGong y SANY en Queens, NY?",
    aEn: "Yes. Willy Fast Solutions Corp dispatches certified mobile field mechanics directly from Ozone Park, Queens to construction sites across NYC and Long Island to service LiuGong and SANY mini and full-size excavators, including hydraulic systems, cylinders, hoses, and diesel engines.",
    aEs: "Sí. Willy Fast Solutions Corp despacha mecánicos móviles certificados directamente desde Ozone Park, Queens a obras en todo NYC y Long Island para reparar excavadoras LiuGong y SANY compactas y pesadas, cubriendo hidráulica, cilindros, mangueras y motores diésel.",
  },
  {
    qEn: "Can you repair Caterpillar (CAT) and Komatsu excavators on our job site without lowboy hauling?",
    qEs: "¿Pueden reparar excavadoras Caterpillar (CAT) y Komatsu en obra sin trasladarlas en cama baja?",
    aEn: "Yes. Our mobile heavy equipment service vans perform on-site diagnostics, boom and bucket cylinder repacking, 6,000 PSI hose fabrication, track tensioning, and electrical/diesel repairs right at your Queens or NYC job site so you avoid expensive lowboy transport and permits.",
    aEs: "Sí. Nuestras unidades móviles realizan diagnóstico en obra, reconstrucción de cilindros de pluma y balde, prensado de mangueras de 6,000 PSI, tensión de orugas y reparaciones eléctricas/diésel directamente en su obra en Queens o NYC para evitar traslados costosos.",
  },
  {
    qEn: "Can you fabricate 6,000 PSI hydraulic hoses for excavator booms and arms on-site?",
    qEs: "¿Pueden fabricar mangueras hidráulicas de 6,000 PSI para plumas y brazos de excavadoras en sitio?",
    aEn: "Yes. Every mobile service van carries an on-board hydraulic crimper stocked with 2-wire, 4-spiral, and 6-spiral hoses rated up to 6,000 PSI, plus JIC, ORFS, DIN, BSP, and Code 61/62 split-flange fittings used on LiuGong, CAT, Komatsu, and SANY excavators.",
    aEs: "Sí. Cada van móvil cuenta con prensa hidráulica a bordo y stock de mangueras de 2 alambres, 4 y 6 espirales hasta 6,000 PSI, además de conexiones JIC, ORFS, DIN, BSP y bridas split Code 61/62 usadas en excavadoras LiuGong, CAT, Komatsu y SANY.",
  },
  {
    qEn: "Which boroughs and neighborhoods do your mobile excavator mechanics cover?",
    qEs: "¿Qué distritos y zonas cubren sus mecánicos móviles de excavadoras?",
    aEn: "We dispatch from 97-20 102nd St, Ozone Park, Queens NY 11416 with under 45-minute average arrival across Queens (Maspeth, Jamaica, Long Island City, College Point, Flushing, Astoria) and rapid coverage across Brooklyn, the Bronx, Manhattan, Staten Island, and Long Island.",
    aEs: "Despachamos desde 97-20 102nd St, Ozone Park, Queens NY 11416 con llegada promedio menor a 45 minutos en Queens (Maspeth, Jamaica, Long Island City, College Point, Flushing, Astoria) y cobertura rápida en Brooklyn, Bronx, Manhattan, Staten Island y Long Island.",
  },
  {
    qEn: "What are your shop hours and 24/7 emergency excavator dispatch number?",
    qEs: "¿Cuál es su horario de taller y número de despacho de emergencia 24/7?",
    aEn: "Our Ozone Park facility is open Monday through Saturday from 8:00 AM to 8:00 PM, and our emergency mobile field service operates 24/7. Call or WhatsApp +1 (718) 404-2038 for immediate dispatch.",
    aEs: "Nuestro taller en Ozone Park abre de lunes a sábado de 8:00 AM a 8:00 PM, y nuestro servicio móvil de emergencia opera 24/7. Llame o escriba por WhatsApp al +1 (718) 404-2038 para despacho inmediato.",
  },
];

export default function ExcavatorRepairPage() {
  const [lang, setLang] = useState<"en" | "es">("en");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-amber-500 selection:text-slate-950 flex flex-col justify-between">
      {/* 1. TOP DISPATCH BAR */}
      <div className="bg-[#0B2545] text-white text-xs py-2 px-4 border-b border-blue-900/60">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="font-semibold text-amber-300">
              {lang === "es"
                ? "SERVICIO MÓVIL 24/7 DE EXCAVADORAS Y MAQUINARIA PESADA EN NYC"
                : "24/7 MOBILE EXCAVATOR & HEAVY EQUIPMENT FIELD SERVICE IN NYC"}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline text-slate-300">
              📍 97-20 102nd St, Ozone Park, Queens NY
            </span>
            <a
              href="tel:+17184042038"
              className="font-bold text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1.5"
            >
              <Phone className="h-3 w-3" /> +1 (718) 404-2038
            </a>
          </div>
        </div>
      </div>

      {/* 2. CORPORATE HEADER (Identical 4-item navigation for clean UX) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/logo/logo.webp"
              alt="Willy Fast Solutions Corp Logo"
              width={44}
              height={44}
              className="h-11 w-auto object-contain"
            />
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight text-[#0B2545] leading-none">
                WILLY FAST SOLUTIONS
              </span>
              <span className="text-[10px] font-bold text-amber-600 tracking-wider uppercase mt-1">
                Heavy Machinery &amp; Hydraulic Division
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700">
            <Link href="/" className="hover:text-[#0B2545] transition-colors">
              {lang === "es" ? "Inicio" : "Home"}
            </Link>
            <Link
              href="/services/"
              className="text-[#0B2545] font-bold underline decoration-amber-500 underline-offset-8"
            >
              {lang === "es" ? "Servicios" : "Services"}
            </Link>
            <Link
              href="/equipment-sales/"
              className="hover:text-[#0B2545] transition-colors"
            >
              {lang === "es" ? "Venta Equipos" : "Equipment Sales"}
            </Link>
            <Link
              href="/contact/"
              className="hover:text-[#0B2545] transition-colors"
            >
              {lang === "es" ? "Contacto & Horarios" : "Map & Hours"}
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === "en" ? "es" : "en")}
              className="inline-flex items-center px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-100 text-xs font-bold text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              {lang === "en" ? "🇺🇸 EN" : "🇪🇸 ES"}
            </button>
            <a
              href="tel:+17184042038"
              className="inline-flex items-center justify-center h-10 px-4 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition-all shadow-sm gap-2"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>(718) 404-2038</span>
            </a>
          </div>
        </div>
      </header>

      {/* 3. HERO BANNER */}
      <section className="bg-gradient-to-b from-slate-100 via-white to-slate-50 py-12 md:py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 bg-white px-3 py-1 rounded-full border border-slate-200">
                <Link href="/" className="hover:underline">
                  Home
                </Link>
                <span>/</span>
                <Link href="/services/" className="hover:underline">
                  Services
                </Link>
                <span>/</span>
                <span className="text-[#0B2545]">Excavator Repair</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B2545] tracking-tight leading-[1.15]">
                {lang === "es"
                  ? "Reparación Móvil de Excavadoras y Retroexcavadoras en Queens, NY"
                  : "Mobile Excavator & Backhoe Repair in Queens & Metro NY"}
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl">
                {lang === "es"
                  ? "Despacho rápido en obra desde Ozone Park para excavadoras LiuGong, Caterpillar (CAT), Komatsu y SANY. Prensado de mangueras hidráulicas hasta 6,000 PSI, reconstrucción de cilindros de pluma y balde, tensión de orugas y diagnóstico diésel sin costos de cama baja."
                  : "Rapid on-site heavy equipment mechanics dispatched directly from Ozone Park, Queens for LiuGong, Caterpillar (CAT), Komatsu, and SANY excavators, backhoes, and skid steers. 6,000 PSI hydraulic hose crimping, boom & bucket cylinder rebuilds, track tensioning, and diesel diagnostics right at your job site."}
              </p>

              {/* Brand Badge Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {["LiuGong", "Caterpillar (CAT)", "Komatsu", "SANY"].map(
                  (brand) => (
                    <span
                      key={brand}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0B2545] text-white text-xs font-bold shadow-xs"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-amber-400" />
                      {brand}
                    </span>
                  )
                )}
              </div>

              {/* Action CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="tel:+17184042038"
                  className="inline-flex items-center justify-center h-12 px-6 rounded-lg bg-amber-500 text-slate-950 font-black text-sm hover:bg-amber-400 transition-all shadow-md gap-2"
                >
                  <Phone className="h-4 w-4" />
                  <span>
                    {lang === "es"
                      ? "Despacho 24/7: (718) 404-2038"
                      : "24/7 Job-Site Dispatch: (718) 404-2038"}
                  </span>
                </a>
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center h-12 px-5 rounded-lg bg-[#0B2545] text-white font-bold text-sm hover:bg-[#133b68] transition-all gap-2"
                >
                  <span>
                    {lang === "es"
                      ? "Solicitar Técnico en Obra"
                      : "Request On-Site Quote"}
                  </span>
                  <ArrowRight className="h-4 w-4 text-amber-400" />
                </Link>
                <a
                  href="https://wa.me/17184042038?text=Hello%20Willy%20Fast%20Solutions,%20I%20need%20mobile%20excavator%20repair%20in%20Queens%20NY"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center h-12 px-4 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-800 font-bold text-sm hover:bg-emerald-100 transition-all gap-2"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Hero Showcase Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
                <div className="bg-[#0B2545] text-white px-5 py-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-amber-400" />
                    <span className="font-bold text-xs tracking-wide uppercase">
                      {lang === "es"
                        ? "Unidad Móvil de Obra • NYC"
                        : "On-Site Heavy Field Van • NYC"}
                    </span>
                  </div>
                  <span className="text-[10px] font-black bg-amber-500 text-slate-950 px-2 py-0.5 rounded uppercase">
                    6,000 PSI
                  </span>
                </div>
                <div className="p-6 bg-slate-50 grid grid-cols-2 gap-4 items-center">
                  <div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-col items-center">
                    <img
                      src="/images/excavator.webp"
                      alt="LiuGong, CAT, Komatsu and SANY Excavator Repair Queens NY"
                      className="h-32 w-full object-contain"
                    />
                    <span className="text-[11px] font-bold text-[#0B2545] mt-2 text-center">
                      Excavators &amp; Backhoes
                    </span>
                  </div>
                  <div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-col items-center">
                    <img
                      src="/images/skid_steer.webp"
                      alt="Skid Steer and Compact Loader Hydraulic Repair Queens NY"
                      className="h-32 w-full object-contain"
                    />
                    <span className="text-[11px] font-bold text-[#0B2545] mt-2 text-center">
                      Skid Steers &amp; Loaders
                    </span>
                  </div>
                </div>
                <div className="p-5 border-t border-slate-200 grid grid-cols-3 gap-3 text-center">
                  <div>
                    <div className="text-lg font-black text-[#0B2545]">
                      &lt; 45 Min
                    </div>
                    <div className="text-[10px] font-semibold text-slate-500 uppercase">
                      Queens Dispatch
                    </div>
                  </div>
                  <div>
                    <div className="text-lg font-black text-[#0B2545]">
                      Zero Haul
                    </div>
                    <div className="text-[10px] font-semibold text-slate-500 uppercase">
                      Fixed On-Site
                    </div>
                  </div>
                  <div>
                    <div className="text-lg font-black text-amber-600">
                      5.0 ★
                    </div>
                    <div className="text-[10px] font-semibold text-slate-500 uppercase">
                      21 Google Reviews
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* 4. FOUR SPECIALIZED EXCAVATOR OEM BRANDS */}
        <section id="excavator-brands" className="space-y-8">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase tracking-wider">
              <ShieldCheck className="h-4 w-4" />
              <span>
                {lang === "es"
                  ? "Marcas de Excavadoras Especializadas"
                  : "Specialized Excavator OEM Coverage"}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2545]">
              {lang === "es"
                ? "Reparación Certificada para Excavadoras LiuGong, CAT, Komatsu y SANY"
                : "Certified Field Service for LiuGong, Caterpillar (CAT), Komatsu & SANY Excavators"}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {lang === "es"
                ? "Atendemos excavadoras compactas, medianas y pesadas directamente en su obra en Queens, Brooklyn, Bronx, Manhattan y Long Island con mecánicos bilingües y prensa hidráulica a bordo."
                : "Whether your machine is down in a Queens excavation pit, Brooklyn foundation site, or Long Island yard, our mechanics carry the diagnostics, seal kits, and 6,000 PSI crimping equipment to get all four OEM lines back to work fast."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXCAVATOR_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-black text-[#0B2545]">
                      {brand.name}{" "}
                      <span className="font-bold text-slate-500 text-base">
                        {lang === "es" ? "Reparación" : "Excavator Repair"}
                      </span>
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                      {lang === "es" ? brand.tagEs : brand.tagEn}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {lang === "es" ? brand.descEs : brand.descEn}
                  </p>
                  <ul className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-700">
                    {(lang === "es" ? brand.pointsEs : brand.pointsEn).map(
                      (pt) => (
                        <li key={pt} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
                <div>
                  <a
                    href="tel:+17184042038"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2545] hover:text-amber-600 transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-amber-500" />
                    <span>
                      {lang === "es"
                        ? `Despachar técnico ${brand.name}: (718) 404-2038`
                        : `Dispatch ${brand.name} Mechanic: (718) 404-2038`}
                    </span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. CORE ON-SITE EXCAVATOR & HEAVY EQUIPMENT CAPABILITIES */}
        <section className="space-y-8">
          <div className="space-y-2 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2545]">
              {lang === "es"
                ? "Servicios Hidráulicos y Mecánicos en Obra"
                : "On-Site Excavator Hydraulic & Mechanical Capabilities"}
            </h2>
            <p className="text-sm text-slate-600">
              {lang === "es"
                ? "Equipados para resolver fugas críticas, fallas de pluma y diagnósticos diésel directamente en su proyecto."
                : "Equipped to solve critical hydraulic leaks, boom failures, and diesel breakdowns right where your machine sits."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 shadow-xs">
              <div className="h-11 w-11 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center">
                <Flame className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B2545]">
                {lang === "es"
                  ? "Mangueras de Pluma hasta 6,000 PSI"
                  : "6,000 PSI Boom & Arm Hoses"}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === "es"
                  ? "Prensado en obra de mangueras de 2, 4 y 6 espirales con bridas Code 61/62, JIC, ORFS, DIN y BSP. Cero pérdidas de tiempo desmontando y llevando muestras."
                  : "On-board van crimping for 2-wire, 4-spiral, and 6-spiral excavator lines with Code 61/62 split flanges, JIC, ORFS, DIN, and BSP fittings."}
              </p>
              <Link
                href="/hydraulic-hoses/"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0B2545] hover:underline pt-1"
              >
                <span>View 6,000 PSI Hose Specs</span>
                <ArrowRight className="h-3.5 w-3.5 text-amber-600" />
              </Link>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 shadow-xs">
              <div className="h-11 w-11 rounded-xl bg-[#0B2545] text-amber-400 flex items-center justify-center">
                <Wrench className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B2545]">
                {lang === "es"
                  ? "Cilindros de Pluma, Brazo y Balde"
                  : "Boom, Stick & Bucket Cylinders"}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === "es"
                  ? "Desmontaje, cambio completo de kits de sellos, rectificación de vástagos y pruebas de presión para cilindros de excavadoras y retroexcavadoras."
                  : "Complete hydraulic cylinder repacking, rod seal replacement, gland nut service, and pressure testing for leaking boom, stick, and bucket rams."}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 shadow-xs">
              <div className="h-11 w-11 rounded-xl bg-[#0B2545] text-amber-400 flex items-center justify-center">
                <Cog className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B2545]">
                {lang === "es"
                  ? "Orugas, Tensores y Mandos Finales"
                  : "Undercarriage & Final Drives"}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === "es"
                  ? "Reemplazo de sellos de tensor de grasa, re-encarrilado de orugas de goma y acero, cambio de rodillos y servicio a motores de traslación."
                  : "Grease track tensioner cylinder rebuilds, rubber and steel track re-installation, carrier/bottom roller replacement, and travel motor leak repair."}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 shadow-xs">
              <div className="h-11 w-11 rounded-xl bg-[#0B2545] text-amber-400 flex items-center justify-center">
                <Gauge className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B2545]">
                {lang === "es"
                  ? "Diagnóstico Diésel y Eléctrico"
                  : "Diesel Engine & Electrical Diagnostics"}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === "es"
                  ? "Solución de fallas de arranque, alternadores, bombas de combustible, radiadores, recalentamiento y sensores en motores Cummins, Yanmar, Isuzu y CAT."
                  : "Fast troubleshooting for no-starts, starters, alternators, fuel delivery, cooling systems, and wiring harnesses on Cummins, Yanmar, Isuzu, and CAT engines."}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 shadow-xs">
              <div className="h-11 w-11 rounded-xl bg-[#0B2545] text-amber-400 flex items-center justify-center">
                <Truck className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B2545]">
                {lang === "es"
                  ? "Retroexcavadoras y Skid Steers"
                  : "Backhoes & Skid Steer Loaders"}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === "es"
                  ? "Mantenimiento completo en obra para retroexcavadoras, minicargadores Bobcat/CAT y cargadores frontales, incluyendo líneas auxiliares y acoples rápidos."
                  : "Full job-site hydraulic and mechanical service for backhoe loaders and skid steers, including auxiliary hammer lines, quick couplers, and drive pumps."}
              </p>
            </div>

            <div className="bg-blue-50/70 rounded-2xl border border-blue-200 p-6 space-y-3 shadow-xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="h-11 w-11 rounded-xl bg-[#0B2545] text-blue-300 flex items-center justify-center">
                  <Cpu className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-[#0B2545]">
                  {lang === "es"
                    ? "Mantenimiento Preventivo + Control de Horómetros"
                    : "Preventive Maintenance & Fleet Telemetry"}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {lang === "es"
                    ? "Planes de servicio cada 250/500 horas en obra con alertas automáticas y registros digitales OSHA mediante nuestro portal WFS Fleet."
                    : "Scheduled 250/500-hour job-site PM kits with automated horometer tracking and digital inspection logs through our WFS Fleet software."}
                </p>
              </div>
              <Link
                href="/software/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2545] hover:underline pt-2"
              >
                <span>Explore WFS Fleet Software</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* 6. SERVICE AREA COVERAGE STRIP */}
        <section className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-8 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase tracking-wider">
                <MapPin className="h-4 w-4" />
                <span>
                  {lang === "es"
                    ? "Cobertura Móvil desde Ozone Park"
                    : "Mobile Job-Site Coverage from Ozone Park"}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#0B2545]">
                {lang === "es"
                  ? "Llegamos a Obras en Todo Queens, NYC y Long Island"
                  : "Direct Dispatch Across Queens, NYC Boroughs & Long Island"}
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-50 px-3.5 py-2 rounded-lg border border-slate-200">
              <Clock className="h-4 w-4 text-amber-600" />
              <span>Shop: Mon–Sat 8am–8pm • 24/7 Emergency Field</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {[
              "Ozone Park",
              "Maspeth",
              "Jamaica",
              "Long Island City",
              "College Point",
              "Flushing",
              "Astoria",
              "Woodside",
              "Ridgewood",
              "Brooklyn",
              "Bronx",
              "Manhattan",
              "Staten Island",
              "Nassau County / Long Island",
            ].map((area) => (
              <span
                key={area}
                className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700"
              >
                {area}, NY
              </span>
            ))}
          </div>
        </section>

        {/* 7. FAQ ACCORDION (Matches JSON-LD FAQPage 1:1) */}
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2545]">
              {lang === "es"
                ? "Preguntas Frecuentes — Reparación de Excavadoras en Queens"
                : "Frequently Asked Questions — Excavator Repair in Queens NY"}
            </h2>
            <p className="text-sm text-slate-600">
              {lang === "es"
                ? "Respuestas rápidas sobre servicio móvil en obra, marcas soportadas y mangueras de 6,000 PSI."
                : "Quick answers on mobile job-site dispatch, OEM brands serviced, and 6,000 PSI hydraulic hoses."}
            </p>
          </div>

          <div className="space-y-3">
            {EXCAVATOR_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.qEn}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="font-bold text-sm text-[#0B2545]">
                      {lang === "es" ? item.qEs : item.qEn}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {lang === "es" ? item.aEs : item.aEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 8. BOTTOM CTA BAR */}
        <div className="rounded-2xl bg-[#0B2545] text-white p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-black">
              {lang === "es"
                ? "¿Excavadora detenida en obra hoy?"
                : "Excavator Down on Your Queens or NYC Job Site?"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              {lang === "es"
                ? "Tenga a mano el modelo (LiuGong, CAT, Komatsu o SANY) y el síntoma o código de error. Despachamos nuestra van móvil desde Ozone Park con prensa de 6,000 PSI."
                : "Have your model (LiuGong, CAT, Komatsu, or SANY) and symptom ready. We dispatch our mobile service van from Ozone Park with on-board 6,000 PSI hose crimping."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="tel:+17184042038"
              className="h-11 px-5 rounded-lg bg-amber-500 text-slate-950 font-black text-xs hover:bg-amber-400 flex items-center gap-2"
            >
              <Phone className="h-4 w-4" />
              <span>(718) 404-2038</span>
            </a>
            <Link
              href="/services/"
              className="h-11 px-5 rounded-lg bg-white/10 border border-white/20 text-white font-bold text-xs hover:bg-white/20 flex items-center gap-2"
            >
              <span>All Commercial Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>

      {/* 9. FOOTER */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            © 2026 Willy Fast Solutions Corp. 97-20 102nd St, Ozone Park, Queens NY 11416.
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/services/" className="hover:text-white transition-colors">
              Services
            </Link>
            <Link
              href="/hydraulic-hoses/"
              className="hover:text-white transition-colors"
            >
              Hydraulic Hoses
            </Link>
            <Link
              href="/excavator-repair/"
              className="text-amber-400 font-semibold hover:text-amber-300 transition-colors"
            >
              Excavator Repair
            </Link>
            <Link
              href="/equipment-sales/"
              className="hover:text-white transition-colors"
            >
              Equipment
            </Link>
            <Link href="/contact/" className="hover:text-white transition-colors">
              Map &amp; Hours
            </Link>
            <Link href="/software/" className="hover:text-white transition-colors">
              Software
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
