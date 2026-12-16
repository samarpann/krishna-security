import { getClients, getServices, getSettings } from "@/lib/db";
import { ClientsDirectoryClient } from "@/components/ClientsDirectoryClient";
import { SiteShell } from "@/components/SiteChrome";

export const dynamic = "force-dynamic";

export default function ClientsPage() {
  const settings = getSettings();
  const services = getServices(true);
  const clients = getClients(false);

  return (
    <SiteShell settings={settings} services={services}>
      <section className="bg-gradient-to-r from-[#3f7d20] to-[#272932] text-white py-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-extrabold tracking-widest uppercase text-lime-300 mb-2">
            90+ SATISFIED ORGANIZATIONS
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-3">
            Our Satisfied Client Directory
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            Trusted by Industrial units, Hospitals, Public Schools, Farm Houses,
            RWAs, Hotels &amp; Commercial Flagships across NCR.
          </p>
        </div>
      </section>
      <ClientsDirectoryClient clients={clients} />
    </SiteShell>
  );
}
