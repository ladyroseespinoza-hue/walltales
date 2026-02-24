import { useState, useEffect, useRef, useCallback } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, Legend, AreaChart, Area,
  RadarChart, Radar, PolarGrid, PolarAngleAxis
} from "recharts";

// ─── canvas-confetti via CDN ───────────────────────────────────────────────
const loadConfetti = () =>
  new Promise((resolve) => {
    if (window.confetti) return resolve(window.confetti);
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.2/dist/confetti.browser.min.js";
    s.onload = () => resolve(window.confetti);
    document.head.appendChild(s);
  });

// ─── framer-motion via CDN (lightweight wrapper) ───────────────────────────
// We'll use CSS transitions + JS for animations since framer-motion isn't pre-bundled

// ─── COLOR PALETTE ─────────────────────────────────────────────────────────
const WINE = "#9f1239";      // rose-800
const GOLD = "#f59e0b";      // amber-500
const CREAM = "#fafaf9";     // stone-50
const DARK = "#111827";      // gray-900
const GOLD_LIGHT = "#fcd34d";

// ─── DATA ──────────────────────────────────────────────────────────────────
const viewsData = [
  { mes: "M1", vistas: 1200 }, { mes: "M2", vistas: 3400 },
  { mes: "M3", vistas: 6800 }, { mes: "M4", vistas: 10000 },
];
const whatsappData = [
  { name: "Conversión WA", value: 15 },
  { name: "Resto", value: 85 },
];
const unboxingData = [
  { cat: "Anime", pct: 22 }, { cat: "Series", pct: 18 },
  { cat: "Retro", pct: 25 }, { cat: "Otro", pct: 35 },
];
const fandomsData = [
  { fandom: "Anime", fans: 4200 }, { fandom: "Cine", fans: 3100 },
  { fandom: "Gaming", fans: 2800 }, { fandom: "Música", fans: 1900 },
];
const b2bData = [
  { mes: "M5", ventas: 3200 }, { mes: "M7", ventas: 5100 },
  { mes: "M9", ventas: 7800 }, { mes: "M12", ventas: 12000 },
];
const peruData = [
  { ciudad: "Lima", envios: 1200 }, { ciudad: "Arequipa", envios: 340 },
  { ciudad: "Trujillo", envios: 280 }, { ciudad: "Cusco", envios: 210 },
  { ciudad: "Piura", envios: 190 },
];
const logisticaData = [
  { mes: "A2M1", tiempo: 7 }, { mes: "A2M4", tiempo: 5 },
  { mes: "A2M8", tiempo: 3.5 }, { mes: "A2M12", tiempo: 2 },
];
const appData = [
  { name: "Usuarios", value: 8500 }, { name: "Pedidos/mes", value: 3200 },
  { name: "Reviews", value: 1100 }, { name: "Wishlist", value: 4700 },
];
const npsData = [
  { mes: "Q1", nps: 42 }, { mes: "Q2", nps: 55 },
  { mes: "Q3", nps: 67 }, { mes: "Q4", nps: 78 },
];
const marketData = [
  { seg: "Coleccionistas", share: 38 }, { seg: "Regalos", share: 27 },
  { seg: "Decoración", share: 21 }, { seg: "Otros", share: 14 },
];
const brandData = [
  { mes: "A4Q1", menciones: 1200 }, { mes: "A4Q2", menciones: 2100 },
  { mes: "A4Q3", menciones: 3800 }, { mes: "A4Q4", menciones: 5500 },
];
const revenueData = [
  { year: "Año 1", ingreso: 120000 }, { year: "Año 2", ingreso: 280000 },
  { year: "Año 3", ingreso: 520000 }, { year: "Año 4", ingreso: 890000 },
  { year: "Año 5", ingreso: 1500000 },
];
const ticketData = [
  { tier: "Básico", avg: 45 }, { tier: "Premium", avg: 120 },
  { tier: "Collector", avg: 280 }, { tier: "Ultimate", avg: 650 },
];
const latamData = [
  { pais: "Perú", envios: 4200 }, { pais: "Chile", envios: 880 },
  { pais: "Colombia", envios: 720 }, { pais: "México", envios: 310 },
];

// ─── LEVELS DEFINITION ─────────────────────────────────────────────────────
const LEVELS = [
  {
    id: 1,
    title: "NIVEL 1: VALIDACIÓN",
    subtitle: "Meses 1–4 · Probar que el modelo funciona",
    emoji: "🌱",
    color: WINE,
    objectives: [
      {
        id: "1a",
        text: "Alcanzar 10,000 vistas mensuales en redes sociales",
        chart: "line",
        chartData: viewsData,
        chartTitle: "Vistas Mensuales (Meta: 10K)",
        xKey: "mes", yKey: "vistas",
      },
      {
        id: "1b",
        text: "Lograr 15% de conversión a WhatsApp desde contenido orgánico",
        chart: "pie",
        chartData: whatsappData,
        chartTitle: "Tasa de Conversión WhatsApp",
        xKey: "name", yKey: "value",
      },
      {
        id: "1c",
        text: "Que el 20% de pedidos incluyan unboxings compartidos en redes",
        chart: "bar",
        chartData: unboxingData,
        chartTitle: "% Unboxings por Categoría",
        xKey: "cat", yKey: "pct",
      },
    ],
  },
  {
    id: 2,
    title: "NIVEL 2: CONSOLIDACIÓN",
    subtitle: "Meses 5–12 · Construir la comunidad",
    emoji: "🏗️",
    color: "#b45309",
    objectives: [
      {
        id: "2a",
        text: "Expandir a 4 nuevos fandoms (anime, cine, gaming, música)",
        chart: "bar",
        chartData: fandomsData,
        chartTitle: "Fans por Fandom",
        xKey: "fandom", yKey: "fans",
      },
      {
        id: "2b",
        text: "Cerrar 3 alianzas B2B con tiendas físicas o marketplaces",
        chart: "line",
        chartData: b2bData,
        chartTitle: "Ventas B2B Acumuladas (S/.)",
        xKey: "mes", yKey: "ventas",
      },
      {
        id: "2c",
        text: "Lanzar programa de suscripción mensual Walltales Box",
        chart: "bar",
        chartData: [
          { mes: "M5", subs: 80 }, { mes: "M7", subs: 210 },
          { mes: "M9", subs: 390 }, { mes: "M12", subs: 600 },
        ],
        chartTitle: "Suscriptores Walltales Box",
        xKey: "mes", yKey: "subs",
      },
      {
        id: "2d",
        text: "Alcanzar ticket promedio de S/.85 por pedido",
        chart: "line",
        chartData: [
          { mes: "M5", ticket: 52 }, { mes: "M7", ticket: 65 },
          { mes: "M9", ticket: 74 }, { mes: "M12", ticket: 85 },
        ],
        chartTitle: "Evolución Ticket Promedio (S/.)",
        xKey: "mes", yKey: "ticket",
      },
    ],
  },
  {
    id: 3,
    title: "NIVEL 3: EXPANSIÓN",
    subtitle: "Año 2 · Conquistar todo el Perú",
    emoji: "🗺️",
    color: "#0f766e",
    objectives: [
      {
        id: "3a",
        text: "Envíos a las 5 principales ciudades del Perú",
        chart: "bar",
        chartData: peruData,
        chartTitle: "Envíos por Ciudad",
        xKey: "ciudad", yKey: "envios",
      },
      {
        id: "3b",
        text: "Reducir tiempo promedio de entrega a 2 días hábiles",
        chart: "line",
        chartData: logisticaData,
        chartTitle: "Tiempo de Entrega (días)",
        xKey: "mes", yKey: "tiempo",
      },
      {
        id: "3c",
        text: "Lanzar colecciones exclusivas por región cultural",
        chart: "pie",
        chartData: [
          { name: "Costa", value: 45 }, { name: "Sierra", value: 30 },
          { name: "Selva", value: 25 },
        ],
        chartTitle: "Demanda por Región",
        xKey: "name", yKey: "value",
      },
      {
        id: "3d",
        text: "Superar S/.280,000 en ingresos anuales",
        chart: "area",
        chartData: [
          { mes: "A2M3", ing: 45000 }, { mes: "A2M6", ing: 110000 },
          { mes: "A2M9", ing: 198000 }, { mes: "A2M12", ing: 280000 },
        ],
        chartTitle: "Ingresos Año 2 (S/.)",
        xKey: "mes", yKey: "ing",
      },
    ],
  },
  {
    id: 4,
    title: "NIVEL 4: AUTOMATIZACIÓN",
    subtitle: "Año 3 · La App Web de Walltales",
    emoji: "⚙️",
    color: "#1d4ed8",
    objectives: [
      {
        id: "4a",
        text: "Lanzar App Web con catálogo interactivo y carrito de compras",
        chart: "bar",
        chartData: appData,
        chartTitle: "Métricas de la App al Lanzar",
        xKey: "name", yKey: "value",
      },
      {
        id: "4b",
        text: "Automatizar el 70% del proceso de pedidos con CRM",
        chart: "line",
        chartData: [
          { mes: "A3Q1", auto: 30 }, { mes: "A3Q2", auto: 48 },
          { mes: "A3Q3", auto: 62 }, { mes: "A3Q4", auto: 70 },
        ],
        chartTitle: "% Automatización de Pedidos",
        xKey: "mes", yKey: "auto",
      },
      {
        id: "4c",
        text: "Integrar sistema de pagos: Yape, Plin, tarjetas y BNPL",
        chart: "pie",
        chartData: [
          { name: "Yape/Plin", value: 42 }, { name: "Tarjeta", value: 33 },
          { name: "BNPL", value: 15 }, { name: "Otro", value: 10 },
        ],
        chartTitle: "Mix de Métodos de Pago",
        xKey: "name", yKey: "value",
      },
      {
        id: "4d",
        text: "NPS (Net Promoter Score) superior a 75 puntos",
        chart: "line",
        chartData: npsData,
        chartTitle: "NPS Trimestral (Meta: 75)",
        xKey: "mes", yKey: "nps",
      },
    ],
  },
  {
    id: 5,
    title: "NIVEL 5: LIDERAZGO NACIONAL",
    subtitle: "Año 4 · Dominar el mercado peruano",
    emoji: "👑",
    color: "#7c3aed",
    objectives: [
      {
        id: "5a",
        text: "Ser la marca #1 de merchandise fandom en Perú",
        chart: "pie",
        chartData: marketData,
        chartTitle: "Participación de Mercado Fandom",
        xKey: "seg", yKey: "share",
      },
      {
        id: "5b",
        text: "Superar 15,000 clientes activos en la plataforma",
        chart: "area",
        chartData: [
          { mes: "A4Q1", clientes: 6200 }, { mes: "A4Q2", clientes: 9100 },
          { mes: "A4Q3", clientes: 12400 }, { mes: "A4Q4", clientes: 15200 },
        ],
        chartTitle: "Clientes Activos Año 4",
        xKey: "mes", yKey: "clientes",
      },
      {
        id: "5c",
        text: "Lanzar programa de afiliados con 500 embajadores",
        chart: "bar",
        chartData: brandData,
        chartTitle: "Menciones de Marca en RRSS",
        xKey: "mes", yKey: "menciones",
      },
      {
        id: "5d",
        text: "Obtener inversión o capital semilla de S/.200,000",
        chart: "bar",
        chartData: [
          { fuente: "Familia", monto: 50000 }, { fuente: "Ángel", monto: 80000 },
          { fuente: "Aceleradora", monto: 70000 },
        ],
        chartTitle: "Fuentes de Capital Semilla (S/.)",
        xKey: "fuente", yKey: "monto",
      },
    ],
  },
  {
    id: 6,
    title: "NIVEL 6: LA GRAN VISIÓN",
    subtitle: "Año 5 · Consolidación financiera total",
    emoji: "🏆",
    color: "#92400e",
    isLast: true,
    objectives: [
      {
        id: "6a",
        text: "Superar S/.1,500,000 en ingresos anuales",
        chart: "area",
        chartData: revenueData,
        chartTitle: "Crecimiento de Ingresos 5 Años (S/.)",
        xKey: "year", yKey: "ingreso",
      },
      {
        id: "6b",
        text: "Margen de utilidad neta superior al 30%",
        chart: "line",
        chartData: [
          { year: "Año 1", margen: 8 }, { year: "Año 2", margen: 14 },
          { year: "Año 3", margen: 20 }, { year: "Año 4", margen: 26 },
          { year: "Año 5", margen: 31 },
        ],
        chartTitle: "Margen de Utilidad Neta (%)",
        xKey: "year", yKey: "margen",
      },
      {
        id: "6c",
        text: "Catálogo de 500+ productos propios con alta rotación",
        chart: "bar",
        chartData: ticketData,
        chartTitle: "Ticket Promedio por Tier (S/.)",
        xKey: "tier", yKey: "avg",
      },
      {
        id: "6d",
        text: "Equipo de 20+ personas (diseño, logística, marketing, tech)",
        chart: "pie",
        chartData: [
          { name: "Diseño", value: 5 }, { name: "Logística", value: 6 },
          { name: "Marketing", value: 4 }, { name: "Tech", value: 3 },
          { name: "Admin", value: 2 },
        ],
        chartTitle: "Distribución del Equipo",
        xKey: "name", yKey: "value",
      },
      {
        id: "6e",
        text: "Valuación de empresa superior a S/.5,000,000",
        chart: "area",
        chartData: [
          { year: "Año 1", val: 150000 }, { year: "Año 2", val: 420000 },
          { year: "Año 3", val: 980000 }, { year: "Año 4", val: 2200000 },
          { year: "Año 5", val: 5000000 },
        ],
        chartTitle: "Valuación de Empresa (S/.)",
        xKey: "year", yKey: "val",
      },
    ],
  },
  {
    id: 7,
    title: "NIVEL 7: EXPANSIÓN LATAM",
    subtitle: "Año 6 · Conquistar Latinoamérica",
    emoji: "🌎",
    color: "#065f46",
    objectives: [
      {
        id: "7a",
        text: "Exportar a Chile y Colombia con operaciones propias",
        chart: "bar",
        chartData: latamData,
        chartTitle: "Envíos Internacionales por País",
        xKey: "pais", yKey: "envios",
      },
      {
        id: "7b",
        text: "Abrir modelo de franquicias Walltales en 3 países LATAM",
        chart: "pie",
        chartData: [
          { name: "Perú (HQ)", value: 1 }, { name: "Chile", value: 1 },
          { name: "Colombia", value: 1 }, { name: "Proyectado", value: 2 },
        ],
        chartTitle: "Red de Franquicias LATAM",
        xKey: "name", yKey: "value",
      },
      {
        id: "7c",
        text: "Alcanzar 50,000 clientes activos en toda LATAM",
        chart: "area",
        chartData: [
          { mes: "A6M3", clientes: 18000 }, { mes: "A6M6", clientes: 28000 },
          { mes: "A6M9", clientes: 40000 }, { mes: "A6M12", clientes: 50000 },
        ],
        chartTitle: "Clientes Activos LATAM",
        xKey: "mes", yKey: "clientes",
      },
      {
        id: "7d",
        text: "Colaboraciones con IP internacionales y licencias oficiales",
        chart: "bar",
        chartData: [
          { tipo: "Anime", licencias: 4 }, { tipo: "Gaming", licencias: 3 },
          { tipo: "Cine", licencias: 2 }, { tipo: "Música", licencias: 2 },
        ],
        chartTitle: "Licencias Oficiales por Categoría",
        xKey: "tipo", yKey: "licencias",
      },
    ],
  },
];

const PIE_COLORS = [WINE, GOLD, "#0f766e", "#1d4ed8", "#7c3aed", "#92400e"];

// ─── CHART RENDERER ────────────────────────────────────────────────────────
function ObjectiveChart({ obj }) {
  const { chart, chartData, chartTitle, xKey, yKey } = obj;
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #fffbf5 0%, #fef3c7 100%)",
        borderRadius: 12,
        padding: "16px",
        marginTop: 12,
        border: `1px solid ${GOLD}66`,
        boxShadow: "0 2px 12px #f59e0b22",
        animation: "fadeInUp 0.5s ease",
      }}
    >
      <p style={{ color: WINE, fontWeight: 700, fontSize: 13, marginBottom: 12, letterSpacing: 1 }}>
        📊 {chartTitle}
      </p>
      <ResponsiveContainer width="100%" height={200}>
        {chart === "pie" ? (
          <PieChart>
            <Pie data={chartData} dataKey={yKey} nameKey={xKey} cx="50%" cy="50%" outerRadius={75} label={({ name, value }) => `${name}: ${value}%`} labelLine={false}>
              {chartData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
            </Pie>
            <Tooltip contentStyle={{ background: "#fff", border: `1px solid ${GOLD}`, color: "#292524" }} />
          </PieChart>
        ) : chart === "area" ? (
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id={`grad-${obj.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={WINE} stopOpacity={0.3} />
                <stop offset="95%" stopColor={WINE} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
            <XAxis dataKey={xKey} tick={{ fill: "#78716c", fontSize: 11 }} />
            <YAxis tick={{ fill: "#78716c", fontSize: 11 }} />
            <Tooltip contentStyle={{ background: "#fff", border: `1px solid ${GOLD}`, color: "#292524" }} />
            <Area type="monotone" dataKey={yKey} stroke={WINE} fill={`url(#grad-${obj.id})`} strokeWidth={2} />
          </AreaChart>
        ) : chart === "line" ? (
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
            <XAxis dataKey={xKey} tick={{ fill: "#78716c", fontSize: 11 }} />
            <YAxis tick={{ fill: "#78716c", fontSize: 11 }} />
            <Tooltip contentStyle={{ background: "#fff", border: `1px solid ${GOLD}`, color: "#292524" }} />
            <Line type="monotone" dataKey={yKey} stroke={WINE} strokeWidth={2.5} dot={{ fill: GOLD, strokeWidth: 2, r: 4 }} />
          </LineChart>
        ) : (
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
            <XAxis dataKey={xKey} tick={{ fill: "#78716c", fontSize: 11 }} />
            <YAxis tick={{ fill: "#78716c", fontSize: 11 }} />
            <Tooltip contentStyle={{ background: "#fff", border: `1px solid ${GOLD}`, color: "#292524" }} />
            <Bar dataKey={yKey} fill={WINE} radius={[4, 4, 0, 0]}>
              {chartData.map((_, i) => <Cell key={i} fill={i % 2 === 0 ? WINE : GOLD} />)}
            </Bar>
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}

// ─── PATH ANIMATION ────────────────────────────────────────────────────────
function RoadmapPath({ onPathComplete }) {
  const [visiblePoints, setVisiblePoints] = useState(0);
  const points = [
    { label: "Tú estás aquí", sublabel: "AÑO 5", isHere: true, x: 80, y: 320 },
    { label: "Año 6", sublabel: "LATAM", locked: false, x: 200, y: 240 },
    { label: "Año 7", sublabel: "Marca Global", locked: true, x: 340, y: 180 },
    { label: "Año 10", sublabel: "IPO / Exit", locked: true, x: 480, y: 120 },
    { label: "∞", sublabel: "El horizonte...", locked: true, x: 580, y: 70 },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setVisiblePoints((p) => {
        if (p >= points.length) {
          clearInterval(timer);
          setTimeout(onPathComplete, 1200);
          return p;
        }
        return p + 1;
      });
    }, 600);
    return () => clearInterval(timer);
  }, []);

  // Build SVG path through points
  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  return (
    <div
      style={{
        background: "linear-gradient(180deg, #0c1a2e 0%, #1a0a0a 100%)",
        borderRadius: 20,
        padding: "32px 24px",
        border: `2px solid ${GOLD}66`,
        position: "relative",
        overflow: "hidden",
        minHeight: 420,
      }}
    >
      {/* Stars bg */}
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: Math.random() * 2 + 1,
            height: Math.random() * 2 + 1,
            background: "#fff",
            borderRadius: "50%",
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.7 + 0.3,
          }}
        />
      ))}

      <h3 style={{ color: GOLD, textAlign: "center", fontSize: 22, fontWeight: 900, marginBottom: 24, letterSpacing: 2, position: "relative", zIndex: 2 }}>
        🗺️ TU CAMINO SIN FIN
      </h3>

      <div style={{ position: "relative", zIndex: 2, overflowX: "auto" }}>
        <svg width="640" height="380" viewBox="0 0 640 380" style={{ display: "block", margin: "0 auto" }}>
          {/* Ground/road */}
          <defs>
            <linearGradient id="roadGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={WINE} stopOpacity={0.8} />
              <stop offset="100%" stopColor={GOLD} stopOpacity={0.2} />
            </linearGradient>
          </defs>

          {/* Animated road path */}
          {visiblePoints > 1 && (
            <path
              d={points.slice(0, visiblePoints).map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ")}
              stroke={`url(#roadGrad)`}
              strokeWidth={8}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="12 6"
              style={{ filter: "drop-shadow(0 0 8px #f59e0b)" }}
            />
          )}

          {/* Points */}
          {points.map((point, i) => {
            if (i >= visiblePoints) return null;
            const isHere = point.isHere;
            return (
              <g key={i} style={{ animation: "popIn 0.4s ease" }}>
                {isHere ? (
                  <>
                    {/* Pin shape */}
                    <ellipse cx={point.x} cy={point.y + 4} rx={14} ry={5} fill="#00000066" />
                    <path
                      d={`M${point.x},${point.y - 40} 
                          C${point.x - 18},${point.y - 40} ${point.x - 18},${point.y - 10} 
                          ${point.x},${point.y} 
                          C${point.x + 18},${point.y - 10} ${point.x + 18},${point.y - 40} 
                          ${point.x},${point.y - 40}Z`}
                      fill={WINE}
                      style={{ filter: "drop-shadow(0 4px 12px #9f123988)" }}
                    />
                    <circle cx={point.x} cy={point.y - 28} r={7} fill={GOLD} />
                    <text x={point.x} y={point.y - 60} textAnchor="middle" fill={GOLD} fontSize={11} fontWeight={900} fontFamily="monospace">
                      {point.label}
                    </text>
                    <text x={point.x} y={point.y - 48} textAnchor="middle" fill="#fff" fontSize={10} fontFamily="monospace">
                      {point.sublabel}
                    </text>
                  </>
                ) : (
                  <>
                    <circle cx={point.x} cy={point.y} r={18} fill={point.locked ? "#374151" : WINE} stroke={point.locked ? "#6b7280" : GOLD} strokeWidth={2} style={{ filter: point.locked ? "none" : `drop-shadow(0 0 8px ${GOLD})` }} />
                    <text x={point.x} y={point.y + 4} textAnchor="middle" fill={point.locked ? "#9ca3af" : GOLD} fontSize={point.locked ? 14 : 10} fontWeight={900} fontFamily="monospace">
                      {point.locked ? "🔒" : "⭐"}
                    </text>
                    <text x={point.x} y={point.y + 34} textAnchor="middle" fill={point.locked ? "#6b7280" : GOLD} fontSize={11} fontWeight={700} fontFamily="monospace">
                      {point.label}
                    </text>
                    <text x={point.x} y={point.y + 46} textAnchor="middle" fill={point.locked ? "#4b5563" : "#d1fae5"} fontSize={9} fontFamily="monospace">
                      {point.sublabel}
                    </text>
                  </>
                )}
              </g>
            );
          })}

          {/* Horizon glow */}
          {visiblePoints >= points.length && (
            <ellipse cx={610} cy={65} rx={40} ry={25} fill={GOLD} opacity={0.15} style={{ filter: "blur(8px)" }} />
          )}
        </svg>
      </div>

      <p style={{ color: "#6b7280", textAlign: "center", fontSize: 13, marginTop: 16, fontStyle: "italic", position: "relative", zIndex: 2 }}>
        El horizonte siempre se mueve hacia adelante. ¡Ese es el secreto!
      </p>
    </div>
  );
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────
export default function WalltalesRoadmap() {
  const [checkedObjectives, setCheckedObjectives] = useState({});
  const [visibleLevels, setVisibleLevels] = useState([0]);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showUnlockQuestion, setShowUnlockQuestion] = useState(false);
  const [showPath, setShowPath] = useState(false);
  const [showLevel7, setShowLevel7] = useState(false);
  const levelRefs = useRef({});
  const celebrationRef = useRef(null);
  const pathRef = useRef(null);
  const level7Ref = useRef(null);

  const fireConfetti = useCallback(async () => {
    const confetti = await loadConfetti();
    const duration = 5000;
    const end = Date.now() + duration;
    const colors = [WINE, GOLD, "#ffffff", "#fcd34d"];
    (function frame() {
      confetti({ particleCount: 6, angle: 60, spread: 55, origin: { x: 0 }, colors });
      confetti({ particleCount: 6, angle: 120, spread: 55, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }, []);

  const toggleObjective = useCallback((objId, levelIndex, levelId, isLastLevel, totalObjs) => {
    setCheckedObjectives((prev) => {
      const next = { ...prev, [objId]: !prev[objId] };
      const levelObjIds = LEVELS[levelIndex].objectives.map((o) => o.id);
      const allChecked = levelObjIds.every((id) => (id === objId ? !prev[objId] : prev[id]));

      if (allChecked) {
        if (isLastLevel) {
          // Last level complete → celebration
          setTimeout(async () => {
            setShowCelebration(true);
            await fireConfetti();
            setTimeout(() => setShowUnlockQuestion(true), 1500);
            setTimeout(() => {
              celebrationRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
            }, 200);
          }, 300);
        } else {
          // Reveal next level
          setTimeout(() => {
            setVisibleLevels((vl) => {
              if (vl.includes(levelIndex + 1)) return vl;
              const newVl = [...vl, levelIndex + 1];
              setTimeout(() => {
                levelRefs.current[levelIndex + 1]?.scrollIntoView({ behavior: "smooth", block: "start" });
              }, 200);
              return newVl;
            });
          }, 400);
        }
      }
      return next;
    });
  }, [fireConfetti]);

  const handleUnlock = useCallback(() => {
    setShowUnlockQuestion(false);
    setShowPath(true);
    setTimeout(() => {
      pathRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  }, []);

  const handlePathComplete = useCallback(() => {
    setShowLevel7(true);
    setTimeout(() => {
      level7Ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 300);
  }, []);

  // Inject keyframes
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Crimson+Pro:ital,wght@0,400;0,700;1,400&display=swap');
      * { box-sizing: border-box; }
      body { margin: 0; background: #fafaf9; }
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes popIn {
        from { opacity: 0; transform: scale(0.3); }
        to { opacity: 1; transform: scale(1); }
      }
      @keyframes pulse {
        0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 #9f123966; }
        50% { transform: scale(1.04); box-shadow: 0 0 0 16px #9f123900; }
      }
      @keyframes slideDown {
        from { opacity: 0; transform: translateY(-30px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes shimmer {
        0% { background-position: -200% center; }
        100% { background-position: 200% center; }
      }
      @keyframes starPulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.3; }
      }
      .level-enter {
        animation: fadeInUp 0.7s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .celebration-enter {
        animation: slideDown 0.8s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .checkbox-custom {
        width: 22px; height: 22px; border-radius: 6px;
        border: 2px solid #f59e0b;
        background: transparent; cursor: pointer;
        display: flex; align-items: center; justify-content: center;
        transition: all 0.2s ease; flex-shrink: 0;
      }
      .checkbox-custom.checked {
        background: #9f1239; border-color: #9f1239;
      }
      .checkbox-custom:hover { border-color: #fcd34d; transform: scale(1.1); }
      .obj-row {
        display: flex; gap: 12px; align-items: flex-start;
        padding: 14px 16px; border-radius: 10px; cursor: pointer;
        transition: background 0.2s;
        border: 1px solid transparent;
      }
      .obj-row:hover { background: #ffffff18; border-color: #f59e0b33; }
      .obj-row.checked-row { background: #9f123918; border-color: #9f123944; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const displayLevels = showLevel7 ? [...visibleLevels, 6] : visibleLevels;

  return (
    <div style={{ minHeight: "100vh", background: CREAM, fontFamily: "'Crimson Pro', Georgia, serif" }}>
      {/* ── HEADER ── */}
      <header style={{
        background: `linear-gradient(135deg, ${WINE} 0%, #6b1626 50%, #3b0a14 100%)`,
        padding: "48px 24px 56px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Decorative circles */}
        {[...Array(5)].map((_, i) => (
          <div key={i} style={{
            position: "absolute",
            width: (i + 1) * 120,
            height: (i + 1) * 120,
            border: `1px solid ${GOLD}22`,
            borderRadius: "50%",
            top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
          }} />
        ))}

        <div style={{ position: "relative", zIndex: 2 }}>
          <p style={{ color: GOLD, letterSpacing: 6, fontSize: 13, fontWeight: 700, marginBottom: 12, textTransform: "uppercase" }}>
            La Hoja de Ruta de
          </p>
          <h1 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(48px, 10vw, 96px)",
            color: "#fff",
            margin: 0,
            letterSpacing: 4,
            lineHeight: 1,
            textShadow: `0 0 40px ${GOLD}66, 0 4px 20px #00000088`,
          }}>
            WALLTALES
          </h1>

          <p style={{ color: "#e7c9d0", fontSize: 16, fontStyle: "italic", maxWidth: 480, margin: "0 auto" }}>
            De la primera venta a la expansión latinoamericana — un paso a la vez.
          </p>

          {/* Progress bar */}
          <div style={{ marginTop: 32, maxWidth: 480, margin: "32px auto 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ color: GOLD, fontSize: 13, fontWeight: 700 }}>PROGRESO GLOBAL</span>
              <span style={{ color: "#fff", fontSize: 13 }}>
                {Object.values(checkedObjectives).filter(Boolean).length} /&nbsp;
                {LEVELS.reduce((acc, l) => acc + l.objectives.length, 0)} objetivos
              </span>
            </div>
            <div style={{ background: "#ffffff22", borderRadius: 999, height: 10, overflow: "hidden" }}>
              <div style={{
                height: "100%",
                borderRadius: 999,
                background: `linear-gradient(90deg, ${GOLD}, #fcd34d)`,
                width: `${(Object.values(checkedObjectives).filter(Boolean).length / LEVELS.reduce((acc, l) => acc + l.objectives.length, 0)) * 100}%`,
                transition: "width 0.6s ease",
                boxShadow: `0 0 10px ${GOLD}88`,
              }} />
            </div>
          </div>
        </div>
      </header>

      {/* ── MAIN CONTENT ── */}
      <main style={{ maxWidth: 820, margin: "0 auto", padding: "40px 20px 80px" }}>
        {/* ── LEVELS ── */}
        {displayLevels.map((levelIndex) => {
          const level = LEVELS[levelIndex];
          const isLastLevel = level.isLast;
          const levelObjIds = level.objectives.map((o) => o.id);
          const checkedCount = levelObjIds.filter((id) => checkedObjectives[id]).length;
          const allDone = checkedCount === level.objectives.length;

          return (
            <div
              key={level.id}
              ref={(el) => (levelRefs.current[levelIndex] = el)}
              className="level-enter"
              style={{ marginBottom: 48 }}
            >
              {/* Level Header */}
              <div style={{
                background: `linear-gradient(135deg, ${level.color} 0%, ${level.color}cc 100%)`,
                borderRadius: "16px 16px 0 0",
                padding: "24px 28px",
                display: "flex",
                alignItems: "center",
                gap: 16,
                position: "relative",
                overflow: "hidden",
              }}>
                <div style={{
                  position: "absolute", right: -20, top: -20,
                  fontSize: 100, opacity: 0.08, userSelect: "none", lineHeight: 1,
                }}>
                  {level.emoji}
                </div>
                <div style={{
                  background: "rgba(255,255,255,0.15)",
                  borderRadius: 12,
                  width: 56, height: 56,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 28, flexShrink: 0,
                }}>
                  {level.emoji}
                </div>
                <div style={{ flex: 1, position: "relative", zIndex: 1 }}>
                  <h2 style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    color: "#fff", margin: 0, fontSize: 28, letterSpacing: 2,
                    textShadow: "0 2px 8px #00000066",
                  }}>
                    {level.title}
                  </h2>
                  <p style={{ color: "#ffffffbb", margin: "4px 0 0", fontSize: 14, fontStyle: "italic" }}>
                    {level.subtitle}
                  </p>
                </div>
                {/* Progress badge */}
                <div style={{
                  background: allDone ? GOLD : "rgba(255,255,255,0.15)",
                  borderRadius: 999,
                  padding: "6px 14px",
                  color: allDone ? DARK : "#fff",
                  fontSize: 13, fontWeight: 700,
                  flexShrink: 0,
                  transition: "all 0.3s",
                  boxShadow: allDone ? `0 0 16px ${GOLD}88` : "none",
                }}>
                  {checkedCount}/{level.objectives.length}
                  {allDone && " ✓"}
                </div>
              </div>

              {/* Progress bar under header */}
              <div style={{ background: `${level.color}44`, height: 4 }}>
                <div style={{
                  height: "100%",
                  background: GOLD,
                  width: `${(checkedCount / level.objectives.length) * 100}%`,
                  transition: "width 0.5s ease",
                  boxShadow: `0 0 8px ${GOLD}`,
                }} />
              </div>

              {/* Objectives */}
              <div style={{
                background: "#fff",
                borderRadius: "0 0 16px 16px",
                border: `1px solid ${level.color}33`,
                borderTop: "none",
                overflow: "hidden",
              }}>
                {level.objectives.map((obj, oi) => {
                  const checked = !!checkedObjectives[obj.id];
                  return (
                    <div key={obj.id} style={{ padding: "4px 16px 16px", borderBottom: oi < level.objectives.length - 1 ? "1px solid #f5f5f4" : "none" }}>
                      <div
                        className={`obj-row ${checked ? "checked-row" : ""}`}
                        onClick={() => toggleObjective(obj.id, levelIndex, level.id, isLastLevel, level.objectives.length)}
                      >
                        {/* Checkbox */}
                        <div className={`checkbox-custom ${checked ? "checked" : ""}`}>
                          {checked && (
                            <svg width="13" height="10" viewBox="0 0 13 10" fill="none">
                              <path d="M1.5 5L5 8.5L11.5 1.5" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </div>

                        {/* Objective number */}
                        <div style={{
                          width: 28, height: 28, borderRadius: "50%",
                          background: checked ? level.color : "#f5f5f4",
                          color: checked ? "#fff" : "#78716c",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 12, fontWeight: 700, flexShrink: 0,
                          transition: "all 0.3s",
                        }}>
                          {oi + 1}
                        </div>

                        {/* Text */}
                        <p style={{
                          margin: 0, flex: 1,
                          fontSize: 16, lineHeight: 1.5,
                          color: checked ? "#78716c" : "#292524",
                          textDecoration: checked ? "line-through" : "none",
                          transition: "all 0.3s",
                        }}>
                          {obj.text}
                        </p>
                      </div>

                      {/* Chart (appears when checked) */}
                      {checked && (
                        <div style={{ paddingLeft: 62 }}>
                          <ObjectiveChart obj={obj} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* ── CELEBRATION ── */}
        {showCelebration && (
          <div ref={celebrationRef} className="celebration-enter" style={{ marginBottom: 40 }}>
            {/* Trophy Banner */}
            <div style={{
              background: `linear-gradient(135deg, ${WINE} 0%, #7f0a1e 50%, ${WINE} 100%)`,
              borderRadius: 20,
              padding: "40px 32px",
              textAlign: "center",
              border: `3px solid ${GOLD}`,
              boxShadow: `0 0 60px ${GOLD}44, 0 20px 60px #00000033`,
              position: "relative",
              overflow: "hidden",
              marginBottom: 24,
            }}>
              {/* Shimmer overlay */}
              <div style={{
                position: "absolute", inset: 0,
                background: `linear-gradient(45deg, transparent 30%, ${GOLD}18 50%, transparent 70%)`,
                backgroundSize: "200% 200%",
                animation: "shimmer 2s linear infinite",
              }} />

              <div style={{ position: "relative", zIndex: 2 }}>
                <p style={{ fontSize: 64, margin: "0 0 8px" }}>🏆</p>
                <h2 style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(32px, 8vw, 72px)",
                  color: GOLD,
                  margin: 0,
                  letterSpacing: 4,
                  textShadow: `0 0 30px ${GOLD}, 0 4px 20px #00000088`,
                  lineHeight: 1.1,
                }}>
                  VISIÓN A 5 AÑOS
                  <br />ALCANZADA
                </h2>
                <p style={{ color: "#fde68a", fontSize: 18, fontStyle: "italic", marginTop: 12 }}>
                  Has construido algo extraordinario. Walltales es una realidad.
                </p>
                <div style={{
                  display: "flex", justifyContent: "center", gap: 8,
                  flexWrap: "wrap", marginTop: 20,
                }}>
                  {["🎊", "✨", "🌟", "💫", "🎉", "🏆", "💰", "🚀"].map((e, i) => (
                    <span key={i} style={{
                      fontSize: 28,
                      animation: `starPulse ${0.8 + i * 0.15}s ease-in-out infinite`,
                      display: "inline-block",
                    }}>{e}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* The big question */}
            {showUnlockQuestion && (
              <div className="level-enter" style={{
                background: DARK,
                borderRadius: 20,
                padding: "56px 32px",
                textAlign: "center",
                border: `2px solid ${GOLD}44`,
                boxShadow: "0 24px 80px #00000066",
              }}>
                <p style={{ color: "#6b7280", letterSpacing: 4, fontSize: 13, fontWeight: 700, textTransform: "uppercase", marginBottom: 16 }}>
                  — La pregunta del millón —
                </p>
                <h2 style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(36px, 9vw, 80px)",
                  color: GOLD,
                  margin: "0 0 12px",
                  letterSpacing: 3,
                  lineHeight: 1.05,
                  textShadow: `0 0 40px ${GOLD}88`,
                }}>
                  ¿ESTÁS LISTO PARA<br />IR MÁS ALLÁ?
                </h2>
                <p style={{ color: "#9ca3af", fontSize: 18, fontStyle: "italic", marginBottom: 40, lineHeight: 1.6 }}>
                  Una empresa innovadora nunca deja de crecer.<br />
                  El verdadero juego apenas comienza.
                </p>
                <button
                  onClick={handleUnlock}
                  style={{
                    background: `linear-gradient(135deg, ${WINE} 0%, #7f0a1e 100%)`,
                    color: "#fff",
                    border: `2px solid ${GOLD}`,
                    borderRadius: 16,
                    padding: "20px 40px",
                    fontSize: "clamp(18px, 4vw, 26px)",
                    fontFamily: "'Bebas Neue', sans-serif",
                    letterSpacing: 3,
                    cursor: "pointer",
                    animation: "pulse 2s ease-in-out infinite",
                    boxShadow: `0 8px 32px ${WINE}88, 0 0 40px ${GOLD}22`,
                    maxWidth: 480,
                    width: "100%",
                  }}
                >
                  SÍ, DESBLOQUEAR EL FUTURO DE WALLTALES 🚀
                </button>
                <p style={{ color: "#4b5563", fontSize: 13, marginTop: 20, fontStyle: "italic" }}>
                  Spoiler: el camino es infinito. 🌐
                </p>
              </div>
            )}
          </div>
        )}

        {/* ── PATH ANIMATION ── */}
        {showPath && (
          <div ref={pathRef} className="level-enter" style={{ marginBottom: 48 }}>
            <RoadmapPath onPathComplete={handlePathComplete} />
          </div>
        )}

        {/* ── LEVEL 7 ── */}
        {showLevel7 && (
          <div ref={level7Ref}>
            {(() => {
              const level = LEVELS[6];
              const levelIndex = 6;
              const levelObjIds = level.objectives.map((o) => o.id);
              const checkedCount = levelObjIds.filter((id) => checkedObjectives[id]).length;
              const allDone = checkedCount === level.objectives.length;

              return (
                <div className="level-enter" style={{ marginBottom: 48 }}>
                  {/* Special Level 7 intro */}
                  <div style={{
                    background: `linear-gradient(135deg, #064e3b 0%, #065f46 100%)`,
                    borderRadius: 16,
                    padding: "20px 24px",
                    marginBottom: 24,
                    border: `1px solid #10b98166`,
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                  }}>
                    <div style={{ fontSize: 32 }}>🌎</div>
                    <div>
                      <p style={{ color: "#6ee7b7", fontWeight: 700, fontSize: 13, letterSpacing: 2, margin: "0 0 4px", textTransform: "uppercase" }}>
                        Nivel Desbloqueado
                      </p>
                      <p style={{ color: "#fff", fontSize: 16, margin: 0 }}>
                        Has trascendido el roadmap original. Lo que viene es escribir historia.
                      </p>
                    </div>
                  </div>

                  {/* Level header */}
                  <div style={{
                    background: `linear-gradient(135deg, ${level.color} 0%, #047857 100%)`,
                    borderRadius: "16px 16px 0 0",
                    padding: "24px 28px",
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    position: "relative",
                    overflow: "hidden",
                  }}>
                    <div style={{ position: "absolute", right: -20, top: -20, fontSize: 100, opacity: 0.08, userSelect: "none" }}>
                      🌎
                    </div>
                    <div style={{
                      background: "rgba(255,255,255,0.15)", borderRadius: 12,
                      width: 56, height: 56, display: "flex", alignItems: "center",
                      justifyContent: "center", fontSize: 28, flexShrink: 0,
                    }}>
                      🌎
                    </div>
                    <div style={{ flex: 1, position: "relative", zIndex: 1 }}>
                      <h2 style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        color: "#fff", margin: 0, fontSize: 28, letterSpacing: 2,
                      }}>
                        {level.title}
                      </h2>
                      <p style={{ color: "#ffffffbb", margin: "4px 0 0", fontSize: 14, fontStyle: "italic" }}>
                        {level.subtitle}
                      </p>
                    </div>
                    <div style={{
                      background: allDone ? GOLD : "rgba(255,255,255,0.15)",
                      borderRadius: 999, padding: "6px 14px",
                      color: allDone ? DARK : "#fff", fontSize: 13, fontWeight: 700,
                      flexShrink: 0, transition: "all 0.3s",
                    }}>
                      {checkedCount}/{level.objectives.length}
                      {allDone && " ✓"}
                    </div>
                  </div>

                  <div style={{ background: `${level.color}44`, height: 4 }}>
                    <div style={{
                      height: "100%", background: GOLD,
                      width: `${(checkedCount / level.objectives.length) * 100}%`,
                      transition: "width 0.5s ease",
                      boxShadow: `0 0 8px ${GOLD}`,
                    }} />
                  </div>

                  <div style={{
                    background: "#fff", borderRadius: "0 0 16px 16px",
                    border: `1px solid ${level.color}33`, borderTop: "none",
                  }}>
                    {level.objectives.map((obj, oi) => {
                      const checked = !!checkedObjectives[obj.id];
                      return (
                        <div key={obj.id} style={{ padding: "4px 16px 16px", borderBottom: oi < level.objectives.length - 1 ? "1px solid #f5f5f4" : "none" }}>
                          <div
                            className={`obj-row ${checked ? "checked-row" : ""}`}
                            onClick={() => setCheckedObjectives((prev) => {
                              const next = { ...prev, [obj.id]: !prev[obj.id] };
                              return next;
                            })}
                          >
                            <div className={`checkbox-custom ${checked ? "checked" : ""}`}>
                              {checked && (
                                <svg width="13" height="10" viewBox="0 0 13 10" fill="none">
                                  <path d="M1.5 5L5 8.5L11.5 1.5" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              )}
                            </div>
                            <div style={{
                              width: 28, height: 28, borderRadius: "50%",
                              background: checked ? level.color : "#f5f5f4",
                              color: checked ? "#fff" : "#78716c",
                              display: "flex", alignItems: "center", justifyContent: "center",
                              fontSize: 12, fontWeight: 700, flexShrink: 0, transition: "all 0.3s",
                            }}>
                              {oi + 1}
                            </div>
                            <p style={{
                              margin: 0, flex: 1, fontSize: 16, lineHeight: 1.5,
                              color: checked ? "#78716c" : "#292524",
                              textDecoration: checked ? "line-through" : "none",
                              transition: "all 0.3s",
                            }}>
                              {obj.text}
                            </p>
                          </div>
                          {checked && (
                            <div style={{ paddingLeft: 62 }}>
                              <ObjectiveChart obj={obj} />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Infinite teaser */}
                  {allDone && (
                    <div className="level-enter" style={{
                      marginTop: 32, padding: "32px",
                      background: DARK, borderRadius: 16,
                      textAlign: "center",
                      border: `2px solid ${GOLD}44`,
                    }}>
                      <p style={{ color: GOLD, fontSize: 40, margin: "0 0 16px" }}>∞</p>
                      <h3 style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        color: "#fff", fontSize: 32, letterSpacing: 3, margin: "0 0 12px",
                      }}>
                        EL CAMINO CONTINÚA
                      </h3>
                      <p style={{ color: "#9ca3af", fontSize: 16, fontStyle: "italic", lineHeight: 1.7 }}>
                        Año 8: Valuación de $10M USD.<br />
                        Año 10: Serie A · Expansión a México y Brasil.<br />
                        Año 15: La marca fandom más querida de LATAM.<br />
                        <span style={{ color: GOLD }}>Walltales: hecho en Perú, amado en el mundo.</span>
                      </p>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        )}

        {/* ── FOOTER ── */}
        <footer style={{ textAlign: "center", paddingTop: 40, borderTop: "1px solid #e7e5e4" }}>
          <p style={{ color: WINE, fontWeight: 700, letterSpacing: 2, fontSize: 14, textTransform: "uppercase" }}>
            WALLTALES
          </p>
          <p style={{ color: "#a8a29e", fontSize: 13, fontStyle: "italic" }}>
            Hecho con ❤️ en Perú · El camino es infinito
          </p>
        </footer>
      </main>
    </div>
  );
}
