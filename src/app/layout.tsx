import type { Metadata } from "next";
import { Bricolage_Grotesque, Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";
import type React from "react"; // Import React
import { cn } from "@/lib/utils";

// Fuente original de ShipFree
const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
});

// Fuentes para el Juego (Level-Up Events)
const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ShipFree - Level Up Events",
  description:
    "Open Source Alternative to ShipFast - Launch your startup in days Not in weeks",
  keywords: [
    "saas",
    "boilerplate",
    "open source",
    "free",
    "open source shipfast",
    "shipfree",
    "idee8",
    "made by idee8",
    "free boilerplate",
    "github",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(
          // Cargamos las variables de las 3 fuentes
          bricolageGrotesque.variable,
          orbitron.variable,
          rajdhani.variable,
          // Estilos base: Fondo oscuro del juego y fuente por defecto Rajdhani
          "antialiased font-rajdhani bg-[#0f0c29] text-white"
        )}
      >
        {children}
      </body>
    </html>
  );
}