import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sabor e Rotina | Marmitas Congeladas Personalizadas",
  description:
    "Comida caseira, marmitas congeladas personalizadas e planos semanais ou mensais sob medida para sua rotina.",
  keywords: [
    "marmitas congeladas",
    "comida caseira",
    "marmitas personalizadas",
    "delivery de marmitas",
    "plano semanal de refeições",
  ],
  openGraph: {
    title: "Sabor e Rotina | Marmitas Congeladas Personalizadas",
    description:
      "Comida caseira congelada, personalizada para preferências, rotina e necessidades alimentares.",
    type: "website",
    locale: "pt_BR",
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4e5a3f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className="bg-cream font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
