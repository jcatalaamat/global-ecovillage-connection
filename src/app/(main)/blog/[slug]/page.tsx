import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils/format";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { BlogPost } from "@/types";

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("blog_posts").select("*, profiles(name, avatar_url)").eq("slug", slug).eq("published", true).single();
  const post = data as unknown as BlogPost | null;
  if (!post) notFound();

  return (
    <Container className="py-12 max-w-3xl">
      <Link href="/blog" className="inline-flex items-center gap-2 text-muted hover:text-charcoal mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to blog
      </Link>
      {post.cover_image && (
        <div className="rounded-xl overflow-hidden mb-8 aspect-video">
          <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="flex flex-wrap gap-2 mb-4">
        {(post.tags || []).map((tag: string) => <Badge key={tag} variant="outline">{tag}</Badge>)}
      </div>
      <h1 className="font-serif text-4xl text-charcoal mb-4">{post.title}</h1>
      <div className="flex items-center gap-4 text-sm text-muted mb-8">
        <span>{post.author_name || "Anonymous"}</span>
        <span>{formatDate(post.created_at)}</span>
      </div>
      <article className="prose prose-lg max-w-none text-gray-600 leading-relaxed whitespace-pre-line">
        {post.body}
      </article>
    </Container>
  );
}
