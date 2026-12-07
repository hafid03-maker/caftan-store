import { notFound } from "next/navigation";
import Catalogue from "@/components/Catalogue";
import { categories } from "@/data/products";

export const instant = false;

export default async function Page({
  params,
}: {
  params: Promise<{ cat: string }>;
}) {
  const { cat } = await params;
  const categorie = categories.find((c) => c.slug === cat);
  if (!categorie) notFound();
  return <Catalogue categorie={cat} titre={categorie.nom} />;
}