export type Couleur = { nom: string; hex: string; image?: string };

export type Product = {
  slug: string;
  nom: string;
  categorie: "caftan" | "takchita";
  prix: number;
  prixPromo?: number;
  couleurs: Couleur[];
  description: string;
};

export const categories = [
  { slug: "caftan", nom: "Caftans" },
  { slug: "takchita", nom: "Takchitas" },
];

export const prixFinal = (p: Product) => p.prixPromo ?? p.prix;

export const formatDA = (n: number) =>
  `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} DA`;

// ⚠️ Les prix ci-dessous sont des exemples : remplace-les par tes vrais prix.
// Pour une photo : image: "/produits/nom.jpg" (fichier dans public/produits)
export const produits: Product[] = [
  {
    slug: "caftan-elegance",
    nom: "Caftan L'élégance",
    categorie: "caftan",
    prix: 100316,
    prixPromo: 3464464,
    description:
      "Caftan fluide à broderie perlée et ceinture assortie. Livraison dans les 58 wilayas.",
    couleurs: [
      { nom: "Noir", hex: "#1c1a17", },
      { nom: "Marron", hex: "#5a2e1f" },
      { nom: "Bleu pétrole", hex: "#12607a" },
      { nom: "Aubergine", hex: "#3b1f5c" },
      { nom: "Rouge", hex: "#b3122b" },
      { nom: "Mokka", hex: "#b58a78" },
      { nom: "Vert olive", hex: "#8a7a14" },
      { nom: "Bleu roi", hex: "#1f2fc4" },
      { nom: "Rose", hex: "#b36b7d" },
    ],
  },
  {
    slug: "caftan-magie",
    nom: "Caftan La magie",
    categorie: "caftan",
    prix: 25000,
    description:
      "Caftan brodé de motifs dorés, pensé pour les grandes occasions.",
    couleurs: [
      { nom: "Blanc cassé", hex: "#e9dfc7" },
      { nom: "Marron", hex: "#5a2e1f" },
      { nom: "Rose", hex: "#b36b7d" },
    ],
  },
  {
    slug: "takchita-doree",
    nom: "Takchita dorée",
    categorie: "takchita",
    prix: 45000,
    description: "Takchita deux pièces, broderie main et ceinture dorée.",
    couleurs: [
      { nom: "Beige doré", hex: "#c9b48a" }

    ],
  },
];