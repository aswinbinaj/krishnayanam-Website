import { blogPosts } from "@/data/blog";
import BlogDetailClient from "./BlogDetailClient";

export function generateStaticParams() {
  return blogPosts.map((b) => ({ slug: b.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  return <BlogDetailClient slug={slug} />;
}
