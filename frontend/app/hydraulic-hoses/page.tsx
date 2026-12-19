"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Flame,
  Wrench,
  ShieldCheck,
  Phone,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  Clock,
  MapPin,
  Gauge,
  Truck,
  ChevronDown,
  AlertCircle,
  Layers,
} from "lucide-react";

const HOSE_SPECS = [
  {
    code: "SAE 100R2 / R16",
    titleEn: "2-Wire Braided Hydraulic Hoses",
    titleEs: "Mangueras Trenzadas de 2 Alambres",
    psi: "Up to 4,000 PSI",
    descEn:
      "Ideal for warehouse forklift mast lift, tilt, sideshift, and steering lines, pallet stackers, scissor lifts, and box-truck liftgates.",
    descEs:
      "Ideales para líneas de mástil, inclinación, desplazador lateral y dirección de montacargas, apiladores, elevadores de tijera y rampas hidráulicas.",
    pointsEn: [
      "1/4\" to 1\" ID stocked on mobile van",
      "Tight bend radius for forklift masts",
      "Abrasion-resistant outer cover",
    ],
    pointsEs: [
      "Diámetros de 1/4\" a 1\" en la van móvil",
      "Radio de curvatura compacto para mástiles",
      "Cubierta exterior resistente a la abrasión",
    ],
  },
  {
    code: "SAE 100R12 / 4SP",
    titleEn: "4-Spiral High-Pressure Hoses",
    titleEs: "Mangueras de 4 Espirales Alta Presión",
    psi: "Up to 5,000 PSI",
    descEn:
      "Built for continuous hydraulic impulse cycles on skid steers, backhoe loaders, auxiliary hydraulic breakers, and medium excavators.",
    descEs:
      "Diseñadas para pulsos hidráulicos continuos en minicargadores skid steer, retroexcavadoras, martillos auxiliares y excavadoras medianas.",
    pointsEn: [
      "High-impulse 4-wire spiral reinforcement",
      "JIC, ORFS, DIN & BSP heavy-series ends",
      "Cut, cleaned, crimped & tested on-site",
    ],
    pointsEs: [
      "Refuerzo de 4 espirales de alto impulso",
      "Terminales JIC, ORFS, DIN y BSP serie pesada",
      "Corte, limpieza, prensado y prueba en sitio",
    ],
  },
  {
    code: "SAE 100R13 / R15",
    titleEn: "6-Spiral Ultra-High-Pressure Hoses",
    titleEs: "Mangueras de 6 Espirales Ultra Presión",
    psi: "Up to 6,000 PSI",
    descEn:
      "Heavy-duty main pump, boom, stick, and bucket lines for full-size LiuGong, Caterpillar (CAT), Komatsu, and SANY excavators and industrial presses.",
    descEs:
      "Líneas principales de bomba, pluma, brazo y balde para excavadoras pesadas LiuGong, Caterpillar (CAT), Komatsu y SANY y prensas industriales.",
    pointsEn: [
      "Rated up to 6,000 PSI working pressure",
      "SAE Code 61 & Code 62 split flanges",
      "Protective nylon & spiral guard sleeves",
    ],
    pointsEs: [
      "Presión de trabajo hasta 6,000 PSI",
      "Bridas split SAE Code 61 y Code 62",
      "Fundas protectoras de nylon y espiral",
    ],
  },
];

const FITTING_TYPES = [
  { name: "JIC 37° Flare", detail: "Straight, 45° & 90° Male/Female" },
  { name: "ORFS Flat-Face", detail: "O-Ring Face Seal (Zero-Leak High PSI)" },
  { name: "SAE Code 61 & 62", detail: "Split-Flange Heavy Excavator Heads" },
  { name: "DIN Metric (L / S)", detail: "Light & Heavy European Series (Linde)" },
  { name: "BSP / BSPP / BSPT", detail: "British Standard Parallel & Tapered" },
  { name: "JIS Metric", detail: "Japanese OEM (Toyota, Komatsu, Nissan)" },
  { name: "NPTF Pipe", detail: "Rigid & Swivel Industrial Pipe Threads" },
  { name: "Quick Disconnects", detail: "Flat-Face Skid Steer & Auxiliary Couplers" },
];

const HOSE_FAQS = [
  {
    qEn: "How fast can your mobile hydraulic hose van reach Queens or Brooklyn job sites?",
    qEs: "¿Qué tan rápido llega la van móvil de mangueras hidráulicas en Queens o Brooklyn?",
    aEn: "We dispatch fully stocked mobile hydraulic hose vans directly from 97-20 102nd St, Ozone Park, Queens NY 11416 with an average arrival time under 45 minutes across Queens (Maspeth, Jamaica, Long Island City, JFK Cargo, College Point, Flushing) and rapid 24/7 coverage across Brooklyn, the Bronx, Manhattan, Staten Island, and Long Island.",
    aEs: "Despachamos vans móviles equipadas directamente desde 97-20 102nd St, Ozone Park, Queens NY 11416 con llegada promedio menor a 45 minutos en Queens (Maspeth, Jamaica, Long Island City, JFK Cargo, College Point, Flushing) y cobertura rápida 24/7 en Brooklyn, Bronx, Manhattan, Staten Island y Long Island.",
  },
  {
    qEn: "What hydraulic hose pressures and fittings do you carry on-board?",
    qEs: "¿Qué presiones de mangueras y tipos de acoples llevan en la unidad móvil?",
    aEn: "Our mobile vans carry 2-wire braided (R2/R16), 4-spiral (R12/4SP), and 6-spiral (R13/R15) hydraulic hoses rated up to 6,000 PSI, along with JIC 37-degree, ORFS flat-face, NPTF, DIN metric, BSP/BSPP, JIS, and SAE Code 61/62 split-flange fittings.",
    aEs: "Nuestras unidades móviles llevan mangueras de 2 alambres (R2/R16), 4 espirales (R12/4SP) y 6 espirales (R13/R15) hasta 6,000 PSI, junto con acoples JIC 37°, ORFS cara plana, NPTF, DIN métrico, BSP/BSPP, JIS y bridas split SAE Code 61/62.",
  },
  {
    qEn: "Do you replace blown hoses on-site for both forklifts and heavy excavators?",
    qEs: "¿Reemplazan mangueras reventadas en sitio tanto para montacargas como para excavadoras?",
    aEn: "Yes. We cut, match, crimp, install, bleed, and pressure-test hydraulic hoses right on your machine — including forklift mast, tilt, and sideshift hoses (Toyota, Doosan, Yale, Hyster, Linde, Hangcha, Heli, LiuGong, Mitsubishi, Nissan, Shantui) and excavator/backhoe boom, stick, bucket, and auxiliary lines (LiuGong, CAT, Komatsu, SANY).",
    aEs: "Sí. Cortamos, igualamos, prensamos, instalamos, purgamos y probamos a presión las mangueras directo en su máquina, tanto para mástiles e inclinación de montacargas como para pluma, brazo, balde y líneas auxiliares de excavadoras y retroexcavadoras.",
  },
  {
    qEn: "Can I also bring a blown hydraulic hose to your Ozone Park shop while I wait?",
    qEs: "¿También puedo llevar una manguera reventada al taller en Ozone Park mientras espero?",
    aEn: "Yes. Counter hose fabrication is available Monday through Saturday from 8:00 AM to 8:00 PM at our Ozone Park depot (97-20 102nd St, Queens NY 11416), and mobile emergency hose dispatch runs 24/7. Call +1 (718) 404-2038 before heading over.",
    aEs: "Sí. Fabricamos mangueras en mostrador de lunes a sábado de 8:00 AM a 8:00 PM en nuestro taller de Ozone Park (97-20 102nd St, Queens NY 11416), y el despacho móvil de emergencia opera 24/7. Llame al +1 (718) 404-2038 antes de pasar.",
  },
  {
    qEn: "Do you service passenger cars, brake lines, or car tires?",
    qEs: "¿Atienden carros particulares, mangueras de frenos de autos o llantas de carros?",
    aEn: "No. Willy Fast Solutions Corp is exclusively a commercial and industrial material handling and heavy equipment service provider. We specialize in commercial hydraulic hoses up to 6,000 PSI, forklift repair, excavator/backhoe hydraulics, pallet jacks, and solid/cushion forklift tire pressing — we do not service passenger cars or automobile tires.",
    aEs: "No. Willy Fast Solutions Corp atiende exclusivamente maquinaria industrial, comercial y manejo de materiales. Nos especializamos en mangueras hidráulicas hasta 6,000 PSI, montacargas, excavadoras/retroexcavadoras, pallet jacks y prensado de llantas sólidas para montacargas; no atendemos carros particulares ni llantas automotrices.",
  },
];

export default function HydraulicHosesPage() {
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
                ? "PRENSADO MÓVIL DE MANGUERAS HIDRÁULICAS 24/7 HASTA 6,000 PSI EN NYC"
                : "24/7 MOBILE HYDRAULIC HOSE CRIMPING UP TO 6,000 PSI IN NYC"}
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

      {/* 2. CORPORATE HEADER */}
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
                Mobile 6,000 PSI Hydraulic Hose Division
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
                <span className="text-[#0B2545]">Mobile Hydraulic Hoses</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B2545] tracking-tight leading-[1.15]">
                {lang === "es"
                  ? "Reparación y Prensado Móvil de Mangueras Hidráulicas 6,000 PSI en Queens, NY"
                  : "24/7 Mobile Hydraulic Hose Repair & 6,000 PSI Crimping in Queens, NY"}
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl">
                {lang === "es"
                  ? "¿Manguera hidráulica reventada en bodega u obra? Nuestra van taller sale desde Ozone Park con prensa hidráulica a bordo para cortar, igualar y prensar mangueras de 2, 4 y 6 espirales hasta 6,000 PSI directamente en su montacargas, excavadora, retroexcavadora o equipo industrial."
                  : "Blown hydraulic line shutting down your warehouse or construction site? Our mobile crimping vans dispatch from Ozone Park in under 45 minutes across Queens to remove, custom-crimp, and pressure-test 2-wire, 4-spiral, and 6-spiral hoses up to 6,000 PSI right on your forklift, excavator, or heavy equipment."}
              </p>

              {/* Spec Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {[
                  "Up to 6,000 PSI",
                  "JIC • ORFS • DIN • BSP",
                  "Code 61 & 62 Flanges",
                  "On-Site & Walk-In Counter",
                ].map((spec) => (
                  <span
                    key={spec}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0B2545] text-white text-xs font-bold shadow-xs"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-amber-400" />
                    {spec}
                  </span>
                ))}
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
                      ? "Despacho Móvil 24/7: (718) 404-2038"
                      : "Dispatch Hose Van: (718) 404-2038"}
                  </span>
                </a>
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center h-12 px-5 rounded-lg bg-[#0B2545] text-white font-bold text-sm hover:bg-[#133b68] transition-all gap-2"
                >
                  <span>
                    {lang === "es"
                      ? "Solicitar Cotización"
                      : "Request Mobile Hose Press"}
                  </span>
                  <ArrowRight className="h-4 w-4 text-amber-400" />
                </Link>
                <a
                  href="https://wa.me/17184042038?text=Hello%20Willy%20Fast%20Solutions,%20I%20need%20mobile%20hydraulic%20hose%20repair%20in%20Queens%20NY"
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
                    <Flame className="h-4 w-4 text-amber-400" />
                    <span className="font-bold text-xs tracking-wide uppercase">
                      {lang === "es"
                        ? "Prensa Hidráulica Móvil • Queens NY"
                        : "On-Board Mobile Hose Press • Queens NY"}
                    </span>
                  </div>
                  <span className="text-[10px] font-black bg-amber-500 text-slate-950 px-2 py-0.5 rounded uppercase">
                    6,000 PSI
                  </span>
                </div>
                <div className="p-6 bg-slate-50 grid grid-cols-2 gap-4 items-center">
                  <div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-col items-center">
                    <img
                      src="/images/forklift.webp"
                      alt="Forklift Mast and Hydraulic Hose Replacement Queens NY"
                      className="h-32 w-full object-contain"
                    />
                    <span className="text-[11px] font-bold text-[#0B2545] mt-2 text-center">
                      Warehouse Forklifts
                    </span>
                  </div>
                  <div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-col items-center">
                    <img
                      src="/images/excavator.webp"
                      alt="Excavator and Backhoe 6000 PSI Boom Hose Repair Queens NY"
                      className="h-32 w-full object-contain"
                    />
                    <span className="text-[11px] font-bold text-[#0B2545] mt-2 text-center">
                      Excavators &amp; Backhoes
                    </span>
                  </div>
                </div>
                <div className="p-5 border-t border-slate-200 grid grid-cols-3 gap-3 text-center">
                  <div>
                    <div className="text-lg font-black text-[#0B2545]">
                      &lt; 45 Min
                    </div>
                    <div className="text-[10px] font-semibold text-slate-500 uppercase">
                      Queens ETA
                    </div>
                  </div>
                  <div>
                    <div className="text-lg font-black text-[#0B2545]">
                      2/4/6 Wire
                    </div>
                    <div className="text-[10px] font-semibold text-slate-500 uppercase">
                      In-Van Stock
                    </div>
                  </div>
                  <div>
                    <div className="text-lg font-black text-amber-600">
                      5.0 ★
                    </div>
                    <div className="text-[10px] font-semibold text-slate-500 uppercase">
                      21 Reviews
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* 4. HOSE PRESSURE RATINGS & SPECS */}
        <section className="space-y-8">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase tracking-wider">
              <Gauge className="h-4 w-4" />
              <span>
                {lang === "es"
                  ? "Especificaciones de Mangueras en Stock"
                  : "On-Board Hydraulic Hose Specifications"}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2545]">
              {lang === "es"
                ? "Mangueras de 2, 4 y 6 Espirales Prensadas al Instante"
                : "2-Wire, 4-Spiral & 6-Spiral Hoses Crimped Right at Your Site"}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {lang === "es"
                ? "Evite desarmar su máquina y perder medio día buscando muestras en mostradores. Llegamos a su bodega u obra, fabricamos la manguera a la medida exacta, instalamos, purgamos y probamos presión."
                : "Skip pulling hoses and losing half a shift driving to parts counters. Our mobile technicians remove the blown assembly, cut and crimp an exact OEM-spec replacement inside our service van, reinstall, and test under full working pressure."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOSE_SPECS.map((spec) => (
              <div
                key={spec.code}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#0B2545] text-amber-400">
                      {spec.code}
                    </span>
                    <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                      {spec.psi}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-[#0B2545]">
                    {lang === "es" ? spec.titleEs : spec.titleEn}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {lang === "es" ? spec.descEs : spec.descEn}
                  </p>
                  <ul className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-700">
                    {(lang === "es" ? spec.pointsEs : spec.pointsEn).map(
                      (pt) => (
                        <li key={pt} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
                <a
                  href="tel:+17184042038"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2545] hover:text-amber-600 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-amber-500" />
                  <span>Call Hose Dispatch: (718) 404-2038</span>
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* 5. COMPLETE FITTING & ADAPTER INVENTORY MATRIX */}
        <section className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-9 shadow-xs space-y-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase tracking-wider">
              <Layers className="h-4 w-4" />
              <span>
                {lang === "es"
                  ? "Acoples y Conexiones en Inventario"
                  : "Complete Industrial Fitting & Adapter Stock"}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2545]">
              {lang === "es"
                ? "Conexiones Americanas, Europeas y Japonesas a Bordo"
                : "American, European & Japanese Hydraulic Fittings On-Board"}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FITTING_TYPES.map((fit) => (
              <div
                key={fit.name}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1"
              >
                <div className="font-black text-sm text-[#0B2545]">
                  {fit.name}
                </div>
                <div className="text-xs text-slate-600">{fit.detail}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. COMMERCIAL EQUIPMENT SERVED + CLEAR INDUSTRIAL-ONLY NOTICE */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2545]">
              {lang === "es"
                ? "Maquinaria Comercial e Industrial que Atendemos"
                : "Commercial & Heavy Machinery We Re-Hose On-Site"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 shadow-xs flex flex-col justify-between">
              <div className="space-y-2">
                <div className="h-10 w-10 rounded-lg bg-[#0B2545] text-amber-400 flex items-center justify-center">
                  <Wrench className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-base text-[#0B2545]">
                  Warehouse Forklifts
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Mast lift, tilt, sideshift &amp; steering hoses for Doosan, Yale,
                  Hyster, Linde, Shantui, Hangcha, Heli, LiuGong, Mitsubishi,
                  Toyota &amp; Nissan forklifts.
                </p>
              </div>
              <Link
                href="/services/"
                className="text-xs font-bold text-[#0B2545] hover:underline inline-flex items-center gap-1"
              >
                <span>Forklift Services</span>
                <ArrowRight className="h-3.5 w-3.5 text-amber-600" />
              </Link>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 shadow-xs flex flex-col justify-between">
              <div className="space-y-2">
                <div className="h-10 w-10 rounded-lg bg-[#0B2545] text-amber-400 flex items-center justify-center">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-base text-[#0B2545]">
                  Excavators &amp; Backhoes
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  High-pressure 4 &amp; 6-spiral boom, stick, bucket &amp; breaker
                  hoses for LiuGong, Caterpillar (CAT), Komatsu &amp; SANY
                  machines.
                </p>
              </div>
              <Link
                href="/excavator-repair/"
                className="text-xs font-bold text-[#0B2545] hover:underline inline-flex items-center gap-1"
              >
                <span>Excavator Repair</span>
                <ArrowRight className="h-3.5 w-3.5 text-amber-600" />
              </Link>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 shadow-xs">
              <div className="h-10 w-10 rounded-lg bg-[#0B2545] text-amber-400 flex items-center justify-center">
                <Truck className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-base text-[#0B2545]">
                Skid Steers &amp; Loaders
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Auxiliary attachment lines, flat-face quick couplers, drive motor
                hoses, and boom cylinders for Bobcat, CAT, and compact loaders.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 shadow-xs">
              <div className="h-10 w-10 rounded-lg bg-[#0B2545] text-amber-400 flex items-center justify-center">
                <Flame className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-base text-[#0B2545]">
                Liftgates, Compactors &amp; Dump Beds
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Commercial box-truck hydraulic liftgates, refuse compactors, dump
                truck hoist lines, roll-off hook-lifts, and warehouse dock
                levelers.
              </p>
            </div>
          </div>

          {/* Explicit Industrial-Only Notice (Prevents Passenger Car Confusion) */}
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-5 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-amber-950 leading-relaxed">
              <span className="font-black">
                {lang === "es"
                  ? "Solo Maquinaria Comercial e Industrial: "
                  : "Commercial & Industrial Equipment Only: "}
              </span>
              {lang === "es"
                ? "Willy Fast Solutions Corp atiende exclusivamente montacargas, excavadoras, retroexcavadoras, equipos hidráulicos comerciales y prensado de llantas sólidas para montacargas. No reparamos carros particulares ni llantas automotrices."
                : "Willy Fast Solutions Corp exclusively services commercial forklifts, excavators, backhoes, industrial hydraulic systems, and solid/cushion forklift tire pressing. We do not service passenger cars, auto brake lines, or automobile tires."}
            </div>
          </div>
        </section>

        {/* 7. SERVICE AREA COVERAGE STRIP */}
        <section className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-8 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase tracking-wider">
                <MapPin className="h-4 w-4" />
                <span>
                  {lang === "es"
                    ? "Cobertura Móvil desde Ozone Park"
                    : "Rapid Mobile Coverage from Ozone Park"}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#0B2545]">
                {lang === "es"
                  ? "Prensado en Sitio en Queens, Brooklyn, Bronx, Manhattan y Long Island"
                  : "On-Site Hydraulic Hose Dispatch Across Queens, NYC & Long Island"}
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-50 px-3.5 py-2 rounded-lg border border-slate-200">
              <Clock className="h-4 w-4 text-amber-600" />
              <span>Counter: Mon–Sat 8am–8pm • 24/7 Mobile Van</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {[
              "Ozone Park",
              "Maspeth",
              "Jamaica / JFK Cargo",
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
              "Long Island",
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

        {/* 8. FAQ ACCORDION */}
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2545]">
              {lang === "es"
                ? "Preguntas Frecuentes — Mangueras Hidráulicas en Queens"
                : "Frequently Asked Questions — Mobile Hydraulic Hose Repair Queens NY"}
            </h2>
            <p className="text-sm text-slate-600">
              {lang === "es"
                ? "Respuestas rápidas sobre tiempos de llegada, presiones de 6,000 PSI y atención en mostrador."
                : "Quick answers on arrival times, 6,000 PSI fittings, walk-in counter service, and equipment covered."}
            </p>
          </div>

          <div className="space-y-3">
            {HOSE_FAQS.map((item, idx) => {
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

        {/* 9. BOTTOM CTA BAR */}
        <div className="rounded-2xl bg-[#0B2545] text-white p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-black">
              {lang === "es"
                ? "¿Manguera reventada hoy en Queens o Brooklyn?"
                : "Blown Hydraulic Line Holding Up Your Crew Today?"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              {lang === "es"
                ? "Indíquenos el equipo (montacargas, excavadora, retroexcavadora o rampa) y su dirección. Despachamos nuestra unidad móvil de prensado 6,000 PSI desde Ozone Park."
                : "Tell us your equipment type and job-site address. Our mobile 6,000 PSI crimping van dispatches immediately from Ozone Park, Queens."}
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

      {/* 10. FOOTER */}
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
              className="text-amber-400 font-semibold hover:text-amber-300 transition-colors"
            >
              Hydraulic Hoses
            </Link>
            <Link
              href="/excavator-repair/"
              className="hover:text-white transition-colors"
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
