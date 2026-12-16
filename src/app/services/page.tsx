import { getServices, getSettings } from "@/lib/db";
import { ServicesPageClient } from "@/components/ServicesPageClient";
import { SiteShell } from "@/components/SiteChrome";

export const dynamic = "force-dynamic";

export default function ServicesPage() {
  const settings = getSettings();
  const services = getServices(true);

  return (
    <SiteShell settings={settings} services={services}>
      <section className="bg-gradient-to-r from-[#3f7d20] to-[#272932] text-white py-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-extrabold tracking-widest uppercase text-lime-300 mb-2">
            9 SPECIALIZED DIVISIONS
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-3">
            Our Security, Housekeeping &amp; Placement Services
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            Comprehensive protection and manpower solutions for Industrial,
            Hospital, School, Farm House, Residential &amp; Commercial clients.
          </p>
        </div>
      </section>
      <ServicesPageClient services={services} />
    </SiteShell>
  );
}
