import { productsData } from "@/data/products";
import StoreDetailClient from "./StoreDetailClient";

export function generateStaticParams() {
  return productsData.map((p) => ({ slug: p.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  return <StoreDetailClient slug={slug} />;
}
