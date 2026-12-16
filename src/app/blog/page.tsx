import { getBlogs, getServices, getSettings } from "@/lib/db";
import { BlogListClient } from "@/components/BlogListClient";
import { SiteShell } from "@/components/SiteChrome";

export const dynamic = "force-dynamic";

export default function BlogPage() {
  const settings = getSettings();
  const services = getServices(true);
  const blogs = getBlogs(true);

  return (
    <SiteShell settings={settings} services={services}>
      <section className="bg-gradient-to-r from-[#3f7d20] to-[#272932] text-white py-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-extrabold tracking-widest uppercase text-lime-300 mb-2">
            INSIGHTS &amp; SAFETY GUIDES
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-3">
            Krishna Security Blog
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            Guides on PSARA compliance, industrial factory safety, residential
            guarding, and placement practices—updated via our Admin CMS.
          </p>
        </div>
      </section>
      <BlogListClient blogs={blogs} />
    </SiteShell>
  );
}
