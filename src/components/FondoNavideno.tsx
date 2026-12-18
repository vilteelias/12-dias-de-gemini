import type { CSSProperties } from "react";

interface CopoNieve {
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  drift: string;
  desktopOnly?: boolean;
}

const COPOS_NIEVE: CopoNieve[] = [
  { left: "3%", size: 14, duration: "13s", delay: "-2s", opacity: 0.85, drift: "16px" },
  { left: "10%", size: 17, duration: "17s", delay: "-9s", opacity: 0.7, drift: "-14px", desktopOnly: true },
  { left: "17%", size: 12, duration: "12s", delay: "-5s", opacity: 0.8, drift: "12px" },
  { left: "24%", size: 18, duration: "19s", delay: "-14s", opacity: 0.65, drift: "-18px", desktopOnly: true },
  { left: "31%", size: 13, duration: "14s", delay: "-7s", opacity: 0.85, drift: "14px" },
  { left: "38%", size: 16, duration: "16s", delay: "-3s", opacity: 0.75, drift: "-12px", desktopOnly: true },
  { left: "46%", size: 12, duration: "11s", delay: "-10s", opacity: 0.8, drift: "16px" },
  { left: "54%", size: 17, duration: "18s", delay: "-6s", opacity: 0.7, drift: "-15px", desktopOnly: true },
  { left: "61%", size: 14, duration: "15s", delay: "-12s", opacity: 0.85, drift: "12px" },
  { left: "68%", size: 19, duration: "20s", delay: "-4s", opacity: 0.65, drift: "-14px", desktopOnly: true },
  { left: "75%", size: 13, duration: "13s", delay: "-8s", opacity: 0.8, drift: "14px" },
  { left: "82%", size: 16, duration: "16s", delay: "-15s", opacity: 0.75, drift: "-16px", desktopOnly: true },
  { left: "89%", size: 14, duration: "14s", delay: "-1s", opacity: 0.85, drift: "10px" },
  { left: "95%", size: 17, duration: "18s", delay: "-11s", opacity: 0.7, drift: "-12px", desktopOnly: true },
];

function CopoSvg({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TrineoYRenosSvg() {
  return (
    <svg
      width="220"
      height="64"
      viewBox="0 0 220 64"
      fill="none"
      aria-hidden="true"
      className="h-12 w-auto sm:h-16"
    >
      {/* Riendas */}
      <path
        d="M58 34 C85 38, 108 36, 130 28 M58 34 C115 41, 150 37, 178 28"
        stroke="#FCF1DB"
        strokeWidth="1.4"
        strokeDasharray="3 2"
        opacity="0.7"
      />
      {/* Trineo */}
      <path
        d="M14 48 H58 C64 48, 68 44, 68 39"
        stroke="#FCF1DB"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M22 48 L26 40 M48 48 L50 40"
        stroke="#FCF1DB"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M16 40 H56 L60 28 H44 C40 34, 28 34, 22 25 H16 Z"
        fill="#b83235"
      />
      {/* Silueta de Santa en el trineo */}
      <circle cx="30" cy="21" r="5" fill="#FCF1DB" />
      <path d="M25 19 L30 10 L36 18 Z" fill="#b83235" />
      <circle cx="30" cy="10" r="2" fill="#FCF1DB" />
      {/* Saco */}
      <circle cx="21" cy="27" r="6" fill="#7B925E" />

      {/* Reno 1 */}
      <g transform="translate(110, 12)">
        <ellipse cx="18" cy="22" rx="11" ry="6" fill="#d9c3a3" />
        <path
          d="M25 19 L30 10 M30 10 L35 12"
          stroke="#d9c3a3"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="32" cy="10" r="4" fill="#d9c3a3" />
        {/* Astas */}
        <path
          d="M31 6 L29 0 M29 3 L26 2 M33 6 L36 1 M35 3 L38 3"
          stroke="#FCF1DB"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Patas */}
        <path
          d="M11 26 L7 36 M15 27 L14 37 M23 27 L27 36 M26 26 L32 34"
          stroke="#d9c3a3"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>

      {/* Reno guía (Rodolfo) */}
      <g transform="translate(162, 10)">
        <ellipse cx="18" cy="22" rx="11" ry="6" fill="#e6d2b5" />
        <path
          d="M25 19 L30 10 M30 10 L35 12"
          stroke="#e6d2b5"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="32" cy="10" r="4" fill="#e6d2b5" />
        {/* Nariz roja brillante */}
        <circle cx="36.5" cy="11.5" r="2.6" fill="#ef4444" />
        {/* Astas */}
        <path
          d="M31 6 L29 0 M29 3 L26 2 M33 6 L36 1 M35 3 L38 3"
          stroke="#FCF1DB"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Patas */}
        <path
          d="M11 26 L7 36 M15 27 L14 37 M23 27 L27 36 M26 26 L32 34"
          stroke="#e6d2b5"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function ElfosSvg() {
  return (
    <svg
      width="136"
      height="56"
      viewBox="0 0 136 56"
      fill="none"
      aria-hidden="true"
      className="h-11 w-auto sm:h-14"
    >
      {/* Elfo 1 */}
      <g transform="translate(8, 4)">
        <path d="M16 2 L8 15 H24 Z" fill="#7B925E" />
        <circle cx="16" cy="2" r="2.2" fill="#FCF1DB" />
        <circle cx="16" cy="20" r="5.5" fill="#f0d5b8" />
        <path d="M9 26 H23 L26 42 H6 Z" fill="#7B925E" />
        <rect x="9" y="34" width="14" height="2.5" fill="#FCF1DB" />
        <path
          d="M12 42 L10 50 M20 42 L22 50"
          stroke="#b83235"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* Regalo entre los elfos */}
      <g transform="translate(54, 28)">
        <rect width="22" height="20" rx="2" fill="#b83235" />
        <rect x="9.5" width="3" height="20" fill="#FCF1DB" />
        <rect y="8.5" width="22" height="3" fill="#FCF1DB" />
        <path
          d="M11 0 C8 -4, 4 -2, 7 0 M11 0 C14 -4, 18 -2, 15 0"
          stroke="#FCF1DB"
          strokeWidth="1.8"
          fill="none"
        />
      </g>

      {/* Elfo 2 */}
      <g transform="translate(90, 6)">
        <path d="M16 2 L8 15 H24 Z" fill="#b83235" />
        <circle cx="16" cy="2" r="2.2" fill="#FCF1DB" />
        <circle cx="16" cy="20" r="5.5" fill="#f0d5b8" />
        <path d="M9 26 H23 L25 40 H7 Z" fill="#7B925E" />
        <rect x="9" y="33" width="14" height="2.5" fill="#FCF1DB" />
        <path
          d="M12 40 L10 48 M20 40 L22 48"
          stroke="#FCF1DB"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

const PARTICULAS_DORADAS = [
  { left: "8%", bottom: "14%", size: 5, duration: "6.5s", delay: "-1s", drift: "16px" },
  { left: "16%", bottom: "26%", size: 4, duration: "8s", delay: "-3s", drift: "-12px" },
  { left: "24%", bottom: "10%", size: 6, duration: "7.2s", delay: "-5s", drift: "20px" },
  { left: "42%", bottom: "12%", size: 4, duration: "8.5s", delay: "-2s", drift: "-14px" },
  { left: "63%", bottom: "18%", size: 5, duration: "7.4s", delay: "-4s", drift: "14px" },
  { left: "78%", bottom: "10%", size: 6, duration: "6.8s", delay: "-2.5s", drift: "-18px" },
  { left: "91%", bottom: "22%", size: 4, duration: "7.8s", delay: "-6s", drift: "12px" },
];

function CastilloNevadoSvg() {
  return (
    <svg
      viewBox="0 0 420 260"
      fill="none"
      aria-hidden="true"
      className="h-56 w-auto opacity-35 sm:h-72 lg:h-80 lg:opacity-45"
    >
      {/* Luna / halo invernal */}
      <circle cx="315" cy="64" r="34" fill="#FCF1DB" opacity="0.16" />
      <circle cx="315" cy="64" r="22" fill="#FCF1DB" opacity="0.25" />
      {/* Montañas nevadas */}
      <path d="M0 260 L95 160 L195 260 Z" fill="#0d1829" />
      <path d="M135 260 L250 140 L370 260 Z" fill="#101f33" />
      <path d="M270 260 L375 155 L420 205 L420 260 Z" fill="#0b1524" />
      {/* Torres del castillo */}
      <rect x="210" y="135" width="28" height="105" fill="#17283f" />
      <polygon points="205,135 224,95 243,135" fill="#223754" />
      <rect x="252" y="108" width="40" height="132" fill="#1b2f4a" />
      <polygon points="246,108 272,54 298,108" fill="#274062" />
      <rect x="304" y="128" width="32" height="112" fill="#16263d" />
      <polygon points="298,128 320,82 342,128" fill="#223754" />
      {/* Muralla */}
      <rect x="192" y="176" width="164" height="64" fill="#132236" />
      {/* Ventanas cálidas iluminadas */}
      <rect x="267" y="124" width="10" height="16" rx="5" fill="#f5b942" opacity="0.85" />
      <rect x="220" y="152" width="8" height="12" rx="4" fill="#f5b942" opacity="0.75" />
      <rect x="316" y="148" width="8" height="12" rx="4" fill="#f5b942" opacity="0.75" />
      <rect x="242" y="194" width="10" height="14" rx="5" fill="#f5b942" opacity="0.65" />
      <rect x="288" y="194" width="10" height="14" rx="5" fill="#f5b942" opacity="0.65" />
      {/* Pinos nevados */}
      <polygon points="60,260 80,205 100,260" fill="#152b26" />
      <polygon points="105,260 128,195 151,260" fill="#19332c" />
      <polygon points="355,260 378,200 401,260" fill="#152b26" />
    </svg>
  );
}

export function FondoNavideno() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Brillo cálido de chimenea / velas a la izquierda */}
      <div
        className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(245, 166, 66, 0.55) 0%, rgba(127, 26, 28, 0.25) 55%, transparent 100%)",
        }}
      />

      {/* Castillo nevado nocturno a la derecha */}
      <div className="absolute right-0 bottom-0">
        <CastilloNevadoSvg />
      </div>

      {/* Farol con vela titilante en esquina inferior derecha (desktop) */}
      <div className="hidden lg:block absolute right-8 bottom-8 opacity-75">
        <svg width="46" height="68" viewBox="0 0 46 68" fill="none">
          <path d="M18 8 H28 L33 18 H13 Z" fill="#3a2818" stroke="#c69749" strokeWidth="1.5" />
          <rect x="13" y="18" width="20" height="34" rx="2" fill="rgba(245, 185, 66, 0.14)" stroke="#c69749" strokeWidth="1.8" />
          <rect x="10" y="52" width="26" height="6" rx="2" fill="#3a2818" stroke="#c69749" strokeWidth="1.4" />
          <rect x="20" y="37" width="6" height="14" rx="1" fill="#FCF1DB" />
          <ellipse cx="23" cy="31" rx="4" ry="7" fill="#fbbf24" className="candle-flame" />
          <ellipse cx="23" cy="32" rx="2" ry="4" fill="#fffbeb" className="candle-flame" />
        </svg>
      </div>

      {/* Partículas doradas mágicas */}
      {PARTICULAS_DORADAS.map((p, idx) => (
        <span
          key={`ember-${idx}`}
          className="magic-ember"
          style={
            {
              left: p.left,
              bottom: p.bottom,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: p.duration,
              animationDelay: p.delay,
              "--ember-drift": p.drift,
            } as CSSProperties
          }
        />
      ))}

      {COPOS_NIEVE.map((copo, idx) => (
        <span
          key={idx}
          className={`snowflake ${copo.desktopOnly ? "hidden sm:block" : ""}`}
          style={
            {
              left: copo.left,
              opacity: copo.opacity,
              animationDuration: copo.duration,
              animationDelay: copo.delay,
              "--snow-drift": copo.drift,
            } as CSSProperties
          }
        >
          <CopoSvg size={copo.size} />
        </span>
      ))}

      {/* Trineo y renos SVG pasando limpiamente debajo del encabezado */}
      <div
        className="bg-parade-right top-48 opacity-40 sm:top-36 sm:opacity-45"
        style={{ animationDuration: "28s", animationDelay: "-5s" }}
      >
        <TrineoYRenosSvg />
      </div>

      {/* Elfos SVG con regalo pasando en la parte inferior */}
      <div
        className="bg-parade-left bottom-6 opacity-35 sm:opacity-40"
        style={{ animationDuration: "34s", animationDelay: "-14s" }}
      >
        <ElfosSvg />
      </div>
    </div>
  );
}

const LUCES_LED = [
  { color: "#f59e0b", glow: "rgba(245, 158, 11, 0.9)", delay: "0s" },
  { color: "#ef4444", glow: "rgba(239, 68, 68, 0.85)", delay: "0.4s" },
  { color: "#fde047", glow: "rgba(253, 224, 71, 0.9)", delay: "0.8s", desktopOnly: true },
  { color: "#4ade80", glow: "rgba(74, 222, 128, 0.85)", delay: "1.2s" },
  { color: "#f59e0b", glow: "rgba(245, 158, 11, 0.9)", delay: "1.6s", desktopOnly: true },
  { color: "#ef4444", glow: "rgba(239, 68, 68, 0.85)", delay: "0.2s" },
  { color: "#fde047", glow: "rgba(253, 224, 71, 0.9)", delay: "0.9s" },
  { color: "#4ade80", glow: "rgba(74, 222, 128, 0.85)", delay: "1.4s", desktopOnly: true },
  { color: "#f59e0b", glow: "rgba(245, 158, 11, 0.9)", delay: "0.6s" },
  { color: "#ef4444", glow: "rgba(239, 68, 68, 0.85)", delay: "1.1s", desktopOnly: true },
  { color: "#fde047", glow: "rgba(253, 224, 71, 0.9)", delay: "1.7s" },
  { color: "#4ade80", glow: "rgba(74, 222, 128, 0.85)", delay: "0.3s", desktopOnly: true },
  { color: "#f59e0b", glow: "rgba(245, 158, 11, 0.9)", delay: "1.0s" },
  { color: "#ef4444", glow: "rgba(239, 68, 68, 0.85)", delay: "1.5s" },
];

export function LucesNavidad() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-20 w-full overflow-hidden border-b border-[#c69749]/35 bg-gradient-to-b from-[#13291f] via-[#183526] to-[#112219] py-1.5 shadow-md"
    >
      <div className="mx-auto flex max-w-6xl items-start justify-between px-4 sm:px-8">
        {LUCES_LED.map((luz, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-center ${luz.desktopOnly ? "hidden sm:flex" : "flex"}`}
          >
            <span className="h-1.5 w-2 rounded-t-xs bg-[#563A25]" />
            <span
              className="led-bulb h-3.5 w-2.5 rounded-full"
              style={{
                backgroundColor: luz.color,
                boxShadow: `0 0 12px 3px ${luz.glow}`,
                animationDelay: luz.delay,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
