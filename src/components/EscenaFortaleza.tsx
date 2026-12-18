"use client";

import { useEffect, useState, type CSSProperties } from "react";

export type EstadoSanta =
  | "normal"
  | "escribiendo"
  | "enviando"
  | "respondiendo"
  | "recibida";

const ESTRELLAS = [
  { x: "58%", y: "8%", r: 1.5, delay: "0s" },
  { x: "64%", y: "14%", r: 2, delay: "0.7s" },
  { x: "71%", y: "6%", r: 1.4, delay: "1.3s" },
  { x: "78%", y: "18%", r: 1.8, delay: "0.4s" },
  { x: "84%", y: "9%", r: 2.2, delay: "1.6s" },
  { x: "90%", y: "15%", r: 1.5, delay: "0.9s" },
  { x: "95%", y: "7%", r: 1.8, delay: "2.1s" },
  { x: "61%", y: "24%", r: 1.3, delay: "1.1s" },
  { x: "75%", y: "27%", r: 1.6, delay: "0.2s" },
  { x: "87%", y: "25%", r: 1.4, delay: "1.8s" },
];

const COPOS_NIEVE = [
  { left: "4%", size: 12, duration: "15s", delay: "-2s", opacity: 0.65, drift: "14px" },
  { left: "14%", size: 15, duration: "19s", delay: "-7s", opacity: 0.5, drift: "-12px" },
  { left: "24%", size: 11, duration: "14s", delay: "-4s", opacity: 0.6, drift: "16px" },
  { left: "36%", size: 14, duration: "18s", delay: "-11s", opacity: 0.45, drift: "-14px" },
  { left: "48%", size: 12, duration: "16s", delay: "-6s", opacity: 0.6, drift: "12px" },
  { left: "60%", size: 15, duration: "20s", delay: "-9s", opacity: 0.55, drift: "-16px" },
  { left: "72%", size: 12, duration: "15s", delay: "-1s", opacity: 0.6, drift: "10px" },
  { left: "84%", size: 14, duration: "17s", delay: "-13s", opacity: 0.5, drift: "-12px" },
  { left: "93%", size: 11, duration: "13s", delay: "-5s", opacity: 0.6, drift: "14px" },
];

const PARTICULAS_DORADAS = [
  { left: "10%", bottom: "20%", size: 5, duration: "6.5s", delay: "-1s", drift: "16px" },
  { left: "20%", bottom: "30%", size: 4, duration: "8s", delay: "-3s", drift: "-12px" },
  { left: "28%", bottom: "16%", size: 6, duration: "7.2s", delay: "-5s", drift: "20px" },
  { left: "50%", bottom: "14%", size: 4, duration: "8.5s", delay: "-2s", drift: "-14px" },
  { left: "66%", bottom: "22%", size: 5, duration: "7.4s", delay: "-4s", drift: "14px" },
  { left: "80%", bottom: "12%", size: 6, duration: "6.8s", delay: "-2.5s", drift: "-18px" },
  { left: "92%", bottom: "26%", size: 4, duration: "7.8s", delay: "-6s", drift: "12px" },
];

export function EscenaFortaleza({
  estadoSanta,
  enviando,
}: {
  estadoSanta: EstadoSanta;
  enviando: boolean;
}) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [bolaAgitada, setBolaAgitada] = useState(false);
  const [fuegoDragon, setFuegoDragon] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    function handleMouseMove(e: MouseEvent) {
      const xRatio = e.clientX / window.innerWidth - 0.5;
      const yRatio = e.clientY / window.innerHeight - 0.5;
      setParallax({
        x: Math.round(-xRatio * 18),
        y: Math.round(-yRatio * 12),
      });
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  function agitarBolaNieve() {
    setBolaAgitada(true);
    setTimeout(() => setBolaAgitada(false), 1800);
  }

  function activarFuegoDragon() {
    setFuegoDragon(true);
    setTimeout(() => setFuegoDragon(false), 1200);
  }

  const estaLeyendo = estadoSanta === "normal" || estadoSanta === "escribiendo";
  const tienePluma = estadoSanta === "enviando" || estadoSanta === "respondiendo";
  const estaEscribiendo = estadoSanta === "respondiendo";
  const levantaCarta = estadoSanta === "recibida";
  const dragonActivo = fuegoDragon || enviando;

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#0c1626]">
      {/* 1. Cielo nocturno estrellado + Aurora Boreal (capa lejana con parallax suave) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
        style={{
          background:
            "radial-gradient(ellipse at 75% 22%, rgba(56, 118, 172, 0.35) 0%, rgba(18, 36, 62, 0.92) 48%, #0a1220 100%)",
          transform: `translate3d(${parallax.x * 0.4}px, ${parallax.y * 0.4}px, 0) scale(1.04)`,
        }}
      >
        {/* Aurora boreal sutil */}
        <div
          className="animate-pulse absolute top-0 right-[8%] h-64 w-[48%] rounded-full opacity-35 blur-3xl"
          style={{
            background:
              "linear-gradient(120deg, rgba(74, 222, 128, 0.25), rgba(56, 189, 248, 0.28), rgba(167, 139, 250, 0.2))",
          }}
        />

        {/* Estrellas parpadeantes */}
        {ESTRELLAS.map((s, idx) => (
          <span
            key={idx}
            className="led-bulb absolute rounded-full bg-[#fff8dc]"
            style={{
              left: s.x,
              top: s.y,
              width: `${s.r * 2}px`,
              height: `${s.r * 2}px`,
              boxShadow: "0 0 8px rgba(255, 248, 220, 0.85)",
              animationDelay: s.delay,
            }}
          />
        ))}
      </div>

      {/* 2. Escena principal SVG generada en vivo (Castillo, Muro de Piedra, Santa, Dragón, Escritorio, Balcón) */}
      <svg
        viewBox="0 0 1440 810"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.04)`,
        }}
        role="img"
        aria-label="Escena animada de Sir Nicolás del Norte y su dragón en la Fortaleza Helada"
      >
        <defs>
          <linearGradient id="woodWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3c2618" />
            <stop offset="100%" stopColor="#26170e" />
          </linearGradient>
          <linearGradient id="stoneWall" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5a493d" />
            <stop offset="100%" stopColor="#3b2f27" />
          </linearGradient>
          <linearGradient id="deskWood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6e4326" />
            <stop offset="100%" stopColor="#3d2312" />
          </linearGradient>
          <linearGradient id="floorWood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7a4c2a" />
            <stop offset="100%" stopColor="#462815" />
          </linearGradient>
          <radialGradient id="warmGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* === EXTERIOR DERECHO: MONTAÑAS, CASTILLO NEVADO Y TRINEO === */}
        <g id="exterior-castillo">
          {/* Montañas nevadas */}
          <path d="M680 560 L870 300 L1080 560 Z" fill="#1b2d47" />
          <path d="M870 300 L935 385 L895 395 L865 360 L820 400 Z" fill="#dbeafe" opacity="0.55" />
          <path d="M960 560 L1180 265 L1440 520 L1440 560 Z" fill="#16263d" />
          <path d="M1180 265 L1250 350 L1195 370 L1160 330 L1120 375 Z" fill="#e0f2fe" opacity="0.5" />

          {/* Trineo y dragones volando en el cielo nocturno */}
          <g className="bg-parade-right" style={{ animationDuration: "32s" }}>
            <g transform="translate(0, 88) scale(0.85)" opacity="0.72">
              <path d="M20 42 H64 C70 42 74 37 74 32" stroke="#cbd5e1" strokeWidth="3" fill="none" />
              <path d="M24 34 H62 L66 20 H44 L36 28 H24 Z" fill="#1e293b" />
              <circle cx="40" cy="17" r="6" fill="#334155" />
              <path d="M66 28 Q95 24 126 18" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
              <path d="M126 18 L142 8 L152 18 L138 24 Z" fill="#334155" />
              <path d="M134 14 L126 0 L142 8 Z" fill="#475569" />
              <path d="M168 15 L184 5 L194 15 L180 21 Z" fill="#334155" />
              <path d="M176 11 L168 -3 L184 5 Z" fill="#475569" />
            </g>
          </g>

          {/* Castillo nevado en la colina */}
          <g transform="translate(1035, 130)">
            {/* Colina */}
            <path d="M-40 380 Q160 270 390 360 L390 430 L-40 430 Z" fill="#1e324a" />
            {/* Torres */}
            <rect x="75" y="135" width="38" height="175" fill="#233852" />
            <polygon points="70,135 94,75 118,135" fill="#334e70" />
            <rect x="132" y="88" width="54" height="222" fill="#294160" />
            <polygon points="124,88 159,15 194,88" fill="#3b5a80" />
            <rect x="206" y="122" width="44" height="188" fill="#233852" />
            <polygon points="200,122 228,62 256,122" fill="#334e70" />
            <rect x="268" y="150" width="34" height="160" fill="#1d3047" />
            <polygon points="262,150 285,102 308,150" fill="#2d4666" />
            {/* Muralla */}
            <rect x="48" y="210" width="275" height="105" fill="#1b2d42" />
            {/* Ventanas iluminadas parpadeantes */}
            <rect x="150" y="114" width="16" height="26" rx="8" fill="#fbbf24" className="candle-flame" />
            <rect x="88" y="160" width="12" height="20" rx="6" fill="#fbbf24" opacity="0.9" />
            <rect x="222" y="150" width="14" height="22" rx="7" fill="#fbbf24" className="candle-flame" />
            <rect x="108" y="238" width="14" height="22" rx="7" fill="#f59e0b" opacity="0.85" />
            <rect x="154" y="238" width="16" height="24" rx="8" fill="#fbbf24" opacity="0.9" />
            <rect x="202" y="238" width="14" height="22" rx="7" fill="#f59e0b" opacity="0.85" />
            <rect x="250" y="238" width="14" height="22" rx="7" fill="#fbbf24" opacity="0.85" />
          </g>

          {/* Pinos nevados */}
          <g>
            <polygon points="810,540 865,330 920,540" fill="#18342e" />
            <polygon points="830,450 865,330 900,450" fill="#e2e8f0" opacity="0.22" />
            <polygon points="910,540 960,365 1010,540" fill="#1d3d36" />
            <polygon points="1280,540 1335,345 1390,540" fill="#18342e" />
          </g>

          {/* Suelo nevado exterior */}
          <path d="M740 530 Q1050 490 1440 535 L1440 810 L740 810 Z" fill="#cbd5e1" opacity="0.9" />

          {/* Baranda de madera del balcón con guirnalda y letrero Polo Norte */}
          <g id="balcon-madera">
            <rect x="740" y="545" width="700" height="18" fill="#54331d" />
            <rect x="740" y="540" width="700" height="8" rx="4" fill="#f1f5f9" opacity="0.85" />
            <rect x="740" y="640" width="700" height="22" fill="#462815" />
            {/* Postes */}
            <rect x="795" y="555" width="16" height="90" fill="#54331d" />
            <rect x="895" y="555" width="16" height="90" fill="#54331d" />
            <rect x="995" y="555" width="16" height="90" fill="#54331d" />
            <rect x="1095" y="555" width="16" height="90" fill="#54331d" />
            <rect x="1195" y="555" width="16" height="90" fill="#54331d" />
            {/* Guirnalda en la baranda */}
            <path d="M750 562 Q860 618 970 562 Q1080 618 1190 562" fill="none" stroke="#1f4d36" strokeWidth="18" strokeLinecap="round" />
            <circle cx="815" cy="585" r="4" fill="#fbbf24" className="led-bulb" />
            <circle cx="860" cy="592" r="4" fill="#ef4444" className="led-bulb" />
            <circle cx="905" cy="585" r="4" fill="#fbbf24" className="led-bulb" />
            <circle cx="1040" cy="585" r="4" fill="#fbbf24" className="led-bulb" />
            <circle cx="1085" cy="592" r="4" fill="#ef4444" className="led-bulb" />
            <circle cx="1130" cy="585" r="4" fill="#fbbf24" className="led-bulb" />
            {/* Moño dorado */}
            <polygon points="955,562 970,572 955,582" fill="#d4a24c" />
            <polygon points="985,562 970,572 985,582" fill="#d4a24c" />
            <circle cx="970" cy="572" r="5" fill="#f5c96b" />

            {/* Poste Polo Norte y regalos (abajo a la derecha) */}
            <rect x="1282" y="490" width="18" height="270" rx="6" fill="#fcf1db" />
            <path d="M1282 520 L1300 505 M1282 555 L1300 540 M1282 590 L1300 575 M1282 625 L1300 610" stroke="#b91c1c" strokeWidth="12" />
            <g transform="translate(1222, 570) rotate(-8)">
              <rect x="0" y="0" width="146" height="66" rx="6" fill="#6b3e21" stroke="#3b200f" strokeWidth="3" />
              <text x="73" y="29" textAnchor="middle" fill="#fcf1db" fontSize="22" fontWeight="bold" fontFamily="serif">Polo</text>
              <text x="73" y="53" textAnchor="middle" fill="#fcf1db" fontSize="22" fontWeight="bold" fontFamily="serif">Norte</text>
            </g>
            {/* Regalos */}
            <rect x="1200" y="726" width="64" height="64" rx="4" fill="#991b1b" stroke="#450a0a" strokeWidth="2" />
            <rect x="1227" y="726" width="10" height="64" fill="#eab308" />
            <rect x="1200" y="752" width="64" height="10" fill="#eab308" />
            <rect x="1312" y="736" width="58" height="54" rx="4" fill="#166534" stroke="#052e16" strokeWidth="2" />
            <rect x="1336" y="736" width="10" height="54" fill="#eab308" />
          </g>
        </g>

        {/* === INTERIOR IZQUIERDO: MURO DE PIEDRA, VENTANA GÓTICA, SUELO Y VIGAS === */}
        <g id="interior-estancia">
          {/* Muro de piedra */}
          <path d="M0 0 H755 V660 H0 Z" fill="url(#stoneWall)" />
          {/* Líneas sutiles de sillares de piedra */}
          <g stroke="#2a2019" strokeWidth="2" opacity="0.45">
            <line x1="0" y1="120" x2="755" y2="120" />
            <line x1="0" y1="220" x2="755" y2="220" />
            <line x1="0" y1="320" x2="755" y2="320" />
            <line x1="0" y1="420" x2="755" y2="420" />
            <line x1="180" y1="120" x2="180" y2="220" />
            <line x1="580" y1="120" x2="580" y2="220" />
            <line x1="650" y1="220" x2="650" y2="320" />
            <line x1="560" y1="320" x2="560" y2="420" />
          </g>

          {/* Ventana gótica con nieve nocturna */}
          <g transform="translate(365, 130)">
            <path d="M0 245 V105 Q0 25 88 0 Q176 25 176 105 V245 Z" fill="#182a44" stroke="#2d2018" strokeWidth="8" />
            <line x1="88" y1="0" x2="88" y2="245" stroke="#2d2018" strokeWidth="6" />
            <line x1="0" y1="125" x2="176" y2="125" stroke="#2d2018" strokeWidth="6" />
            <line x1="0" y1="185" x2="176" y2="185" stroke="#2d2018" strokeWidth="5" />
            <circle cx="45" cy="70" r="2" fill="#e2e8f0" opacity="0.7" />
            <circle cx="130" cy="95" r="2.2" fill="#e2e8f0" opacity="0.7" />
            <circle cx="60" cy="155" r="1.8" fill="#e2e8f0" opacity="0.6" />
            <circle cx="120" cy="210" r="2" fill="#e2e8f0" opacity="0.7" />
          </g>

          {/* Suelo de tablas de madera */}
          <path d="M0 640 H755 L1120 810 H0 Z" fill="url(#floorWood)" />
          <g stroke="#2a160b" strokeWidth="2" opacity="0.45">
            <line x1="0" y1="690" x2="860" y2="690" />
            <line x1="0" y1="740" x2="970" y2="740" />
            <line x1="0" y1="785" x2="1065" y2="785" />
          </g>

          {/* Columna central de madera y arco superior */}
          <rect x="720" y="0" width="44" height="670" fill="url(#woodWall)" />
          <path d="M764 45 Q840 50 865 135 L764 45 Z" fill="#3a2416" />

          {/* Vigas del techo y guirnalda navideña */}
          <rect x="0" y="0" width="1440" height="44" fill="url(#woodWall)" />
          <path
            d="M0 36 Q160 95 340 40 Q520 95 720 40 Q940 95 1180 40 L1440 60"
            fill="none"
            stroke="#1b4332"
            strokeWidth="26"
            strokeLinecap="round"
          />
          {/* Luces y esferas en la guirnalda superior */}
          <circle cx="120" cy="64" r="5" fill="#fbbf24" className="led-bulb" />
          <circle cx="210" cy="62" r="5" fill="#ef4444" className="led-bulb" />
          <circle cx="420" cy="64" r="5" fill="#fbbf24" className="led-bulb" />
          <circle cx="530" cy="66" r="5" fill="#ef4444" className="led-bulb" />
          <circle cx="850" cy="64" r="5" fill="#fbbf24" className="led-bulb" />
          <circle cx="960" cy="66" r="5" fill="#ef4444" className="led-bulb" />

          {/* Faroles colgantes izquierdo y derecho */}
          <g transform="translate(22, 60)">
            <circle cx="24" cy="48" r="52" fill="url(#warmGlow)" className="candle-flame" />
            <polygon points="8,16 40,16 46,30 2,30" fill="#2d1d12" stroke="#c69749" strokeWidth="2" />
            <rect x="6" y="30" width="36" height="48" fill="rgba(251, 191, 36, 0.25)" stroke="#c69749" strokeWidth="2" />
            <ellipse cx="24" cy="54" rx="7" ry="12" fill="#fbbf24" className="candle-flame" />
          </g>
          <g transform="translate(1366, 65)">
            <circle cx="24" cy="48" r="52" fill="url(#warmGlow)" className="candle-flame" />
            <polygon points="8,16 40,16 46,30 2,30" fill="#2d1d12" stroke="#c69749" strokeWidth="2" />
            <rect x="6" y="30" width="36" height="48" fill="rgba(251, 191, 36, 0.25)" stroke="#c69749" strokeWidth="2" />
            <ellipse cx="24" cy="54" rx="7" ry="12" fill="#fbbf24" className="candle-flame" />
          </g>
        </g>

        {/* === SIR NICOLÁS DEL NORTE, DRAGÓN BEBÉ Y ESCRITORIO === */}
        <g id="santa-y-escritorio">
          {/* Respaldo de silla real */}
          <path d="M40 245 Q40 205 90 205 H225 Q265 205 265 245 V445 H40 Z" fill="#5e1416" stroke="#c69749" strokeWidth="4" />

          {/* Cuerpo de Santa */}
          <g className="anim-santa-breathe">
            <path d="M58 455 C58 340 105 315 180 315 C255 315 302 340 302 455 Z" fill="#8f1d20" stroke="#4a0d0f" strokeWidth="3" />
            {/* Ribete blanco de piel */}
            <path d="M108 326 Q180 362 252 326" fill="none" stroke="#fcf1db" strokeWidth="22" strokeLinecap="round" />
            {/* Cinturón y hebilla */}
            <rect x="92" y="425" width="176" height="22" fill="#2a190d" />
            <rect x="160" y="420" width="38" height="32" rx="4" fill="none" stroke="#eab308" strokeWidth="5" />

            {/* Cabeza de Sir Nicolás */}
            <g className={estadoSanta === "escribiendo" ? "anim-santa-peek" : ""}>
              <circle cx="182" cy="242" r="52" fill="#f7cfb2" />
              <circle cx="152" cy="252" r="9" fill="#ea8c82" opacity="0.5" />
              <circle cx="212" cy="252" r="9" fill="#ea8c82" opacity="0.5" />

              {/* Ojos según estado */}
              {levantaCarta ? (
                <>
                  <path d="M155 236 Q165 224 175 236" fill="none" stroke="#3b2618" strokeWidth="4" strokeLinecap="round" />
                  <path d="M192 236 Q202 224 212 236" fill="none" stroke="#3b2618" strokeWidth="4" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx={estadoSanta === "escribiendo" ? 166 : 163} cy={estadoSanta === "escribiendo" ? 232 : 236} r="4.5" fill="#2b1b12" />
                  <circle cx={estadoSanta === "escribiendo" ? 203 : 200} cy={estadoSanta === "escribiendo" ? 232 : 236} r="4.5" fill="#2b1b12" />
                </>
              )}

              {/* Cejas */}
              <path d="M149 220 Q164 213 176 220" fill="none" stroke="#fcf1db" strokeWidth="6.5" strokeLinecap="round" />
              <path d="M189 220 Q202 213 216 220" fill="none" stroke="#fcf1db" strokeWidth="6.5" strokeLinecap="round" />

              {/* Nariz */}
              <circle cx="182" cy="246" r="8" fill="#e89a87" />

              {/* Barba abundante */}
              <path d="M126 250 C118 312 148 358 182 362 C216 358 246 312 238 250 C222 266 202 270 182 270 C162 270 142 266 126 250 Z" fill="#fcf1db" />
              <path d="M182 256 C165 252 150 264 140 274 C156 278 172 272 182 264 C192 272 208 278 224 274 C214 264 199 252 182 256 Z" fill="#ffffff" />

              {/* Gorro navideño y corona real */}
              <path d="M128 202 C134 152 172 136 218 148 C242 154 252 178 240 202 Z" fill="#9e1f22" />
              <circle cx="248" cy="186" r="11" fill="#fcf1db" />
              <polygon points="132,204 140,174 162,190 182,164 202,190 224,174 232,204" fill="#eab308" stroke="#9a6f1d" strokeWidth="2.5" />
              <rect x="126" y="198" width="112" height="16" rx="8" fill="#fcf1db" />
            </g>

            {/* Dragón bebé interactivo en el hombro derecho */}
            <g
              className="anim-dragon-bob cursor-pointer"
              onClick={activarFuegoDragon}
              style={{ pointerEvents: "all" }}
            >
              <title>Haz clic para que el dragón sople fuego</title>
              {/* Ala */}
              <path d="M306 286 C338 252 356 278 326 306 Z" fill="#4d7c49" stroke="#2e4f2b" strokeWidth="2" />
              {/* Cuerpo */}
              <ellipse cx="294" cy="312" rx="22" ry="26" fill="#5e9658" />
              <ellipse cx="290" cy="316" rx="12" ry="16" fill="#c7e0a8" />
              {/* Bufanda navideña */}
              <rect x="276" y="292" width="32" height="9" rx="4" fill="#b91c1c" />
              {/* Cabeza */}
              <circle cx="288" cy="274" r="19" fill="#68a662" />
              <path d="M278 258 L272 242 M294 256 L298 240" stroke="#eab308" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="282" cy="272" r="3.5" fill="#192b23" />
              {/* Llamita del dragón (se intensifica al hacer clic o enviar) */}
              <ellipse
                cx={dragonActivo ? 252 : 262}
                cy="276"
                rx={dragonActivo ? 16 : 6}
                ry={dragonActivo ? 9 : 4}
                fill="#fbbf24"
                className="candle-flame"
              />
              {dragonActivo && (
                <ellipse cx="242" cy="276" rx="10" ry="5" fill="#f97316" className="candle-flame" />
              )}
            </g>
          </g>

          {/* Escritorio tallado */}
          <rect x="0" y="455" width="525" height="22" rx="4" fill="#7c4a27" stroke="#3b200f" strokeWidth="2" />
          <rect x="15" y="477" width="490" height="205" fill="url(#deskWood)" stroke="#2b160a" strokeWidth="3" />
          {/* Tallados góticos del escritorio */}
          <path d="M60 645 V520 Q95 495 130 520 V645 Z" fill="none" stroke="#3b200f" strokeWidth="3" />
          <path d="M170 645 V520 Q205 495 240 520 V645 Z" fill="none" stroke="#3b200f" strokeWidth="3" />
          <path d="M280 645 V520 Q315 495 350 520 V645 Z" fill="none" stroke="#3b200f" strokeWidth="3" />
          <path d="M390 645 V520 Q425 495 460 520 V645 Z" fill="none" stroke="#3b200f" strokeWidth="3" />

          {/* Paño rojo real con copo dorado */}
          <path d="M70 460 H205 L220 620 L145 595 L80 625 Z" fill="#8f1d20" stroke="#c69749" strokeWidth="2" />
          <circle cx="145" cy="545" r="14" fill="none" stroke="#eab308" strokeWidth="2" strokeDasharray="3 3" />

          {/* Vela encendida sobre el escritorio */}
          <g transform="translate(425, 378)">
            <circle cx="18" cy="14" r="44" fill="url(#warmGlow)" className="candle-flame" />
            <ellipse cx="18" cy="76" rx="16" ry="5" fill="#d97706" />
            <rect x="11" y="26" width="14" height="50" rx="2" fill="#fcf1db" />
            <ellipse cx="18" cy="14" rx="6" ry="12" fill="#fbbf24" className="candle-flame" />
            <ellipse cx="18" cy="16" rx="3" ry="6" fill="#fffbeb" className="candle-flame" />
          </g>

          {/* Taza humeante y libros */}
          <rect x="15" y="422" width="110" height="33" rx="3" fill="#5c3318" stroke="#c69749" strokeWidth="1.5" />
          <rect x="148" y="420" width="32" height="35" rx="4" fill="#d97706" opacity="0.85" stroke="#fcf1db" strokeWidth="2" />

          {/* Pergamino / Pluma de Santa según el estado */}
          {estaLeyendo && (
            <g>
              <rect x="205" y="388" width="118" height="62" rx="6" fill="#f5e6c5" stroke="#9d7642" strokeWidth="2.5" />
              <line x1="220" y1="406" x2="306" y2="406" stroke="#8b6236" strokeWidth="3" />
              <line x1="220" y1="420" x2="296" y2="420" stroke="#8b6236" strokeWidth="3" />
              <line x1="220" y1="434" x2="275" y2="434" stroke="#8b6236" strokeWidth="3" />
              <circle cx="205" cy="422" r="11" fill="#f7cfb2" />
              <circle cx="323" cy="422" r="11" fill="#f7cfb2" />
            </g>
          )}

          {tienePluma && (
            <g>
              <rect x="205" y="405" width="126" height="44" rx="5" fill="#f5e6c5" stroke="#9d7642" strokeWidth="2.5" />
              <line x1="220" y1="420" x2="310" y2="420" stroke="#8b6236" strokeWidth="2.5" />
              {estaEscribiendo && (
                <line x1="220" y1="433" x2="295" y2="433" stroke="#7f1a1c" strokeWidth="3" />
              )}
              <g className={estaEscribiendo ? "anim-quill-write" : ""}>
                <path d="M295 432 L348 358 C358 368 346 394 312 428 Z" fill="#fcf1db" stroke="#c69749" strokeWidth="2" />
                <circle cx="295" cy="428" r="11" fill="#f7cfb2" />
              </g>
              {estaEscribiendo && (
                <g fill="#fbbf24">
                  <circle cx="235" cy="390" r="4" className="anim-sparkle-pop" />
                  <circle cx="280" cy="380" r="5" className="anim-sparkle-pop" />
                  <circle cx="328" cy="392" r="4" className="anim-sparkle-pop" />
                </g>
              )}
            </g>
          )}

          {levantaCarta && (
            <g className="anim-raise-letter">
              <rect x="205" y="346" width="126" height="78" rx="6" fill="#f7ebd0" stroke="#9d7642" strokeWidth="3" />
              <line x1="222" y1="366" x2="312" y2="366" stroke="#8b6236" strokeWidth="3" />
              <line x1="222" y1="382" x2="306" y2="382" stroke="#8b6236" strokeWidth="3" />
              <line x1="222" y1="398" x2="282" y2="398" stroke="#8b6236" strokeWidth="3" />
              <circle cx="308" cy="406" r="11" fill="#7f1a1c" stroke="#eab308" strokeWidth="2" />
              <circle cx="205" cy="392" r="11" fill="#f7cfb2" />
              <circle cx="331" cy="392" r="11" fill="#f7cfb2" />
              <circle cx="186" cy="336" r="4.5" fill="#fbbf24" className="anim-sparkle-pop" />
              <circle cx="348" cy="334" r="5" fill="#fbbf24" className="anim-sparkle-pop" />
            </g>
          )}

          {/* Farol en el suelo (izquierda abajo) */}
          <g transform="translate(38, 560)">
            <circle cx="34" cy="52" r="64" fill="url(#warmGlow)" className="candle-flame" />
            <polygon points="10,20 58,20 66,38 2,38" fill="#2b190d" stroke="#c69749" strokeWidth="2" />
            <rect x="8" y="38" width="52" height="72" fill="rgba(251, 191, 36, 0.22)" stroke="#c69749" strokeWidth="2.5" />
            <ellipse cx="34" cy="74" rx="9" ry="15" fill="#fbbf24" className="candle-flame" />
          </g>

          {/* Mesita frontal izquierda + Bola de nieve interactiva */}
          <rect x="0" y="730" width="320" height="80" fill="#4f2d18" stroke="#2b160a" strokeWidth="3" />
          <g
            transform="translate(152, 604)"
            className="cursor-pointer"
            onClick={agitarBolaNieve}
            style={{ pointerEvents: "all" }}
          >
            <title>Haz clic para agitar la bola de nieve</title>
            <ellipse cx="64" cy="128" rx="48" ry="14" fill="#3a2010" stroke="#c69749" strokeWidth="2" />
            <circle cx="64" cy="64" r="62" fill="rgba(219, 238, 255, 0.16)" stroke="#e2e8f0" strokeWidth="3" />
            {/* Pino y casita dentro de la bola */}
            <polygon points="48,104 64,46 80,104" fill="#1b4332" />
            <rect x="74" y="84" width="22" height="20" fill="#7c4a27" />
            <polygon points="71,84 85,70 99,84" fill="#991b1b" />
            {/* Copos dentro de la bola (se animan más rápido al hacer clic) */}
            <g fill="#ffffff" className={bolaAgitada ? "animate-bounce" : ""}>
              <circle cx="38" cy="48" r="2.2" />
              <circle cx="52" cy="30" r="2.5" />
              <circle cx="88" cy="44" r="2.2" />
              <circle cx="98" cy="64" r="2" />
              <circle cx="32" cy="80" r="2.5" />
              <circle cx="72" cy="24" r="2" />
            </g>
          </g>
        </g>
      </svg>

      {/* 3. Overlay oscuro cálido sutil hacia la derecha para legibilidad de los paneles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#140c07]/20 to-[#140c07]/50"
      />

      {/* 4. Destello mágico al enviar / responder */}
      {enviando && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-pulse bg-radial from-amber-400/20 via-transparent to-transparent"
        />
      )}

      {/* 5. Partículas doradas flotantes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {PARTICULAS_DORADAS.map((p, idx) => (
          <span
            key={`ember-${idx}`}
            className="magic-ember"
            style={
              {
                left: p.left,
                bottom: p.bottom,
                width: `${enviando ? p.size + 2 : p.size}px`,
                height: `${enviando ? p.size + 2 : p.size}px`,
                animationDuration: p.duration,
                animationDelay: p.delay,
                "--ember-drift": p.drift,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* 6. Nieve animada por toda la pantalla */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {COPOS_NIEVE.map((copo, idx) => (
          <span
            key={idx}
            className="snowflake"
            style={
              {
                left: copo.left,
                opacity: copo.opacity,
                fontSize: `${copo.size}px`,
                animationDuration: copo.duration,
                animationDelay: copo.delay,
                "--snow-drift": copo.drift,
              } as CSSProperties
            }
          >
            ❄
          </span>
        ))}
      </div>
    </div>
  );
}
