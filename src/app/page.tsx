import {
  getBlogs,
  getClients,
  getServices,
  getSettings,
  getTestimonials,
} from "@/lib/db";
import { HomeClient } from "@/components/HomeClient";
import { SiteShell } from "@/components/SiteChrome";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const settings = getSettings();
  const services = getServices(true);
  const blogs = getBlogs(true);
  const clients = getClients(false);
  const testimonials = getTestimonials(true);

  return (
    <SiteShell settings={settings} services={services}>
      <HomeClient
        settings={settings}
        services={services}
        blogs={blogs}
        clients={clients}
        testimonials={testimonials}
      />
    </SiteShell>
  );
}
