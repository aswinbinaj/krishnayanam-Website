import { programsData } from "@/data/programs";
import ProgramDetailClient from "./ProgramDetailClient";

export function generateStaticParams() {
  return programsData.map((p) => ({ slug: p.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProgramDetailPage({ params }: PageProps) {
  const { slug } = await params;
  return <ProgramDetailClient slug={slug} />;
}
