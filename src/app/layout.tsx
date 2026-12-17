import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Acaso: bate-papo a dois com alguém novo",
  description:
    "Converse com alguém que você ainda não conhece. O Acaso sorteia uma pessoa para um papo a dois, com texto, fotos e áudios. Grátis, direto no navegador, só para maiores de 18.",
  openGraph: {
    title: "Acaso: bate-papo a dois com alguém novo",
    description: "Diga quem você quer conhecer, mande um oi e veja até onde a conversa vai.",
    type: "website",
    locale: "pt_BR",
  },
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  appleWebApp: { capable: true, title: "Acaso", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f4ee" },
    { media: "(prefers-color-scheme: dark)", color: "#131210" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
