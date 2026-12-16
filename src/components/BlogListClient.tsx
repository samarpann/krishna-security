"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { BlogPost } from "@/lib/types";

export function BlogListClient({ blogs }: { blogs: BlogPost[] }) {
  const [cat, setCat] = useState("All");
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(blogs.map((b) => b.category)))],
    [blogs]
  );

  const visible =
    cat === "All" ? blogs : blogs.filter((b) => b.category === cat);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              cat === c
                ? "bg-[#72b01d] text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="p-12 text-center border border-dashed border-gray-300 rounded-2xl text-gray-500">
          No published blog articles yet. Publish articles from the Admin Panel.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visible.map((post) => (
            <article
              key={post.id}
              className="rounded-2xl border border-gray-200 overflow-hidden bg-white shadow-sm hover:shadow-xl transition-shadow flex flex-col"
            >
              <Link href={`/blog/${post.slug}`} className="block h-52 overflow-hidden">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  style={{ objectPosition: "center 20%" }}
                />
              </Link>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                  <span className="font-bold text-[#3f7d20] uppercase">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.publishDate}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
                <h2 className="font-bold text-xl text-gray-900 mb-2.5 leading-snug">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[#3f7d20]">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-sm text-gray-600 mb-5 flex-1">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#72b01d] hover:text-[#3f7d20]"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
