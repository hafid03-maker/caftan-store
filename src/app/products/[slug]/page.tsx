import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { produits } from "@/data/products";

export const instant = false;

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = produits.find((x) => x.slug === slug);
  if (!p) notFound();
  return <ProductDetail p={p} />;
}