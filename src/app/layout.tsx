import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartContext"; 
import Header from "@/components/header";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
});

const body = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Caftan Coquette",
  description: "Caftans raffinés, livraison dans les 58 wilayas.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body
        className={`${display.variable} ${body.variable} bg-[#FFFDF8] text-[#2A2418] antialiased`}
        style={{ fontFamily: "var(--font-body), sans-serif" }}
      >
        <CartProvider>
          <Header />
          {children}
          <footer className="mt-10 border-t border-[#8A6B2A]/30 py-8 text-center text-sm text-[#2A2418]/60">
            Caftan Coquette
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}