import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { LanguageProvider } from "@/lib/language-context";
import Navbar from "@/components/Navbar";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "mhiCo — Apprendre ensemble au Maroc",
  description: "La plateforme EdTech marocaine pour les étudiants universitaires. Ressources académiques, partenaires d'étude intelligents et marketplace éducative.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" dir="ltr">
      <body className="mhico-font bg-[#F8F4F3] text-[#2C2523] antialiased">
        <LanguageProvider>
          <Navbar />
          {children}
          <Toaster position="top-center" richColors closeButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
