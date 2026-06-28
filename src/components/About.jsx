import StatCard from "./StatCard";
import { STATS } from "../data/data";

export default function About() {
  return (
    <section id="about" className="py-[clamp(3rem,8vw,6rem)] px-[clamp(1.25rem,5vw,3rem)]">
      <div className="max-w-[1180px] mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8">
        <div>
          <span className="text-[#FF6B35] font-mono text-[0.8rem] tracking-[0.1em] uppercase mb-2 block">
            About
          </span>
          <h2 className="font-bold tracking-tight text-[clamp(1.6rem,4vw,2.4rem)] text-[#E8EAED] mb-4">
            Built across the stack — on purpose.
          </h2>
          <p className="text-[#8B92A3] mb-4 text-[1.02rem]">
            B.Tech Computer Science graduate (2026) with 15+ months shipping production code across two
            internships. I move fluidly between Java/Spring, Python/FastAPI, React frontends, and
            LangGraph-based agentic AI systems — not because I had to, but because I wanted range that
            compounds.
          </p>
          <p className="text-[#8B92A3] text-[1.02rem]">
            Currently looking for a Software Engineer role where I can ship reliable, scalable software from day one.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {STATS.map((s) => (
            <StatCard key={s.label} count={s.count} label={s.label} />
          ))}
        </div>
      </div>
    </section>
  );
}