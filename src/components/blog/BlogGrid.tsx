import type { BlogPost } from "@/types";
import { BlogCard } from "./BlogCard";
import { Skeleton } from "@/components/ui/Skeleton";

export function BlogGrid({ posts, loading }: { posts: BlogPost[]; loading?: boolean }) {
  if (loading) return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (<div key={i} className="rounded-xl border border-border overflow-hidden"><Skeleton className="h-48 w-full rounded-none" /><div className="p-4 space-y-3"><Skeleton className="h-4 w-1/4" /><Skeleton className="h-5 w-3/4" /><Skeleton className="h-4 w-full" /></div></div>))}
    </div>
  );
  if (posts.length === 0) return <div className="text-center py-16"><p className="text-gray-500">No blog posts yet. Check back soon!</p></div>;
  return <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{posts.map((p) => <BlogCard key={p.id} post={p} />)}</div>;
}
