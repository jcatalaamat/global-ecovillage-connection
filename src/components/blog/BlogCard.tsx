import Link from "next/link";
import Image from "next/image";
import type { BlogPost } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils/format";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`}>
      <Card className="group h-full transition-shadow hover:shadow-md">
        <div className="relative h-48 w-full overflow-hidden">
          {post.cover_image ? <Image src={post.cover_image} alt={post.title} fill className="object-cover transition-transform group-hover:scale-105" /> : <div className="flex h-full items-center justify-center bg-earth/5"><span className="font-serif text-4xl text-earth/20">{post.title[0]}</span></div>}
        </div>
        <div className="p-4">
          <div className="flex flex-wrap gap-1.5 mb-2">{post.tags.slice(0, 3).map((tag) => <Badge key={tag} variant="earth" className="text-[10px]">{tag}</Badge>)}</div>
          <h3 className="font-serif text-lg text-charcoal group-hover:text-leaf transition-colors line-clamp-2">{post.title}</h3>
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{post.excerpt}</p>
          <div className="flex items-center gap-2 mt-3 text-xs text-gray-400">
            <span>{post.author?.name ?? "Anonymous"}</span><span>&middot;</span><span>{formatDate(post.published_at ?? post.created_at)}</span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
