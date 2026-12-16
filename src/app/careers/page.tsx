import { getJobs, getServices, getSettings } from "@/lib/db";
import { CareersClient } from "@/components/CareersClient";
import { SiteShell } from "@/components/SiteChrome";

export const dynamic = "force-dynamic";

export default function CareersPage() {
  const settings = getSettings();
  const services = getServices(true);
  const jobs = getJobs(true);

  return (
    <SiteShell settings={settings} services={services}>
      <section className="bg-gradient-to-r from-[#3f7d20] to-[#272932] text-white py-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-extrabold tracking-widest uppercase text-lime-300 mb-2">
            PLACEMENT &amp; MANPOWER SUPPLY
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-3">
            Careers &amp; Recruitment Drives
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            Fair and transparent hiring for youth and ex-servicemen—continuing
            Late Sh. R. S. Tomar&apos;s commitment to dignified employment.
          </p>
        </div>
      </section>
      <CareersClient jobs={jobs} settings={settings} />
    </SiteShell>
  );
}
