import ParticleCanvas from "./ParticleCanvas";
import useTypedText from "../hooks/useTypedText";
import { ROLES } from "../data/data";

export default function Hero() {
  const typed = useTypedText(ROLES);

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center relative pt-20 px-[clamp(1.25rem,5vw,3rem)]"
    >
      <ParticleCanvas />

      <div className="relative z-10 max-w-[1180px] mx-auto max-w-[760px]">
        <span className="text-[#00E5A8] text-[0.85rem] tracking-[0.12em] uppercase font-mono mb-4 block">
          Software Engineer · Class of 2026
        </span>

        <h1 className="font-bold tracking-tight leading-[1.08] text-[clamp(2.2rem,6.5vw,4.2rem)] mb-3 text-[#E8EAED]">
          Teja Aravind
          <br />
          <span className="bg-gradient-to-r from-[#00E5A8] to-[#FF6B35] bg-clip-text text-transparent">
            Siddartha Mekala
          </span>
        </h1>

        <div className="text-[clamp(1.1rem,2.6vw,1.5rem)] text-[#8B92A3] mb-5 h-[1.8em] flex items-center gap-1">
          <span className="text-[#E8EAED] font-mono">{typed}</span>
          <span className="inline-block w-[2px] bg-[#00E5A8] ml-[2px] animate-[blink_1s_step-end_infinite]">&nbsp;</span>
        </div>

        <p className="text-[clamp(1rem,2vw,1.15rem)] text-[#E8EAED] mb-8 border-l-[3px] border-[#FF6B35] pl-4 italic">
          "Nothing is impossible — who thrives, shines."
        </p>

        <div className="flex gap-4 flex-wrap">
          <a
            className="px-[1.6rem] py-[0.8rem] rounded-lg font-semibold text-[0.95rem] transition-all duration-200 inline-flex items-center gap-2 min-h-[44px] bg-[#00E5A8] text-[#06140F] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,229,168,0.25)]"
            href="https://github.com/Siddhu123456"
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub
          </a>
          <a
            className="px-[1.6rem] py-[0.8rem] rounded-lg font-semibold text-[0.95rem] transition-all duration-200 inline-flex items-center gap-2 min-h-[44px] border border-[#22283A] text-[#E8EAED] hover:border-[#00E5A8] hover:text-[#00E5A8] hover:-translate-y-0.5"
            href="#contact"
          >
            Get in touch
          </a>
          <a
            className="px-[1.6rem] py-[0.8rem] rounded-lg font-semibold text-[0.95rem] transition-all duration-200 inline-flex items-center gap-2 min-h-[44px] border border-[#22283A] text-[#E8EAED] hover:border-[#00E5A8] hover:text-[#00E5A8] hover:-translate-y-0.5"
            href="mailto:tejaaravindsiddhartha@gmail.com"
          >
            Email me
          </a>
        </div>
      </div>
    </section>
  );
}
