"use client";

export type EstadoSanta =
  | "normal"
  | "escribiendo"
  | "enviando"
  | "respondiendo"
  | "recibida";

const TEXTOS_ESTADO: Record<
  EstadoSanta,
  { titulo: string; detalle: string; icono: string }
> = {
  normal: {
    icono: "📜",
    titulo: "Sir Nicolás del Norte",
    detalle: "Leyendo tranquilamente junto al fuego",
  },
  escribiendo: {
    icono: "👀",
    titulo: "Atento a tu pergamino",
    detalle: "Levanta la mirada mientras escribes",
  },
  enviando: {
    icono: "🪶",
    titulo: "Recibiendo tu misiva",
    detalle: "Deja el pergamino y toma su pluma real",
  },
  respondiendo: {
    icono: "✨",
    titulo: "Forjando tu respuesta",
    detalle: "Escribiendo su contestación con tinta mágica",
  },
  recibida: {
    icono: "💌",
    titulo: "¡Misiva sellada!",
    detalle: "Levanta la carta satisfecho desde el Polo Norte",
  },
};

export function SantaAnimado({ estado }: { estado: EstadoSanta }) {
  const info = TEXTOS_ESTADO[estado];
  const estaLeyendo = estado === "normal" || estado === "escribiendo";
  const tienePluma = estado === "enviando" || estado === "respondiendo";
  const estaEscribiendo = estado === "respondiendo";
  const levantaCarta = estado === "recibida";

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-[270px] rounded-3xl border border-[#c69749]/45 bg-[#121f2e]/85 p-3 shadow-[0_18px_36px_rgba(6,10,18,0.55)] backdrop-blur-sm">
        {/* Aura cálida detrás de Santa */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-6 h-36 rounded-full opacity-55 blur-2xl"
          style={{
            background:
              estado === "respondiendo"
                ? "radial-gradient(circle, rgba(251, 191, 36, 0.55) 0%, rgba(127, 26, 28, 0.25) 70%, transparent 100%)"
                : "radial-gradient(circle, rgba(245, 166, 66, 0.4) 0%, transparent 75%)",
          }}
        />

        <svg
          viewBox="0 0 240 235"
          className="relative z-10 h-auto w-full drop-shadow-md"
          role="img"
          aria-label={`Ilustración animada de Santa Claus: ${info.detalle}`}
        >
          {/* Arco de piedra de fondo */}
          <path
            d="M22 190 V80 C22 30, 218 30, 218 80 V190 Z"
            fill="#192a3d"
            stroke="#364f6b"
            strokeWidth="2"
          />

          {/* Cuerpo y túnica real */}
          <g className="anim-santa-breathe">
            {/* Capa / hombros rojos */}
            <path
              d="M52 178 C52 128, 78 112, 120 112 C162 112, 188 128, 188 178 Z"
              fill="#8f1d20"
              stroke="#5b1012"
              strokeWidth="2"
            />
            {/* Ribete de piel blanca */}
            <path
              d="M84 118 C98 134, 142 134, 156 118"
              fill="none"
              stroke="#FCF1DB"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {/* Detalle dorado en el pecho */}
            <path
              d="M120 128 V178"
              stroke="#d4a24c"
              strokeWidth="3"
              strokeDasharray="4 4"
            />

            {/* Cabeza de Santa (con animación de levantar la mirada cuando el usuario escribe) */}
            <g className={estado === "escribiendo" ? "anim-santa-peek" : ""}>
              {/* Rostro */}
              <circle cx="120" cy="84" r="28" fill="#f7cfb2" />
              {/* Mejillas rosadas */}
              <circle cx="104" cy="88" r="5" fill="#ea8c82" opacity="0.55" />
              <circle cx="136" cy="88" r="5" fill="#ea8c82" opacity="0.55" />

              {/* Ojos según estado */}
              {estado === "recibida" ? (
                <>
                  <path
                    d="M105 80 Q110 74 115 80"
                    fill="none"
                    stroke="#3b2618"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M125 80 Q130 74 135 80"
                    fill="none"
                    stroke="#3b2618"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </>
              ) : (
                <>
                  <circle
                    cx={estado === "escribiendo" ? 110 : 109}
                    cy={estado === "escribiendo" ? 78 : 80}
                    r="2.6"
                    fill="#2b1b12"
                  />
                  <circle
                    cx={estado === "escribiendo" ? 130 : 131}
                    cy={estado === "escribiendo" ? 78 : 80}
                    r="2.6"
                    fill="#2b1b12"
                  />
                </>
              )}

              {/* Cejas blancas */}
              <path
                d="M102 72 Q109 69 115 72"
                fill="none"
                stroke="#FCF1DB"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M125 72 Q131 69 138 72"
                fill="none"
                stroke="#FCF1DB"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Nariz */}
              <circle cx="120" cy="86" r="4.5" fill="#e89a87" />

              {/* Barba blanca abundante */}
              <path
                d="M90 88 C86 118, 102 142, 120 144 C138 142, 154 118, 150 88 C142 96, 132 98, 120 98 C108 98, 98 96, 90 88 Z"
                fill="#FCF1DB"
              />
              {/* Bigote */}
              <path
                d="M120 91 C111 89, 103 95, 98 100 C106 102, 114 99, 120 95 C126 99, 134 102, 142 100 C137 95, 129 89, 120 91 Z"
                fill="#ffffff"
              />
              {/* Sonrisa en estado recibida */}
              {estado === "recibida" && (
                <path
                  d="M113 102 Q120 109 127 102"
                  fill="none"
                  stroke="#7F1A1C"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              )}

              {/* Gorro navideño con corona real */}
              <path
                d="M92 64 C95 40, 114 30, 136 36 C148 40, 154 52, 148 64 Z"
                fill="#9e1f22"
              />
              <circle cx="152" cy="54" r="6" fill="#FCF1DB" />
              {/* Corona dorada */}
              <polygon
                points="94,65 98,50 109,58 120,46 131,58 142,50 146,65"
                fill="#e8b84b"
                stroke="#9a6f1d"
                strokeWidth="1.5"
              />
              <rect
                x="91"
                y="62"
                width="58"
                height="9"
                rx="4"
                fill="#FCF1DB"
              />
            </g>

            {/* Pequeño dragón verde en el hombro derecho */}
            <g className="anim-dragon-bob">
              {/* Ala */}
              <path
                d="M188 104 C202 90, 210 102, 198 114 Z"
                fill="#4d7c49"
                stroke="#2e4f2b"
                strokeWidth="1.2"
              />
              {/* Cuerpo */}
              <ellipse cx="182" cy="116" rx="11" ry="13" fill="#5e9658" />
              <ellipse cx="180" cy="118" rx="6" ry="8" fill="#c7e0a8" />
              {/* Cabeza */}
              <circle cx="180" cy="100" r="9" fill="#68a662" />
              {/* Cuernitos dorados */}
              <path
                d="M175 93 L172 86 M183 92 L185 85"
                stroke="#e8b84b"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Ojo del dragón */}
              <circle cx="177" cy="99" r="1.8" fill="#192B23" />
              {/* Chispita de fuego */}
              <circle
                cx="167"
                cy="101"
                r="2.5"
                fill="#fbbf24"
                className="candle-flame"
              />
            </g>
          </g>

          {/* Escritorio de madera */}
          <rect
            x="16"
            y="174"
            width="208"
            height="42"
            rx="6"
            fill="#56351d"
            stroke="#8a5a32"
            strokeWidth="2"
          />
          <rect x="16" y="174" width="208" height="8" rx="3" fill="#704626" />

          {/* Bola de nieve en el escritorio (izquierda) */}
          <g transform="translate(26, 134)">
            <ellipse cx="20" cy="39" rx="15" ry="5" fill="#3a2312" />
            <circle
              cx="20"
              cy="22"
              r="16"
              fill="rgba(219, 238, 255, 0.22)"
              stroke="#cde7ff"
              strokeWidth="1.5"
            />
            <polygon points="20,12 13,29 27,29" fill="#2d6a4f" />
            <circle cx="15" cy="19" r="1.2" fill="#ffffff" />
            <circle cx="25" cy="23" r="1.2" fill="#ffffff" />
            <circle cx="20" cy="15" r="1.2" fill="#ffffff" />
          </g>

          {/* Tintero y vela en el escritorio (derecha) */}
          <g transform="translate(182, 138)">
            {/* Vela */}
            <rect x="12" y="14" width="8" height="22" rx="1" fill="#FCF1DB" />
            <ellipse
              cx="16"
              cy="9"
              rx="3.5"
              ry="6"
              fill="#fbbf24"
              className="candle-flame"
            />
            {/* Tintero */}
            <rect x="0" y="24" width="10" height="12" rx="2" fill="#1e293b" stroke="#94a3b8" strokeWidth="1" />
          </g>

          {/* Pergamino en el escritorio / manos según estado */}
          {estaLeyendo && (
            <g>
              <rect
                x="84"
                y="148"
                width="72"
                height="36"
                rx="4"
                fill="#F5E6C5"
                stroke="#9D7642"
                strokeWidth="1.8"
              />
              <line x1="94" y1="158" x2="146" y2="158" stroke="#8b6236" strokeWidth="2" />
              <line x1="94" y1="166" x2="140" y2="166" stroke="#8b6236" strokeWidth="2" />
              <line x1="94" y1="174" x2="128" y2="174" stroke="#8b6236" strokeWidth="2" />
              {/* Manos sosteniendo el pergamino */}
              <circle cx="84" cy="166" r="6" fill="#f7cfb2" />
              <circle cx="156" cy="166" r="6" fill="#f7cfb2" />
            </g>
          )}

          {tienePluma && (
            <g>
              {/* Pergamino sobre el escritorio */}
              <rect
                x="80"
                y="156"
                width="78"
                height="26"
                rx="3"
                fill="#F5E6C5"
                stroke="#9D7642"
                strokeWidth="1.8"
              />
              <line x1="90" y1="165" x2="144" y2="165" stroke="#8b6236" strokeWidth="1.8" />
              {estaEscribiendo && (
                <line x1="90" y1="173" x2="132" y2="173" stroke="#7F1A1C" strokeWidth="2" />
              )}

              {/* Pluma real (animada al escribir) */}
              <g className={estaEscribiendo ? "anim-quill-write" : ""}>
                <path
                  d="M142 168 L174 126 C180 132, 174 148, 152 166 Z"
                  fill="#FCF1DB"
                  stroke="#c69749"
                  strokeWidth="1.4"
                />
                <line
                  x1="140"
                  y1="170"
                  x2="172"
                  y2="128"
                  stroke="#9D7642"
                  strokeWidth="1.5"
                />
                <circle cx="144" cy="166" r="6" fill="#f7cfb2" />
              </g>

              {/* Chispas mágicas cuando la IA está respondiendo */}
              {estaEscribiendo && (
                <g fill="#fbbf24">
                  <circle cx="96" cy="146" r="2.5" className="anim-sparkle-pop" />
                  <circle cx="126" cy="140" r="3" className="anim-sparkle-pop" />
                  <circle cx="164" cy="144" r="2.2" className="anim-sparkle-pop" />
                </g>
              )}
            </g>
          )}

          {levantaCarta && (
            <g className="anim-raise-letter">
              <rect
                x="82"
                y="126"
                width="76"
                height="48"
                rx="4"
                fill="#F7EBD0"
                stroke="#9D7642"
                strokeWidth="2"
              />
              <line x1="92" y1="138" x2="146" y2="138" stroke="#8b6236" strokeWidth="2" />
              <line x1="92" y1="147" x2="142" y2="147" stroke="#8b6236" strokeWidth="2" />
              <line x1="92" y1="156" x2="126" y2="156" stroke="#8b6236" strokeWidth="2" />
              {/* Sello de lacre rojo */}
              <circle cx="144" cy="162" r="7" fill="#7F1A1C" stroke="#e8b84b" strokeWidth="1.4" />
              {/* Manos levantando la carta */}
              <circle cx="82" cy="154" r="6.5" fill="#f7cfb2" />
              <circle cx="158" cy="154" r="6.5" fill="#f7cfb2" />
              {/* Estrellitas de satisfacción */}
              <circle cx="70" cy="122" r="2.5" fill="#fbbf24" className="anim-sparkle-pop" />
              <circle cx="170" cy="120" r="3" fill="#fbbf24" className="anim-sparkle-pop" />
            </g>
          )}
        </svg>

        {/* Indicador de estado de Santa */}
        <div className="mt-2 rounded-xl border border-[#c69749]/40 bg-[#18293b]/95 px-3 py-2 text-center">
          <p className="text-xs font-bold tracking-wide text-[#F5E6C5]">
            <span aria-hidden="true" className="mr-1.5">
              {info.icono}
            </span>
            {info.titulo}
          </p>
          <p className="mt-0.5 text-[11px] text-[#cbd5e1]">{info.detalle}</p>
        </div>
      </div>
    </div>
  );
}
