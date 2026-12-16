import { Award, CheckCircle2, ShieldCheck } from "lucide-react";
import { getServices, getSettings } from "@/lib/db";
import { FadeInUp } from "@/components/MotionPrimitives";
import { SiteShell } from "@/components/SiteChrome";

export const dynamic = "force-dynamic";

export default function AboutPage() {
  const settings = getSettings();
  const services = getServices(true);

  return (
    <SiteShell settings={settings} services={services}>
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-[#3f7d20] to-[#272932] text-white py-14 sm:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-extrabold tracking-widest uppercase text-lime-300 mb-2">
            {settings.tagline}
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">
            About Krishna Security &amp; Placement Pvt. Ltd.
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            Carrying forward the policing discipline, integrity, and public
            service legacy of {settings.founderName}, {settings.founderRole}.
          </p>
        </div>
      </section>

      {/* Founder Story & PSARA Licence */}
      <section className="py-14 px-4 sm:px-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <FadeInUp className="lg:col-span-7 space-y-5 text-gray-700 leading-relaxed">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Our Founder&apos;s Legacy (Est. {settings.foundedYear})
          </h2>
          <p>
            Krishna Security &amp; Placement Pvt Ltd was founded in{" "}
            {settings.foundedYear} by <strong>{settings.founderName}</strong>,
            Inspector, Delhi Police. After years of serving on the ground, he saw
            first-hand how much people and industries need dependable,
            well-trained and honest security.
          </p>
          <p>
            His police experience taught him that real security is not only about
            standing at a gate. It means alertness, quick response, discipline,
            good behaviour with the public, and clear reporting. He started this
            company to bring that same standard to the private sector, and to
            give young men and women a respectable job with proper training.
          </p>
          <p>
            Today we carry his legacy forward: protecting people, property and
            business operations, while creating dignified employment for the
            community.
          </p>
          <blockquote className="rounded-xl bg-[#f5fcff] border-l-4 border-[#72b01d] p-5 italic text-gray-800">
            “Security is trust. A guard who is alert, polite and honest protects
            far more than a building.”
            <footer className="mt-2 not-italic text-xs font-bold text-[#3f7d20]">
              — Spirit of {settings.founderName}, Founder
            </footer>
          </blockquote>
        </FadeInUp>

        <FadeInUp delay={0.1} className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border-2 border-[#72b01d]/40 bg-lime-50/50 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-[#3f7d20] text-white flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#3f7d20]">
                  GOVERNMENT OF NCT OF DELHI
                </p>
                <h3 className="font-extrabold text-lg text-gray-900">
                  Official PSARA Licence
                </h3>
              </div>
            </div>
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between gap-2 border-b border-lime-200/70 pb-2">
                <dt className="text-gray-600">Serial No.</dt>
                <dd className="font-bold text-gray-900 text-right">
                  {settings.psaraSerial}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-lime-200/70 pb-2">
                <dt className="text-gray-600">Licence Holder</dt>
                <dd className="font-bold text-gray-900">{settings.directorName}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-lime-200/70 pb-2">
                <dt className="text-gray-600">Date of Issue</dt>
                <dd className="font-bold text-gray-900">
                  {settings.psaraIssueDate}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-lime-200/70 pb-2">
                <dt className="text-gray-600">Valid Until</dt>
                <dd className="font-bold text-[#3f7d20]">
                  {settings.psaraValidUntil}
                </dd>
              </div>
              <div>
                <dt className="text-gray-600 mb-0.5">Registered Office</dt>
                <dd className="font-semibold text-gray-800 text-xs">
                  {settings.delhiAddress}
                </dd>
              </div>
            </dl>
          </div>

          <img
            src="/images/guard-gate-team.jpg"
            alt="Krishna Security Guards"
            className="w-full h-56 object-cover rounded-2xl shadow-md"
            style={{ objectPosition: "center 20%" }}
          />
        </FadeInUp>
      </section>

      {/* 6 Pillars + Mission & Vision */}
      <section className="py-14 bg-slate-50 px-4 sm:px-6 border-t border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-[#72b01d] text-xs font-extrabold uppercase tracking-widest mb-1.5">
              OUR CORE ETHOS
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              From Police Experience to Public &amp; Industrial Safety
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {[
              {
                title: "Disciplined Training",
                desc: "Guards are trained in drill, access control, patrolling, first response and basic emergency handling.",
              },
              {
                title: "Verified Personnel",
                desc: "Police verification and background checks before deployment, so clients get trustworthy staff.",
              },
              {
                title: "Public-Friendly Conduct",
                desc: "Courteous behaviour with residents, visitors and employees while staying firm on rules.",
              },
              {
                title: "Law & Compliance Aware",
                desc: "Awareness of legal procedures, incident reporting and coordination with local police when needed.",
              },
              {
                title: "Industry Safety Focus",
                desc: "Factory gate control, material movement checks, fire and safety awareness, shift-wise supervision.",
              },
              {
                title: "Employment for All",
                desc: "Placement support for youth and ex-servicemen, with a fair and transparent hiring process.",
              },
            ].map((p) => (
              <div
                key={p.title}
                className="p-6 rounded-2xl bg-white border border-gray-200 shadow-xs"
              >
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-7 border border-gray-200">
            <h3 className="text-xl font-extrabold text-[#3f7d20] mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" />
              <span>Our Mission</span>
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-700">
              {[
                "Provide reliable, well-trained and verified security personnel to the public and industry.",
                "Protect lives, property and business continuity with alertness and integrity.",
                "Create dignified employment and skill development through ethical placement services.",
                "Deliver professional, accountable service with supervision and clear reporting.",
              ].map((m) => (
                <li key={m} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#72b01d] shrink-0 mt-0.5" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-7 border border-gray-200">
            <h3 className="text-xl font-extrabold text-[#3f7d20] mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" />
              <span>Our Vision</span>
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-700">
              {[
                "To be a most trusted name in security and manpower services across the region.",
                "To set a benchmark where police-grade discipline meets modern private security practice.",
                "To build safer communities and stronger industries, while honouring the legacy of our founder.",
              ].map((v) => (
                <li key={v} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#72b01d] shrink-0 mt-0.5" />
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
