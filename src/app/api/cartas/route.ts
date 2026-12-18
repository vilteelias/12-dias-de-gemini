import type { Timestamp } from "@google-cloud/firestore";
import { connection, NextResponse } from "next/server";
import { COLECCION_CARTAS, getFirestore } from "@/lib/firestore";
import type { CartaResumen } from "@/lib/santa";

export async function GET() {
  await connection();
  try {
    const db = getFirestore();
    const snapshot = await db
      .collection(COLECCION_CARTAS)
      .orderBy("createdAt", "desc")
      .limit(20)
      .get();

    const cartas: CartaResumen[] = snapshot.docs.map((doc) => {
      const data = doc.data();
      const createdAtValue = data.createdAt as Timestamp | string | undefined;
      const createdAtIso =
        typeof createdAtValue === "string"
          ? createdAtValue
          : createdAtValue && typeof createdAtValue.toDate === "function"
            ? createdAtValue.toDate().toISOString()
            : new Date().toISOString();

      return {
        id: doc.id,
        nombre: typeof data.nombre === "string" ? data.nombre : "Noble viajero",
        ciudad: typeof data.ciudad === "string" ? data.ciudad : "Reino lejano",
        respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
        createdAt: createdAtIso,
        ...(typeof data.nivel_espiritu_navideno === "number"
          ? { nivel_espiritu_navideno: data.nivel_espiritu_navideno }
          : {}),
      };
    });

    return NextResponse.json({ cartas });
  } catch (error) {
    console.error("Error obteniendo cartas recientes de Firestore:", error);
    return NextResponse.json(
      { error: "No pudimos consultar el archivo de cartas del Polo Norte." },
      { status: 500 }
    );
  }
}
