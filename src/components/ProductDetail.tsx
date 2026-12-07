"use client";

import Link from "next/link";
import { useState } from "react";
import { Product, formatDA, prixFinal } from "@/data/products";
import { useCart } from "./CartContext";
import { Visuel } from "./ProductCard";

export default function ProductDetail({ p }: { p: Product }) {
  const [couleur, setCouleur] = useState(p.couleurs[0]);
  const [ajoute, setAjoute] = useState(false);
  const { add } = useCart();

  return (
    <section className="mx-auto grid max-w-5xl gap-10 px-5 py-10 md:grid-cols-2">
      <div className="mx-auto w-full max-w-sm">
        <Visuel couleur={couleur} />
      </div>

      <div>
        <h1 className="[font-family:var(--font-display)] text-4xl">{p.nom}</h1>
        <p className="mt-3 text-xl">
          {p.prixPromo ? (
            <>
              <span className="text-[#8A6B2A]">{formatDA(p.prixPromo)}</span>{" "}
              <span className="text-base text-[#2A2418]/40 line-through">
                {formatDA(p.prix)}
              </span>
            </>
          ) : (
            formatDA(p.prix)
          )}
        </p>
        <p className="mt-4 max-w-md font-light text-[#2A2418]/75">
          {p.description}
        </p>

        <p className="mt-6 text-sm">Couleur : {couleur.nom}</p>
        <div className="mt-2 flex flex-wrap gap-3">
          {p.couleurs.map((c) => (
            <button
              key={c.nom}
              onClick={() => {
                setCouleur(c);
                setAjoute(false);
              }}
              aria-label={c.nom}
              className={`h-9 w-9 rounded-full border-2 ${
                couleur.nom === c.nom
                  ? "border-[#B8964A] ring-2 ring-[#B8964A]/30"
                  : "border-black/10"
              }`}
              style={{ background: c.hex }}
            />
          ))}
        </div>

        <button
          onClick={() => {
            add({
              slug: p.slug,
              nom: p.nom,
              couleur: couleur.nom,
              prix: prixFinal(p),
            });
            setAjoute(true);
          }}
          className="mt-8 w-full rounded-full bg-gradient-to-r from-[#B8964A] to-[#8A6B2A] px-8 py-3.5 text-white shadow-lg shadow-[#B8964A]/30 md:w-auto"
        >
          Ajouter au panier
        </button>

        {ajoute && (
          <p className="mt-4 text-sm text-[#8A6B2A]">
            {p.nom} ({couleur.nom}) est dans ton panier.{" "}
            <Link href="/cart" className="underline">
              Voir le panier
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}