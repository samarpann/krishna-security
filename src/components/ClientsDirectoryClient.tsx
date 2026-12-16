"use client";

import { useMemo, useState } from "react";
import { MapPin, Search } from "lucide-react";
import type { ClientItem } from "@/lib/types";
import { ClientsMarquee } from "./ClientsMarquee";

export function ClientsDirectoryClient({ clients }: { clients: ClientItem[] }) {
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState("All");

  const sectors = useMemo(() => {
    const s = new Set(clients.map((c) => c.sector));
    return ["All", ...Array.from(s)];
  }, [clients]);

  const filtered = useMemo(() => {
    return clients.filter((c) => {
      const matchesSector = sector === "All" || c.sector === sector;
      const q = query.trim().toLowerCase();
      const matchesQ =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.sector.toLowerCase().includes(q);
      return matchesSector && matchesQ;
    });
  }, [clients, query, sector]);

  return (
    <>
      <ClientsMarquee clients={clients} totalCount={clients.length} />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              Complete Satisfied Client Directory ({filtered.length})
            </h2>
            <p className="text-sm text-gray-600">
              Search or filter by sector across Delhi NCR, Ghaziabad, Noida &amp;
              beyond.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search client or location..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#72b01d]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {sectors.map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => setSector(sec)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                sector === sec
                  ? "bg-[#72b01d] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {sec}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((client, idx) => (
            <div
              key={client.id}
              className="p-4 rounded-xl border border-gray-200 bg-white hover:border-[#72b01d] hover:shadow-md transition-all flex items-start gap-3.5"
            >
              <span className="w-8 h-8 rounded-lg bg-lime-100 text-[#3f7d20] font-extrabold text-xs flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <div className="min-w-0">
                <h3 className="font-bold text-sm text-gray-900 truncate">
                  {client.name}
                </h3>
                <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-[#72b01d] shrink-0" />
                  <span className="truncate">{client.location}</span>
                </p>
                <span className="inline-block mt-1.5 px-2 py-0.5 rounded bg-slate-100 text-[11px] font-semibold text-gray-700">
                  {client.sector}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
