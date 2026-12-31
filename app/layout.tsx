import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "DNT — Gestão da clínica odontológica",
  description:
    "Agenda, prontuário, financeiro, clínica-escola e estudos da sua clínica odontológica em um só lugar.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
