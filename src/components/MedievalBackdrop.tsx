"use client";

import { useEffect, useState, type CSSProperties } from "react";

interface EmberParticle {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: string;
}

interface SnowParticle {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  drift: string;
}

export function MedievalBackdrop({
  intensificar = false,
}: {
  intensificar?: boolean;
}) {
  const [embers, setEmbers] = useState<EmberParticle[]>([]);
  const [snowflakes, setSnowflakes] = useState<SnowParticle[]>([]);

  useEffect(() => {
    const generatedEmbers: EmberParticle[] = Array.from(
      { length: 28 },
      (_, idx) => ({
        id: idx,
        left: `${Math.round(Math.random() * 96 + 2)}%`,
        size: Math.round(Math.random() * 4 + 3),
        duration: Number((Math.random() * 7 + 8).toFixed(2)),
        delay: Number((-Math.random() * 12).toFixed(2)),
        drift: `${Math.round((Math.random() - 0.5) * 44)}px`,
      })
    );

    const generatedSnow: SnowParticle[] = Array.from(
      { length: 12 },
      (_, idx) => ({
        id: idx,
        left: `${Math.round(Math.random() * 94 + 3)}%`,
        size: Math.round(Math.random() * 5 + 8),
        duration: Number((Math.random() * 8 + 14).toFixed(2)),
        delay: Number((-Math.random() * 14).toFixed(2)),
        opacity: Number((Math.random() * 0.25 + 0.22).toFixed(2)),
        drift: `${Math.round((Math.random() - 0.5) * 28)}px`,
      })
    );

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEmbers(generatedEmbers);
    setSnowflakes(generatedSnow);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="medieval-bg pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Imagen de escena medieval nítida con movimiento Ken Burns lento */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/fondo-medieval.webp"
        alt=""
        className="animate-ken-burns h-full w-full object-cover opacity-70"
      />

      {/* Overlay degradado oscuro suave para contraste de los paneles de pergamino */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#120d0a]/55 via-[#120d0a]/35 to-[#120d0a]/75" />

      {/* Resplandor ámbar cálido en esquina superior izquierda */}
      <div
        className={`animate-candle-breath absolute -top-24 -left-24 h-[28rem] w-[28rem] rounded-full bg-amber-500/25 blur-3xl transition-opacity duration-700 ${intensificar ? "opacity-95" : "opacity-65"
          }`}
      />

      {/* Resplandor rojo lacre oscuro en esquina inferior derecha */}
      <div
        className={`animate-candle-breath absolute -right-24 -bottom-24 h-[30rem] w-[30rem] rounded-full bg-[#7f1a1c]/35 blur-3xl transition-opacity duration-700 ${intensificar ? "opacity-95" : "opacity-65"
          }`}
        style={{ animationDelay: "-3s" }}
      />

      {/* Copos de nieve muy sutiles cayendo despacio */}
      {snowflakes.map((flake) => (
        <span
          key={`snow-${flake.id}`}
          className="snowflake"
          style={
            {
              left: flake.left,
              opacity: flake.opacity,
              fontSize: `${flake.size}px`,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              "--snow-drift": flake.drift,
            } as CSSProperties
          }
        >
          ❄
        </span>
      ))}

      {/* Partículas doradas / brasas flotando desde abajo */}
      {embers.map((ember) => {
        const duracionActual = intensificar
          ? Math.max(4.5, ember.duration * 0.6)
          : ember.duration;

        return (
          <span
            key={ember.id}
            className="ember-particle"
            style={
              {
                left: ember.left,
                width: `${ember.size}px`,
                height: `${ember.size}px`,
                animationDuration: `${duracionActual}s`,
                animationDelay: `${ember.delay}s`,
                "--ember-drift": ember.drift,
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
}
