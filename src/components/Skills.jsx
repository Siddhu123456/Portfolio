import Reveal from "./Reveal";
import { SKILL_GROUPS } from "../data/data";

export default function Skills({ highlightDomain, setHighlightDomain, onSkillClick }) {
  return (
    <section id="skills" className="py-[clamp(3rem,8vw,6rem)] px-[clamp(1.25rem,5vw,3rem)]">
      <div className="max-w-[1180px] mx-auto">
        <div className="mb-10">
          <span className="text-[#FF6B35] font-mono text-[0.8rem] tracking-[0.1em] uppercase mb-2 block">
            Skills
          </span>
          <h2 className="font-bold tracking-tight text-[clamp(1.6rem,4vw,2.4rem)] text-[#E8EAED]">
            Hover a skill, see where it's used.
          </h2>
          <p className="text-[#8B92A3] max-w-[560px] mt-2 text-[0.98rem]">
            Skills are linked to the domain cards above — click a pill, the matching domain glows.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((g) => (
            <Reveal
              key={g.title}
              className="bg-[#12161F] border border-[#22283A] rounded-[14px] p-5"
            >
              <h4 className="text-[0.85rem] text-[#8B92A3] uppercase tracking-[0.08em] mb-[0.85rem] font-mono">
                {g.title}
              </h4>
              <div>
                {g.skills.map(([name, domain]) => (
                  <span
                    key={name}
                    className={`inline-block mr-[0.4rem] mb-2 px-[0.8rem] py-[0.4rem] rounded-full border text-[0.85rem] cursor-pointer transition-all duration-200 ${
                      highlightDomain === domain
                        ? "border-[#00E5A8] text-[#00E5A8] bg-[rgba(0,229,168,0.08)]"
                        : "border-[#22283A] text-[#E8EAED] hover:border-[#00E5A8] hover:text-[#00E5A8] hover:bg-[rgba(0,229,168,0.08)]"
                    }`}
                    onMouseEnter={() => setHighlightDomain(domain)}
                    onMouseLeave={() => setHighlightDomain(null)}
                    onClick={() => onSkillClick(domain)}
                  >
                    {name}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
