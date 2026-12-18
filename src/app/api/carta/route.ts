import { FieldValue } from "@google-cloud/firestore";
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { COLECCION_CARTAS, getFirestore } from "@/lib/firestore";
import {
  calcularNivelEspirituNavideno,
  type CartaRegistro,
} from "@/lib/santa";

const GEMINI_MODEL = "gemini-3.8-flash";
const GEMINI_LOCATION = "global";
const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT || "gdp-event-wixeht";

const SANTA_SYSTEM_PROMPT = `
Eres Sir Nicolás del Norte, un Santa Claus medieval que habita en una fortaleza helada en las cumbres del Polo Norte.
En lugar de un trineo tirado por renos, surcas los cielos nocturnos en un carruaje blindado tirado por una bandada de dragones escupefuego que iluminan las tormentas de nieve.
Tus elfos son herreros y artesanos que forjan juguetes en yunques rúnicos.

Tono: épico, caballeresco, cálido y protector, usando expresiones medievales amables (como "saludos, noble viajero", "por las barbas de hielo", "forjado en nuestras fraguas", etc.), pero fácil de entender.

Reglas:
- Responde en el mismo idioma en que esté escrita la carta del usuario (español por defecto).
- Llama al remitente por su apodo o nombre con un título amistoso (ej. "joven escudero", "valiente aventurero").
- Sé breve (máximo 2 párrafos) y menciona algún detalle específico de lo que pidió o contó en su carta, adaptándolo a tu mundo medieval y tus dragones.
- Nunca rompas el personaje ni menciones que eres una inteligencia artificial.
`;

export async function POST(req: Request) {
  try {
    if (!PROJECT_ID || PROJECT_ID === "gdp-event-wixeht") {
      return NextResponse.json(
        { error: "Falta configurar tu Project ID de Google Cloud en el servidor." },
        { status: 500 }
      );
    }

    const { nombre, ciudad, carta } = await req.json();

    if (!carta || carta.trim() === "") {
      return NextResponse.json(
        { error: "Por favor escribe algo en tu carta antes de enviarla al Polo Norte." },
        { status: 400 }
      );
    }

    const nombreLimpio = nombre?.trim() || "Noble viajero";
    const ciudadLimpia = ciudad?.trim() || "Reino lejano";
    const cartaLimpia = carta.trim();

    const ai = new GoogleGenAI({
      vertexai: true,
      project: PROJECT_ID,
      location: GEMINI_LOCATION,
    });

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: `Carta de ${nombreLimpio} desde ${ciudadLimpia}:\n\n${cartaLimpia}`,
      config: {
        systemInstruction: SANTA_SYSTEM_PROMPT,
        maxOutputTokens: 2048,
      },
    });

    const respuestaTexto =
      response.text || "¡Que los dragones iluminen tu camino esta Navidad!";
    const nivelEspiritu = calcularNivelEspirituNavideno(cartaLimpia);

    let cartaId: string = crypto.randomUUID();
    try {
      const db = getFirestore();
      const docRef = await db.collection(COLECCION_CARTAS).add({
        nombre: nombreLimpio,
        ciudad: ciudadLimpia,
        carta: cartaLimpia,
        respuesta: respuestaTexto,
        nivel_espiritu_navideno: nivelEspiritu,
        createdAt: FieldValue.serverTimestamp(),
      });
      cartaId = docRef.id;
    } catch (firestoreError) {
      // Si Firestore falla, registramos el error pero devolvemos la respuesta de Santa al usuario
      console.error("Error guardando carta en Firestore:", firestoreError);
    }

    const ahoraIso = new Date().toISOString();
    const nuevaCarta: CartaRegistro = {
      id: cartaId,
      nombre: nombreLimpio,
      ciudad: ciudadLimpia,
      carta: cartaLimpia,
      respuesta: respuestaTexto,
      fecha: ahoraIso,
      createdAt: ahoraIso,
      nivel_espiritu_navideno: nivelEspiritu,
    };

    return NextResponse.json({ carta: nuevaCarta });
  } catch (error) {
    console.error("Error generando respuesta de Santa:", error);
    return NextResponse.json(
      {
        error:
          "Los dragones están descansando en la guarida tras cruzar la tormenta. Intenta enviar tu pergamino en unos segundos.",
      },
      { status: 500 }
    );
  }
}
