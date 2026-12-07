"use client";

import { useMemo, useState } from "react";
import { produits } from "@/data/products";
import ProductCard from "./ProductCard";

const normaliser = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export default function Catalogue({
  categorie,
  titre,
}: {
  categorie?: string;
  titre: string;
}) {
  const [recherche, setRecherche] = useState("");

  const resultats = useMemo(() => {
    const q = normaliser(recherche);
    return produits
      .filter((p) => !categorie || p.categorie === categorie)
      .filter((p) => {
        const texte = normaliser(
          `${p.nom} ${p.categorie} ${p.couleurs.map((c) => c.nom).join(" ")}`
        );
        return q === "" || q.split(" ").every((m) => texte.includes(m));
      });
  }, [recherche, categorie]);

  return (
    <section className="mx-auto max-w-6xl px-5 py-10">
      <h1 className="text-center [font-family:var(--font-display)] text-4xl">
        {titre}
      </h1>
      <div className="mx-auto my-5 h-px w-24 bg-gradient-to-r from-transparent via-[#B8964A] to-transparent" />

      <input
        type="search"
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
        placeholder="Chercher un caftan, une couleur..."
        className="mx-auto block w-full max-w-xl rounded-full border border-[#B8964A]/50 bg-white px-6 py-3 outline-none focus:border-[#B8964A] focus:ring-2 focus:ring-[#B8964A]/30"
      />

      <p className="mb-6 mt-6 text-sm text-[#2A2418]/60">
        {resultats.length} {resultats.length > 1 ? "produits" : "produit"}
      </p>

      {resultats.length === 0 ? (
        <p className="py-16 text-center text-[#2A2418]/60">
          Aucun produit trouvé. Essaie un autre mot, par exemple une couleur.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 lg:grid-cols-4">
          {resultats.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      )}
    </section>
  );
}