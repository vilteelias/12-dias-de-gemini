import { randomUUID } from "node:crypto";

export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaResumen {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string;
  nivel_espiritu_navideno?: number;
}

export interface CartaRegistro extends CartaResumen {
  carta: string;
  fecha?: string;
}

export const MAX_CARTA_LENGTH = 500;
const MAX_CARTAS_EN_MEMORIA = 30;

type PlantillaRespuesta = (input: CartaInput) => string;

const PLANTILLAS_SANTA: PlantillaRespuesta[] = [
  ({ nombre, ciudad }) =>
    `Querido/a ${nombre} de ${ciudad}:

¡Ho, ho, ho! Acabo de leer tu carta junto a la chimenea del Polo Norte y me ha llenado el corazón de alegría. Muchas gracias por tomarte el tiempo de escribirme y compartir tus deseos con tanto cariño.

Los elfos del taller ya están envolviendo los últimos encargos entre risas y villancicos, mientras Rodolfo practica su brillo rojo para guiar el trineo por los cielos de ${ciudad} en Nochebuena.

Sigue cuidando a quienes te rodean y manteniendo viva la ilusión. ¡Nos vemos muy pronto bajo las estrellas!

Con todo mi cariño navideño,`,

  ({ nombre, ciudad }) =>
    `¡Hola, ${nombre}! Qué alegría recibir noticias desde ${ciudad}:

Muchas gracias por tu hermosa carta. Al abrir el sobre, hasta los elfos de la oficina postal hicieron una pausa para escuchar lo que nos contabas, y todos coincidimos en que tu espíritu navideño ilumina todo el taller.

El trineo ya está casi listo, con las campanas recién lustradas y Rodolfo al frente del equipo revisando la ruta hacia ${ciudad}. He guardado tu carta en mi libro dorado de correspondencia especial.

Deseo que estos días estén llenos de paz, abrazos y momentos inolvidables junto a tu gente.

Un abrazo gigante desde el taller nevado,`,

  ({ nombre, ciudad }) =>
    `Estimado/a ${nombre}, hasta ${ciudad} te envío un saludo lleno de nieve y estrellas:

Gracias de corazón por tu carta. Me encanta saber cómo se vive la Navidad en ${ciudad} y leer cada palabra que me escribiste con tanta sinceridad.

Aquí en el Polo Norte no paramos: los elfos trabajan con muchísimo entusiasmo ajustando cada detalle de los regalos, y Rodolfo ya está cargando energía con zanahorias mágicas para que el trineo vuele puntual hasta tu hogar.

Nunca dejes de creer en la magia de los pequeños gestos. ¡Feliz Navidad!

Con afecto sincero,`,

  ({ nombre, ciudad }) =>
    `Querido/a ${nombre}, ¡saludos desde el taller nevado para ti y todo ${ciudad}!

Qué emoción abrir tu carta esta noche. Te agradezco muchísimo por escribirme; cada mensaje que llega desde ${ciudad} hace que el trabajo en el Polo Norte sea todavía más especial.

Los elfos acaban de marcar tu ciudad en el gran mapa luminoso, y Rodolfo ya mueve la nariz impaciente por engancharse al trineo y emprender el vuelo navideño.

Que la calidez de estas fiestas te acompañe cada día. ¡Gracias por mantener viva la magia!

Tu amigo de siempre,`,
];

/**
 * Genera una respuesta cálida y festiva de Santa Claus.
 * Diseñada como función aislada para poder reemplazarse fácilmente por un modelo de IA en el futuro.
 */
export function generarRespuesta({ nombre, ciudad, carta }: CartaInput): string {
  const semilla =
    nombre.length * 3 +
    ciudad.length * 5 +
    carta.length +
    new Date().getSeconds();
  const indice = Math.abs(semilla) % PLANTILLAS_SANTA.length;
  return PLANTILLAS_SANTA[indice]({ nombre, ciudad, carta });
}

declare global {
  var __santaCartasStore: CartaRegistro[] | undefined;
}

function getStore(): CartaRegistro[] {
  if (!globalThis.__santaCartasStore) {
    globalThis.__santaCartasStore = [];
  }
  return globalThis.__santaCartasStore;
}

export function guardarCarta(input: CartaInput, respuesta: string): CartaRegistro {
  const store = getStore();
  const ahoraIso = new Date().toISOString();
  const registro: CartaRegistro = {
    id: randomUUID(),
    nombre: input.nombre,
    ciudad: input.ciudad,
    carta: input.carta,
    respuesta,
    fecha: ahoraIso,
    createdAt: ahoraIso,
  };

  store.unshift(registro);
  if (store.length > MAX_CARTAS_EN_MEMORIA) {
    store.length = MAX_CARTAS_EN_MEMORIA;
  }

  return registro;
}

export function calcularNivelEspirituNavideno(carta: string): number {
  const texto = carta.toLowerCase();
  const palabrasFestivas = [
    "navidad",
    "familia",
    "paz",
    "amor",
    "salud",
    "gracias",
    "drag",
    "elfo",
    "deseo",
    "alegria",
    "alegría",
    "feliz",
    "regalo",
    "honor",
    "nieve",
    "estrella",
  ];

  let puntos = 5;
  for (const palabra of palabrasFestivas) {
    if (texto.includes(palabra)) {
      puntos += 1;
    }
  }
  if (carta.includes("!")) puntos += 1;
  if (carta.length >= 120) puntos += 1;

  return Math.max(1, Math.min(10, puntos));
}

export function obtenerCartasRecientes(): CartaRegistro[] {
  return [...getStore()];
}
