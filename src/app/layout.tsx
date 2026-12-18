import type { Metadata } from "next";
import { EB_Garamond } from "next/font/google";
import "./globals.css";

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-garamond",
});

export const metadata: Metadata = {
  title: "La Correspondencia de Santa",
  description:
    "Envía tu carta a la Fortaleza Helada de Sir Nicolás del Norte y recibe respuesta por correo de dragón al instante.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${ebGaramond.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#140e0a] text-[#2c1a0e]">
        {children}
      </body>
    </html>
  );
}
