import { Container } from "@/components/layout/Container";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { createClient } from "@/lib/supabase/server";
import type { BlogPost } from "@/types";

export default async function BlogPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("blog_posts").select("*").eq("published", true).order("created_at", { ascending: false });
  const posts = (data || []) as unknown as BlogPost[];

  return (
    <Container className="py-12">
      <div className="mb-8">
        <h1 className="font-serif text-4xl text-charcoal mb-2">Stories from Village Life</h1>
        <p className="text-muted">Read about experiences, insights, and journeys from eco-village communities.</p>
      </div>
      <BlogGrid posts={posts} />
    </Container>
  );
}
