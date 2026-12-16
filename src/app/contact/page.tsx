import { getServices, getSettings } from "@/lib/db";
import { ContactClient } from "@/components/ContactClient";
import { SiteShell } from "@/components/SiteChrome";

export const dynamic = "force-dynamic";

export default function ContactPage() {
  const settings = getSettings();
  const services = getServices(true);

  return (
    <SiteShell settings={settings} services={services}>
      <section className="bg-gradient-to-r from-[#3f7d20] to-[#272932] text-white py-14 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-extrabold tracking-widest uppercase text-lime-300 mb-2">
            24×7 CONTROL SUPPORT
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-3">
            Contact Us for a Free Site Survey
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            Need security or manpower? Talk to our team in Shahdara or Sahibabad
            for a customised proposal.
          </p>
        </div>
      </section>
      <ContactClient settings={settings} services={services} />
    </SiteShell>
  );
}
