import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mindly — A clearer mind for a brighter you",
  description:
    "Mindly helps you capture ideas, organize your thoughts, and stay focused — all in one beautiful space.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
