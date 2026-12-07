import Image from "next/image";
import Link from "next/link";
import { Couleur, Product, formatDA } from "@/data/products";

export function Visuel({ couleur }: { couleur: Couleur }) {
  return (
    <div
      className="relative aspect-[3/4] overflow-hidden rounded-t-full"
      style={{ background: couleur.hex }}
    >
      {couleur.image ? (
        <Image
          src={couleur.image}
          alt={couleur.nom}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-3 rounded-t-full border border-[#E6CF8F]/70" />
      )}
    </div>
  );
}

export default function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/products/${p.slug}`} className="block">
      <Visuel couleur={p.couleurs[0]} />
      <h3 className="mt-3 [font-family:var(--font-display)] text-xl">{p.nom}</h3>
      <p className="text-sm">
        {p.prixPromo ? (
          <>
            <span className="text-[#8A6B2A]">{formatDA(p.prixPromo)}</span>{" "}
            <span className="text-[#2A2418]/40 line-through">
              {formatDA(p.prix)}
            </span>
          </>
        ) : (
          formatDA(p.prix)
        )}
      </p>
      <div className="mt-1 flex items-center gap-1.5">
        {p.couleurs.slice(0, 6).map((c) => (
          <span
            key={c.nom}
            className="h-3 w-3 rounded-full border border-black/10"
            style={{ background: c.hex }}
          />
        ))}
        <span className="ml-1 text-xs text-[#2A2418]/60">
          {p.couleurs.length} {p.couleurs.length > 1 ? "couleurs" : "couleur"}
        </span>
      </div>
    </Link>
  );
}