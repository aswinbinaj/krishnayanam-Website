import { eventsData } from "@/data/events";
import EventDetailClient from "./EventDetailClient";

export function generateStaticParams() {
  return eventsData.map((e) => ({ slug: e.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function EventDetailPage({ params }: PageProps) {
  const { slug } = await params;
  return <EventDetailClient slug={slug} />;
}
