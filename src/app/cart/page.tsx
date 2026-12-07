"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartContext";
import { formatDA } from "@/data/products";

const WHATSAPP = "213673205562";

export default function CartPage() {
  const { items, setQty, total, clear } = useCart();
  const [nom, setNom] = useState("");
  const [tel, setTel] = useState("");
  const [wilaya, setWilaya] = useState("");
  const [adresse, setAdresse] = useState("");
  const [erreur, setErreur] = useState("");

  const champ =
    "w-full rounded-xl border border-[#B8964A]/40 bg-white px-4 py-3 outline-none focus:border-[#B8964A]";

  function commander() {
    if (!nom || !tel || !wilaya) {
      setErreur("Remplis ton nom, ton téléphone et ta wilaya.");
      return;
    }
    const lignes = items
      .map((i) => `- ${i.nom} (${i.couleur}) x${i.qty} : ${formatDA(i.prix * i.qty)}`)
      .join("\n");
    const message =
      `Bonjour, je souhaite commander :\n${lignes}\n\n` +
      `Total produits : ${formatDA(total)} (livraison à confirmer)\n\n` +
      `Nom : ${nom}\nTéléphone : ${tel}\nWilaya : ${wilaya}\nAdresse : ${adresse}`;
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  }

  if (items.length === 0) {
    return (
      <main className="px-5 py-24 text-center">
        <h1 className="[font-family:var(--font-display)] text-4xl">
          Ton panier est vide
        </h1>
        <Link
          href="/products"
          className="mt-8 inline-block rounded-full bg-gradient-to-r from-[#B8964A] to-[#8A6B2A] px-8 py-3 text-white"
        >
          Voir la collection
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-5 py-10">
      <h1 className="[font-family:var(--font-display)] text-4xl">Mon panier</h1>

      <ul className="mt-6 divide-y divide-[#B8964A]/20">
        {items.map((i) => (
          <li
            key={i.slug + i.couleur}
            className="flex items-center justify-between gap-4 py-4"
          >
            <div>
              <p className="[font-family:var(--font-display)] text-xl">{i.nom}</p>
              <p className="text-sm text-[#2A2418]/60">
                {i.couleur} · {formatDA(i.prix)}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQty(i.slug, i.couleur, i.qty - 1)}
                className="h-8 w-8 rounded-full border border-[#B8964A]"
              >
                −
              </button>
              <span>{i.qty}</span>
              <button
                onClick={() => setQty(i.slug, i.couleur, i.qty + 1)}
                className="h-8 w-8 rounded-full border border-[#B8964A]"
              >
                +
              </button>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-right text-xl">
        Total : <span className="text-[#8A6B2A]">{formatDA(total)}</span>
      </p>
      <p className="text-right text-sm text-[#2A2418]/60">
        Livraison à confirmer avec toi sur WhatsApp
      </p>

      <h2 className="mt-10 [font-family:var(--font-display)] text-2xl">
        Tes informations
      </h2>
      <div className="mt-4 space-y-3">
        <input className={champ} placeholder="Nom complet" value={nom} onChange={(e) => setNom(e.target.value)} />
        <input className={champ} placeholder="Téléphone" inputMode="tel" value={tel} onChange={(e) => setTel(e.target.value)} />
        <input className={champ} placeholder="Wilaya" value={wilaya} onChange={(e) => setWilaya(e.target.value)} />
        <input className={champ} placeholder="Adresse (optionnel)" value={adresse} onChange={(e) => setAdresse(e.target.value)} />
      </div>

      {erreur && <p className="mt-3 text-sm text-red-700">{erreur}</p>}

      <button
        onClick={commander}
        className="mt-6 w-full rounded-full bg-gradient-to-r from-[#B8964A] to-[#8A6B2A] px-8 py-3.5 text-white shadow-lg shadow-[#B8964A]/30"
      >
        Envoyer la commande sur WhatsApp
      </button>
      <button
        onClick={clear}
        className="mt-3 w-full text-sm text-[#2A2418]/60 underline"
      >
        Vider le panier
      </button>
    </main>
  );
}