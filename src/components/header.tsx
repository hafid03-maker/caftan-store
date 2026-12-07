"use client";

import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/products";
import { useCart } from "./CartContext";

export default function Header() {
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-20 border-b border-[#B8964A]/30 bg-[#FFFDF8]/95 backdrop-blur">
      <div className="bg-gradient-to-r from-[#8A6B2A] via-[#B8964A] to-[#8A6B2A] py-1.5 text-center text-xs text-white">
        Livraison disponible dans les 58 wilayas
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.JPG"
            alt="Caftan Coquette"
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className="[font-family:var(--font-display)] text-2xl">
            Caftan Coquette
          </span>
        </Link>

        <Link
          href="/cart"
          className="rounded-full border border-[#B8964A] px-4 py-1.5 text-sm text-[#8A6B2A]"
        >
          Panier ({count})
        </Link>
      </div>

      <nav className="mx-auto flex max-w-6xl gap-6 overflow-x-auto px-5 pb-3 text-sm">
        <Link href="/products" className="shrink-0 hover:text-[#8A6B2A]">
          Toute la collection
        </Link>
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/categorie/${c.slug}`}
            className="shrink-0 hover:text-[#8A6B2A]"
          >
            {c.nom}
          </Link>
        ))}
      </nav>
    </header>
  );
}