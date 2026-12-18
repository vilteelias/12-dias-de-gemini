"use client";

import { useEffect, useState, type FormEvent } from "react";
import { MedievalBackdrop } from "@/components/MedievalBackdrop";
import type { CartaResumen } from "@/lib/santa";

const MAX_CARTA_LENGTH = 500;

const SUGERENCIAS_RAPIDAS = [
  "Deseo salud, paz y abrigo para todo mi linaje y seres queridos.",
  "Este año mantuve mi palabra con honor y agradezco lo vivido.",
  "Me haría gran ilusión recibir un libro de gestas o un presente forjado.",
  "¡Un saludo respetuoso para tus dragones mensajeros y elfos herreros!",
];

type TabBuzon = "postal" | "recientes";

function IconoPergamino({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4" />
      <path d="M19 17V5a2 2 0 0 0-2-2H4" />
      <path d="M15 8h-5" />
      <path d="M15 12h-5" />
    </svg>
  );
}

function IconoPluma({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
      <line x1="16" y1="8" x2="2" y2="22" />
      <line x1="17.5" y1="15" x2="9" y2="15" />
    </svg>
  );
}

function IconoBuzon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function IconoEstrella({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
  );
}

function IconoLlama({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  );
}

function IconoCopo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <line x1="2" x2="22" y1="12" y2="12" />
      <line x1="12" x2="12" y1="2" y2="22" />
      <path d="m20 16-4-4 4-4" />
      <path d="m4 8 4 4-4 4" />
      <path d="m16 4-4 4-4-4" />
      <path d="m8 20 4-4 4 4" />
    </svg>
  );
}

function formatearFecha(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function Home() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");

  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [tabActiva, setTabActiva] = useState<TabBuzon>("postal");
  const [postalActual, setPostalActual] = useState<CartaResumen | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaResumen[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(false);

  async function cargarCartasRecientes() {
    setCargandoRecientes(true);
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { cartas?: CartaResumen[] };
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } catch {
      // Ignoramos errores silenciosos al refrescar el historial
    } finally {
      setCargandoRecientes(false);
    }
  }

  useEffect(() => {
    let activo = true;
    fetch("/api/cartas", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { cartas?: CartaResumen[] } | null) => {
        if (activo && data && Array.isArray(data.cartas)) {
          setCartasRecientes(data.cartas);
        }
      })
      .catch(() => {
        // Ignoramos errores silenciosos al cargar el historial inicial
      });
    return () => {
      activo = false;
    };
  }, []);

  function aplicarSugerencia(texto: string) {
    setError(null);
    setCarta((prev) => {
      const limpio = prev.trim();
      if (!limpio) return texto.slice(0, MAX_CARTA_LENGTH);
      if (limpio.includes(texto)) return prev;
      const combinado = `${limpio} ${texto}`;
      return combinado.slice(0, MAX_CARTA_LENGTH);
    });
  }

  async function manejarEnvio(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
      setError(
        "Por favor completa tu nombre, tu reino o ciudad y tu carta antes de enviarla."
      );
      return;
    }

    if (cartaLimpia.length > MAX_CARTA_LENGTH) {
      setError(`Tu pergamino no puede superar los ${MAX_CARTA_LENGTH} caracteres.`);
      return;
    }

    setEnviando(true);
    setTabActiva("postal");

    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          carta: cartaLimpia,
        }),
      });

      const data = (await res.json()) as {
        carta?: CartaResumen;
        error?: string;
      };

      if (!res.ok || !data.carta) {
        setError(
          data.error ?? "No pudimos entregar tu carta. Inténtalo de nuevo."
        );
        return;
      }

      setPostalActual(data.carta);
      setCarta("");
      await cargarCartasRecientes();
    } catch {
      setError(
        "Ocurrió un problema de conexión con la Fortaleza Helada. Inténtalo nuevamente."
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden text-[#2c1a0e]">
      <MedievalBackdrop intensificar={enviando} />

      <header className="relative z-10 mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-stretch justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-1 items-center justify-between gap-4 rounded-2xl border border-[#c69749]/40 bg-[#19100a]/70 px-6 py-4 text-[#fcf1db] shadow-lg backdrop-blur-sm">
            <div>
              <span className="inline-flex items-center rounded-full border border-[#c69749]/50 bg-[#7f1a1c]/90 px-3 py-0.5 font-serif text-[11px] font-bold tracking-wider text-[#fcf1db] uppercase">
                Real Cancillería de la Fortaleza Helada
              </span>
              <h1 className="mt-1.5 font-serif text-2xl font-bold tracking-tight text-[#f7e9cc] sm:text-4xl">
                La Correspondencia de Santa
              </h1>
              <p className="mt-1 text-xs text-[#e2c896] sm:text-sm">
                Envía tu pergamino a Sir Nicolás del Norte y recibe respuesta por
                correo de dragón al instante.
              </p>
            </div>
            <div
              aria-hidden="true"
              className="wax-seal hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#c69749]/75 text-[#e2c896] sm:flex"
            >
              <IconoCopo className="h-5 w-5" />
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#c69749]/40 bg-[#19100a]/70 px-5 py-3.5 text-sm text-[#fcf1db] shadow-lg backdrop-blur-sm">
            <span className="text-[#c69749]" aria-hidden="true">
              <IconoLlama className="h-6 w-6" />
            </span>
            <div>
              <p className="font-serif text-xs font-bold text-[#f7e9cc] sm:text-sm">
                Correo de dragones activo
              </p>
              <p className="text-xs text-[#e2c896]">
                Mensajeros alados listos hoy mismo
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-start gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:gap-7 lg:px-8">
        {/* Panel izquierdo: Redacta tu Pergamino */}
        <section
          aria-labelledby="titulo-formulario"
          className="parchment-panel rounded-2xl p-5 sm:p-6 lg:col-span-6"
        >
          <div className="mb-4 border-b border-[#7c5329]/45 pb-3">
            <h2
              id="titulo-formulario"
              className="flex items-center gap-2 font-serif text-xl font-bold text-[#2b170b] sm:text-2xl"
            >
              <IconoPergamino className="h-5 w-5 shrink-0 text-[#7c5329]" />
              <span>Redacta tu Pergamino</span>
            </h2>
            <p className="mt-1 text-xs text-[#54351d] sm:text-sm">
              Escribe tu nombre y tu tierra para que los dragones encuentren tu
              hogar.
            </p>
          </div>

          <form onSubmit={manejarEnvio} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="nombre"
                  className="mb-1 block text-xs font-bold text-[#3a2210]"
                >
                  Tu nombre o título
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  maxLength={80}
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej. Sir Chizzo"
                  className="w-full rounded-xl border border-[#7c5329] bg-[#2d2218] px-3 py-2 text-sm text-[#fcf1db] placeholder:text-[#bfa782] focus:border-[#c69749] focus:ring-2 focus:ring-[#7f1a1c]/40 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="ciudad"
                  className="mb-1 block text-xs font-bold text-[#3a2210]"
                >
                  Tu reino o ciudad
                </label>
                <input
                  id="ciudad"
                  name="ciudad"
                  type="text"
                  required
                  maxLength={80}
                  value={ciudad}
                  onChange={(e) => setCiudad(e.target.value)}
                  placeholder="Ej. Comodoro Rivadavia"
                  className="w-full rounded-xl border border-[#7c5329] bg-[#2d2218] px-3 py-2 text-sm text-[#fcf1db] placeholder:text-[#bfa782] focus:border-[#c69749] focus:ring-2 focus:ring-[#7f1a1c]/40 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between gap-2">
                <label
                  htmlFor="carta"
                  className="block text-xs font-bold text-[#3a2210]"
                >
                  Tu carta para Sir Nicolás
                </label>
                <span
                  className={`text-xs font-bold ${
                    carta.length > MAX_CARTA_LENGTH
                      ? "text-[#7f1a1c]"
                      : "text-[#634224]"
                  }`}
                >
                  {carta.length} / {MAX_CARTA_LENGTH}
                </span>
              </div>
              <textarea
                id="carta"
                name="carta"
                required
                rows={4}
                maxLength={MAX_CARTA_LENGTH}
                value={carta}
                onChange={(e) => setCarta(e.target.value)}
                placeholder="Querido Sir Nicolás, desde estas tierras quiero contarte..."
                className="w-full resize-y rounded-xl border border-[#7c5329] bg-[#2d2218] px-3 py-2.5 text-sm leading-relaxed text-[#fcf1db] placeholder:text-[#bfa782] focus:border-[#c69749] focus:ring-2 focus:ring-[#7f1a1c]/40 focus:outline-none"
              />
            </div>

            <div>
              <p className="mb-1.5 font-serif text-[11px] font-bold tracking-wide text-[#54351d] uppercase">
                Inspiración del escribano
              </p>
              <div className="flex flex-col gap-1.5">
                {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
                  <button
                    key={sugerencia}
                    type="button"
                    onClick={() => aplicarSugerencia(sugerencia)}
                    className="flex items-center gap-2 rounded-lg border border-[#7c5329]/80 bg-[#2d2218]/90 px-3 py-1.5 text-left text-xs font-medium text-[#fcf1db] transition hover:border-[#c69749] hover:bg-[#7f1a1c] active:scale-[0.99]"
                  >
                    <IconoEstrella className="h-3.5 w-3.5 shrink-0 text-[#c69749]" />
                    <span>{sugerencia}</span>
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-[#7f1a1c] bg-[#7f1a1c]/15 px-3.5 py-2.5 text-xs font-semibold text-[#6b1113]"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={enviando}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#c69749]/80 bg-gradient-to-b from-[#962225] to-[#7f1a1c] px-4 py-3 font-serif text-sm font-bold tracking-wide text-[#fcf1db] shadow-md transition hover:from-[#a8292c] hover:to-[#8f1f22] focus:ring-2 focus:ring-[#7f1a1c] focus:ring-offset-2 focus:ring-offset-[#e2c896] focus:outline-none disabled:cursor-not-allowed disabled:opacity-75"
            >
              {enviando ? (
                <>
                  <span
                    className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-[#fcf1db] border-t-transparent"
                    aria-hidden="true"
                  />
                  <span>Los dragones vuelan a la Fortaleza...</span>
                </>
              ) : (
                <>
                  <IconoPluma className="h-4 w-4 text-[#e2c896]" />
                  <span>Enviar misiva en dragón mensajero</span>
                </>
              )}
            </button>
          </form>
        </section>

        {/* Panel derecho: Buzón Real */}
        <section
          aria-labelledby="titulo-buzon"
          className="parchment-panel flex flex-col rounded-2xl p-5 sm:p-6 lg:col-span-6"
        >
          <div className="mb-4 flex flex-col gap-3 border-b border-[#7c5329]/45 pb-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2
                id="titulo-buzon"
                className="flex items-center gap-2 font-serif text-xl font-bold text-[#2b170b] sm:text-2xl"
              >
                <IconoBuzon className="h-5 w-5 shrink-0 text-[#7c5329]" />
                <span>Buzón Real</span>
              </h2>
              <p className="mt-0.5 text-xs text-[#54351d] sm:text-sm">
                Tu respuesta sellada y los últimos pergaminos recibidos.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Vistas del buzón"
              className="inline-flex self-start rounded-xl border border-[#7c5329] bg-[#dec594] p-1 sm:self-auto"
            >
              <button
                role="tab"
                type="button"
                aria-selected={tabActiva === "postal"}
                onClick={() => setTabActiva("postal")}
                className={`rounded-lg px-3 py-1.5 font-serif text-xs font-bold transition ${
                  tabActiva === "postal"
                    ? "bg-[#7f1a1c] text-[#fcf1db] shadow-xs"
                    : "text-[#4a2e18] hover:text-[#2b170b]"
                }`}
              >
                Postal de Santa
              </button>
              <button
                role="tab"
                type="button"
                aria-selected={tabActiva === "recientes"}
                onClick={() => {
                  setTabActiva("recientes");
                  void cargarCartasRecientes();
                }}
                className={`rounded-lg px-3 py-1.5 font-serif text-xs font-bold transition ${
                  tabActiva === "recientes"
                    ? "bg-[#2d2218] text-[#fcf1db] shadow-xs"
                    : "text-[#4a2e18] hover:text-[#2b170b]"
                }`}
              >
                Cartas recientes ({cartasRecientes.length})
              </button>
            </div>
          </div>

          {tabActiva === "postal" ? (
            <div className="flex flex-1 flex-col justify-center">
              {enviando ? (
                <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#7c5329]/60 bg-[#e9d5aa]/65 px-6 py-14 text-center">
                  <div
                    className="mb-3 animate-bounce text-[#7c5329]"
                    aria-hidden="true"
                  >
                    <IconoPluma className="h-9 w-9" />
                  </div>
                  <p className="font-serif text-base font-bold text-[#2b170b]">
                    Sir Nicolás está redactando tu contestación...
                  </p>
                  <p className="mt-1 text-xs text-[#54351d]">
                    La tinta mágica y los dragones están obrando.
                  </p>
                </div>
              ) : postalActual ? (
                <div className="p-0.5">
                  <article className="postcard-stamp-frame overflow-hidden rounded-xl">
                    <div
                      className="airmail-border h-2 w-full"
                      aria-hidden="true"
                    />
                    <div className="p-5 sm:p-6">
                      <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-[#7c5329]/35 pb-3.5">
                        <div>
                          <p className="font-serif text-[11px] font-bold tracking-widest text-[#7f1a1c] uppercase">
                            Correo de Dragón · Pergamino Real
                          </p>
                          <p className="mt-1 text-sm font-semibold text-[#2b170b]">
                            Para:{" "}
                            <span className="font-handwriting text-base text-[#7f1a1c]">
                              {postalActual.nombre}
                            </span>{" "}
                            <span className="text-[#54351d]">
                              ({postalActual.ciudad})
                            </span>
                          </p>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <div className="hidden h-11 w-11 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#7f1a1c]/80 text-center text-[8px] leading-tight font-bold text-[#7f1a1c] sm:flex">
                            <span>MATASELLOS</span>
                            <span>25 DIC</span>
                          </div>
                          <div className="postage-stamp flex h-14 w-12 flex-col items-center justify-center rounded-xs px-1 text-center text-[#fcf1db]">
                            <IconoLlama className="h-4 w-4 text-[#e2c896]" />
                            <span className="mt-1 text-[7px] font-bold tracking-wider uppercase">
                              Polo Norte
                            </span>
                            <span className="text-[7px] font-semibold text-[#e2c896]">
                              EXPRESO
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="font-letter whitespace-pre-line text-[15.5px] leading-relaxed text-[#2f1f14] sm:text-base">
                        {postalActual.respuesta}
                      </div>

                      <div className="mt-4 text-right">
                        <p className="font-handwriting text-lg font-bold text-[#7f1a1c] sm:text-xl">
                          Sir Nicolás del Norte, Fortaleza Helada
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#7c5329]/35 pt-3 text-xs text-[#54351d]">
                        <span>
                          Sellado: {formatearFecha(postalActual.createdAt)}
                        </span>
                        <span className="font-semibold text-[#2b170b]">
                          ✓ Custodiado por dragones
                        </span>
                      </div>
                    </div>
                    <div
                      className="airmail-border h-2 w-full"
                      aria-hidden="true"
                    />
                  </article>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#7c5329]/60 bg-[#e9d5aa]/60 px-6 py-14 text-center">
                  <div className="mb-3 text-[#7c5329]" aria-hidden="true">
                    <IconoBuzon className="h-9 w-9" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#2b170b]">
                    El buzón aguarda tu primer pergamino
                  </h3>
                  <p className="mt-1 max-w-sm text-xs text-[#54351d] sm:text-sm">
                    Redacta tu mensaje y presiona{" "}
                    <span className="font-bold text-[#7f1a1c]">
                      Enviar misiva en dragón mensajero
                    </span>{" "}
                    para recibir la respuesta de Sir Nicolás.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="max-h-[480px] flex-1 space-y-2.5 overflow-y-auto pr-1">
              {cargandoRecientes && cartasRecientes.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#54351d]">
                  Consultando los archivos de la Fortaleza Helada...
                </p>
              ) : cartasRecientes.length === 0 ? (
                <div className="rounded-xl border-2 border-dashed border-[#7c5329]/60 bg-[#e9d5aa]/60 px-6 py-12 text-center">
                  <p className="font-serif text-sm font-bold text-[#2b170b]">
                    Aún no hay misivas en el archivo real.
                  </p>
                  <p className="mt-1 text-xs text-[#54351d]">
                    ¡Sé el primer viajero en escribirle a Sir Nicolás hoy!
                  </p>
                </div>
              ) : (
                cartasRecientes.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-[#7c5329]/75 bg-[#e9d5aa]/80 p-3.5 transition hover:border-[#7f1a1c]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[#2b170b]">
                        {item.nombre}{" "}
                        <span className="font-normal text-[#54351d]">
                          desde {item.ciudad}
                        </span>
                      </p>
                      <span className="text-xs font-medium text-[#634224]">
                        {formatearFecha(item.createdAt)}
                      </span>
                    </div>
                    <p className="font-letter mt-1.5 line-clamp-3 text-[15.5px] leading-relaxed text-[#2f1f14]">
                      “{item.respuesta}”
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setPostalActual(item);
                          setTabActiva("postal");
                        }}
                        className="font-serif text-xs font-bold text-[#7f1a1c] hover:underline"
                      >
                        Ver postal de Santa →
                      </button>
                      {typeof item.nivel_espiritu_navideno === "number" && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#7c5329]/60 bg-[#2d2218] px-2.5 py-0.5 text-[11px] font-semibold text-[#f1dfb8]">
                          <IconoEstrella className="h-3 w-3 text-[#c69749]" />
                          Espíritu navideño: {item.nivel_espiritu_navideno}/10
                        </span>
                      )}
                    </div>
                  </article>
                ))
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
