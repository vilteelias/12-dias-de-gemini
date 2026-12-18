import { Firestore } from "@google-cloud/firestore";

const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT || "gdp-event-wixeht";

export const COLECCION_CARTAS = "cartas";

declare global {
  var __santaFirestore: Firestore | undefined;
}

/**
 * Devuelve una instancia singleton de Firestore usando ADC (Application Default Credentials).
 * Debe importarse únicamente en código de servidor.
 */
export function getFirestore(): Firestore {
  if (!globalThis.__santaFirestore) {
    globalThis.__santaFirestore = new Firestore({
      projectId: PROJECT_ID,
    });
  }
  return globalThis.__santaFirestore;
}
