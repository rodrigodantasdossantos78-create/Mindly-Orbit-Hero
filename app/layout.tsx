import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "DNT — Gestão da clínica odontológica",
  description:
    "Agenda, prontuário e financeiro da sua clínica odontológica em um só lugar, com confirmações pelo WhatsApp e menos faltas.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
