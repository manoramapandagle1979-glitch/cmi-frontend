import Link from "next/link";
import Image from "next/image";
import { ArrowRight, FileText } from "lucide-react";
import { industries } from "@/lib/site-data";

export type ClientLogo = { name: string; src?: string };

/**
 * TODO(client): replace with real client logo files dropped in /public/clients.
 * Until those arrive we show anonymised client descriptors rather than
 * inventing brand names — an unverified logo wall is a legal problem, not a
 * placeholder.
 */
const fallbackClients: ClientLogo[] = [
  { name: "Global medical device manufacturer" },
  { name: "Fortune 500 industrial group" },
  { name: "European renewable energy developer" },
  { name: "North American specialty chemicals producer" },
  { name: "Private equity growth fund" },
  { name: "Tier-1 automotive supplier" },
  { name: "Asia-Pacific packaging leader" },
  { name: "Enterprise software provider" },
];

const popularIndustries = ["Healthcare", "Technology", "Energy & Power", "Chemicals and Materials", "Automotive"]
  .map((name) => industries.find((industry) => industry.name === name))
  .filter((industry): industry is (typeof industries)[number] => Boolean(industry));

function LogoCell({ client }: { client: ClientLogo }) {
  if (client.src) {
    return (
      <div className="flex w-56 shrink-0 items-center justify-center px-8">
        <Image
          src={client.src}
          alt={client.name}
          width={180}
          height={60}
          className="h-10 w-auto opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
        />
      </div>
    );
  }
  return (
    <div className="flex w-64 shrink-0 items-center justify-center px-6">
      <span className="text-center text-xs font-semibold uppercase tracking-wider text-muted-light">{client.name}</span>
    </div>
  );
}

export function ClientMarquee({ clients = fallbackClients }: { clients?: ClientLogo[] }) {
  // The track is rendered twice so the -50% keyframe loops seamlessly.
  const track = [...clients, ...clients];

  return (
    <section className="bg-sky py-16 sm:py-20">
      <div className="shell flex flex-col items-center text-center">
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
          <span className="font-semibold text-ink">Popular industries:</span>
          {popularIndustries.map((industry) => (
            <Link
              key={industry.slug}
              href={`/reports?category=${encodeURIComponent(industry.slug)}`}
              className="rounded-full border border-primary/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white"
            >
              {industry.name}
            </Link>
          ))}
        </div>

        {/* The brief: "Above the client list add a tab Request Custom Project Proposal". */}
        <div className="mt-10 flex flex-col items-center gap-5 sm:flex-row sm:gap-8">
          <Link
            href="/contact-us?intent=custom-proposal"
            className="grad-cta flex items-center gap-2.5 rounded-full px-8 py-4 text-sm font-semibold shadow-lg"
          >
            <FileText size={18} aria-hidden="true" />
            Request Custom Project Proposal
          </Link>
          <Link href="/contact-us?intent=sample" className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            Download Free Sample <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="marquee-viewport mt-14 w-full overflow-hidden" aria-label="Organisations that commission CMI research">
        <div className="marquee">
          {track.map((client, index) => (
            <LogoCell key={`${client.name}-${index}`} client={client} />
          ))}
        </div>
      </div>
    </section>
  );
}
