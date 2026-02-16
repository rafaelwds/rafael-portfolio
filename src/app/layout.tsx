import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rafael Fernando — Mobile Engineer",
  description:
    "Portfólio de desenvolvimento mobile (React Native, Expo, TypeScript, Redux) — liderança, arquitetura e entrega end-to-end.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-[rgb(var(--bg))] text-[rgb(var(--fg))] antialiased">
        {children}
      </body>
    </html>
  );
}
