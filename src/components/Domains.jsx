import Reveal from "./Reveal";
import { PILLARS, GALLERY } from "../data/data";

export default function Domains({ highlightDomain }) {
  return (
    <section id="domains" className="py-[clamp(3rem,8vw,6rem)] px-[clamp(1.25rem,5vw,3rem)]">
      <div className="max-w-[1180px] mx-auto">
        {/* Section header */}
        <div className="mb-10">
          <span className="text-[#FF6B35] font-mono text-[0.8rem] tracking-[0.1em] uppercase mb-2 block">
            Domains
          </span>
          <h2 className="font-bold tracking-tight text-[clamp(1.6rem,4vw,2.4rem)] text-[#E8EAED]">
            Four domains. One engineer.
          </h2>
          <p className="text-[#8B92A3] max-w-[560px] mt-2 text-[0.98rem]">
            Each pillar below is backed by a real, shippable project — not just a tag on a resume.
          </p>
        </div>

        {/* Pillar cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {PILLARS.map((p) => (
            <Reveal
              key={p.domain}
              className={`bg-[#12161F] border rounded-[14px] p-6 min-h-[280px] flex flex-col transition-all duration-200 relative overflow-hidden hover:-translate-y-1 ${
                highlightDomain === p.domain
                  ? "border-[#FF6B35] shadow-[0_0_0_1px_#FF6B35]"
                  : "border-[#22283A] hover:border-[#00E5A8]"
              }`}
            >
              <div className="text-[1.8rem] mb-[0.9rem]">{p.icon}</div>
              <h3 className="font-bold text-[1.1rem] mb-1 text-[#E8EAED]">{p.title}</h3>
              <div className="text-[#8B92A3] text-[0.85rem] mb-4">{p.sub}</div>
              <div className="flex flex-wrap gap-[0.4rem] mb-4">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[0.72rem] text-[#00E5A8] border border-[rgba(0,229,168,0.35)] px-[0.55rem] py-[0.25rem] rounded-full bg-[rgba(0,229,168,0.06)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex justify-between items-center">
                <a
                  className="text-[#E8EAED] text-[0.85rem] border-b border-[#22283A] hover:text-[#00E5A8] hover:border-[#00E5A8] transition-colors"
                  href={p.link}
                  target={p.link.startsWith("#") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                >
                  {p.linkLabel}
                </a>
                <span
                  className={`font-mono text-[0.72rem] px-[0.65rem] py-[0.3rem] rounded-full font-semibold ${
                    p.badge === "live"
                      ? "bg-[rgba(0,229,168,0.15)] text-[#00E5A8]"
                      : "bg-[rgba(139,146,163,0.15)] text-[#8B92A3]"
                  }`}
                >
                  {p.badge === "live" ? "Live Demo" : "View Code"}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Gallery */}
        <div id="domains-gallery" className="mt-10">
          <h3 className="font-mono text-[1rem] text-[#8B92A3] mb-4">
            LIVE FRONTEND DEMOS — click to open
          </h3>
          <div className="grid grid-cols-[repeat(5,minmax(180px,1fr))] gap-4 overflow-x-auto pb-2 md:overflow-x-visible">
            {GALLERY.map((g) => (
              <Reveal
                as="a"
                key={g.name}
                className="bg-[#12161F] border border-[#22283A] rounded-[14px] overflow-hidden min-w-[180px] transition-all duration-200 hover:-translate-y-1 hover:border-[#00E5A8]"
                href={g.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="h-[110px] bg-gradient-to-br from-[#1a2030] to-[#0d1118] flex items-center justify-center text-[1.8rem]">
                  {g.icon}
                </div>
                <div className="p-[0.85rem]">
                  <h4 className="text-[0.88rem] mb-1 font-semibold text-[#E8EAED]">{g.name}</h4>
                  <span className="font-mono text-[0.68rem] text-[#00E5A8] inline-flex items-center gap-[0.3rem]">
                    <span className="w-[6px] h-[6px] rounded-full bg-[#00E5A8] shadow-[0_0_6px_#00E5A8]" />
                    Live
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
