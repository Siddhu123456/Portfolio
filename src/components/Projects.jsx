import Reveal from "./Reveal";
import { PROJECTS } from "../data/data";

export default function Projects() {
  return (
    <section id="projects" className="py-[clamp(3rem,8vw,6rem)] px-[clamp(1.25rem,5vw,3rem)]">
      <div className="max-w-[1180px] mx-auto">
        <div className="mb-10">
          <span className="text-[#FF6B35] font-mono text-[0.8rem] tracking-[0.1em] uppercase mb-2 block">
            Featured Projects
          </span>
          <h2 className="font-bold tracking-tight text-[clamp(1.6rem,4vw,2.4rem)] text-[#E8EAED]">
            Deep dives.
          </h2>
          <p className="text-[#8B92A3] max-w-[560px] mt-2 text-[0.98rem]">
            Three builds that best show range — backend architecture, async APIs, and agentic orchestration.
          </p>
        </div>

        {PROJECTS.map((proj) => (
          <Reveal
            key={proj.title}
            className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-6 bg-[#12161F] border border-[#22283A] rounded-[14px] p-[clamp(1.25rem,3vw,2rem)] mb-6"
          >
            <div className="bg-[#181D29] rounded-[10px] flex items-center justify-center p-6 min-h-[180px]">
              <pre className="font-mono text-[#8B92A3] text-[0.85rem] text-left leading-[1.7] whitespace-pre-line m-0">
                {proj.diagram}
              </pre>
            </div>
            <div>
              <h3 className="font-bold text-[1.3rem] mb-2 text-[#E8EAED]">{proj.title}</h3>
              <span className="text-[#FF6B35] font-mono text-[0.78rem] mb-3 block">{proj.role}</span>
              <ul className="text-[#8B92A3] pl-[1.1rem] mb-4 text-[0.94rem] space-y-[0.4rem]">
                {proj.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <a
                className="text-[#E8EAED] text-[0.85rem] border-b border-[#22283A] hover:text-[#00E5A8] hover:border-[#00E5A8] transition-colors"
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub →
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
