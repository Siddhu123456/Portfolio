import Reveal from "./Reveal";
import { EXPERIENCE } from "../data/data";

const DOT_COLORS = {
  java: "bg-[#ff8a65]",
  python: "bg-[#00E5A8]",
  frontend: "bg-[#64b5f6]",
  ai: "bg-[#ce93d8]",
};

export default function Experience() {
  return (
    <section id="experience" className="py-[clamp(3rem,8vw,6rem)] px-[clamp(1.25rem,5vw,3rem)]">
      <div className="max-w-[1180px] mx-auto">
        <div className="mb-10">
          <span className="text-[#FF6B35] font-mono text-[0.8rem] tracking-[0.1em] uppercase mb-2 block">
            Experience
          </span>
          <h2 className="font-bold tracking-tight text-[clamp(1.6rem,4vw,2.4rem)] text-[#E8EAED]">
            Where it was built.
          </h2>
        </div>

        <div className="border-l-2 border-[#22283A] ml-[0.6rem]">
          {EXPERIENCE.map((e) => (
            <Reveal
              key={e.title}
              className="relative pl-8 pb-8"
            >
              {/* Timeline dot */}
              <span className="absolute left-[-7px] top-1 w-3 h-3 rounded-full bg-[#00E5A8] shadow-[0_0_0_4px_rgba(0,229,168,0.15)]" />

              <span className="text-[#8B92A3] font-mono text-[0.78rem] block mb-1">{e.date}</span>
              <h4 className="font-bold text-[1.1rem] mb-1 text-[#E8EAED]">{e.title}</h4>
              <p className="text-[#8B92A3] text-[0.92rem] mb-2">{e.desc}</p>
              <div className="flex gap-[0.4rem]">
                {e.domains.map((d) => (
                  <span
                    key={d}
                    className={`w-2 h-2 rounded-full ${DOT_COLORS[d] || "bg-gray-400"}`}
                  />
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
