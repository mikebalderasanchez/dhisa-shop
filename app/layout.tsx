import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AnniversaryWorkflow } from "@/components/anniversary";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dhisa.com.mx"),
  title: "DHISA | Herramientas y Maquinaria",
  description:
    "Venta de Herramientas y Maquinaria para la Industria Metalmecánica.",
  openGraph: {
    title: "DHISA | Herramientas y Maquinaria",
    description:
      "Venta de Herramientas y Maquinaria para la Industria Metalmecánica.",
    url: "/",
    siteName: "DHISA",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "/dhisa-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Portada de DHISA - Herramientas y Maquinaria para la Industria Metalmecánica",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "DHISA | Herramientas y Maquinaria",
    description:
      "Venta de Herramientas y Maquinaria para la Industria Metalmecánica.",
    images: ["/dhisa-cover.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} antialiased`}>
        <AnniversaryWorkflow />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
