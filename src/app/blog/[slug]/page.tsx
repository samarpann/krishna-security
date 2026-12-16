import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { getBlogBySlug, getServices, getSettings } from "@/lib/db";
import { SiteShell } from "@/components/SiteChrome";

export const dynamic = "force-dynamic";

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post || !post.isPublished) notFound();

  const settings = getSettings();
  const services = getServices(true);
  const paragraphs = post.content.split(/\n\s*\n/).filter(Boolean);

  return (
    <SiteShell settings={settings} services={services}>
      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#3f7d20] hover:text-[#72b01d] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Articles</span>
        </Link>

        <span className="inline-block px-3 py-1 rounded-full bg-lime-100 text-[#3f7d20] text-xs font-extrabold uppercase tracking-wider mb-3">
          {post.category}
        </span>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-gray-500 mb-8 pb-6 border-b border-gray-200">
          <span className="inline-flex items-center gap-1.5">
            <User className="w-4 h-4 text-[#72b01d]" />
            {post.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#72b01d]" />
            {post.publishDate}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#72b01d]" />
            {post.readTime}
          </span>
        </div>

        <img
          src={post.imageUrl}
          alt={post.title}
          className="w-full h-72 sm:h-96 object-cover rounded-2xl mb-8 shadow-md"
          style={{ objectPosition: "center 20%" }}
        />

        <div className="space-y-5 text-gray-700 text-base sm:text-lg leading-relaxed whitespace-pre-line">
          {paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </article>
    </SiteShell>
  );
}
