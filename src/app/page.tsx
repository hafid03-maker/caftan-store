import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { categories, produits } from "@/data/products";

export default function Home() {
  return (
    <main>
      <section className="relative flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,#F3EAD3_0%,#FFFDF8_65%)]" />

        <div className="rounded-full bg-gradient-to-br from-[#E6CF8F] via-[#B8964A] to-[#8A6B2A] p-[3px]">
          <Image
            src="/logo.jpg"
            alt="Caftan Coquette"
            width={140}
            height={140}
            priority
            className="rounded-full border-4 border-[#FFFDF8]"
          />
        </div>

        <h1 className="mt-8 [font-family:var(--font-display)] text-5xl font-medium tracking-wide sm:text-7xl text-[#352910]">
          Caftan Coquette
        </h1>
        <div className="my-6 h-px w-24 bg-gradient-to-r from-transparent via-[#B8964A] to-transparent" />
        <p className="[font-family:var(--font-display)] text-2xl italic text-[#8A6B2A]">
          Sublimez votre élégance
        </p>
        <p className="mt-3 max-w-sm font-light text-[#2A2418]/70">
          Des caftans raffinés, brodés avec soin. Livraison dans les 58 wilayas.
        </p>

        <Link
          href="/products"
          className="mt-10 rounded-full bg-gradient-to-r from-[#B8964A] to-[#8A6B2A] px-9 py-3.5 text-white shadow-lg shadow-[#B8964A]/30"
        >
          Voir la collection
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/categorie/${c.slug}`}
              className="rounded-full border border-[#B8964A] px-6 py-2 text-[#8A6B2A] hover:bg-[#B8964A] hover:text-white"
            >
              {c.nom}
            </Link>
          ))}
        </div>

        <h2 className="mb-8 text-center [font-family:var(--font-display)] text-3xl">
          Nos pièces du moment
        </h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 lg:grid-cols-4">
          {produits.slice(0, 4).map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      </section>
    </main>
  );
}