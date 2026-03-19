import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Adeus Intestino Preso | Guia Prático para Mulheres",
  description: "O passo a passo definitivo criado pela nutricionista Leilane Aguiar para você destravar o seu intestino, acabar com o desconforto abdominal e ter mais energia no seu dia a dia.",
  keywords: ["adeus intestino preso", "leilane aguiar", "nutricionista", "intestino destravado", "saúde intestinal", "desinchar barriga", "intestino preso", "guia para mulheres"],
  authors: [{ name: "Leilane Aguiar - Nutricionista" }],
  openGraph: {
    title: "Adeus Intestino Preso: O Guia Prático para Mulheres",
    description: "O método mais rápido para desinchar e destravar seu intestino de forma 100% natural, desenvolvido por uma nutricionista.",
    url: "https://seu-dominio.com.br", // Troque para o seu domínio na Vercel depois
    siteName: "Adeus Intestino Preso",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adeus Intestino Preso | Guia Prático para Mulheres",
    description: "O método mais rápido para desinchar e destravar seu intestino de forma 100% natural.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}