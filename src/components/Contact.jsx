export default function Contact() {
  return (
    <section id="contact" className="py-[clamp(3rem,8vw,6rem)] px-[clamp(1.25rem,5vw,3rem)]">
      <div className="max-w-[1180px] mx-auto">
        <div className="bg-gradient-to-br from-[rgba(0,229,168,0.08)] to-[rgba(255,107,53,0.06)] border border-[#22283A] rounded-[14px] p-[clamp(2rem,5vw,3.5rem)] text-center">
          <h2 className="font-bold tracking-tight text-[clamp(1.6rem,4vw,2.3rem)] text-[#E8EAED] mb-3">
            Let's build something impossible.
          </h2>
          <p className="text-[#8B92A3] mb-7">
            Open to Software Engineer roles — full-stack, agentic AI, or anywhere in between.
          </p>
          <div className="flex gap-[0.9rem] flex-wrap justify-center">
            <a
              className="px-[1.6rem] py-[0.8rem] rounded-lg font-semibold text-[0.95rem] transition-all duration-200 inline-flex items-center gap-2 min-h-[44px] bg-[#00E5A8] text-[#06140F] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,229,168,0.25)]"
              href="mailto:tejaaravindsiddhartha@gmail.com"
            >
              tejaaravindsiddhartha@gmail.com
            </a>
            <a
              className="px-[1.6rem] py-[0.8rem] rounded-lg font-semibold text-[0.95rem] transition-all duration-200 inline-flex items-center gap-2 min-h-[44px] border border-[#22283A] text-[#E8EAED] hover:border-[#00E5A8] hover:text-[#00E5A8] hover:-translate-y-0.5"
              href="tel:+919705166164"
            >
              +91 9705166164
            </a>
            <a
              className="px-[1.6rem] py-[0.8rem] rounded-lg font-semibold text-[0.95rem] transition-all duration-200 inline-flex items-center gap-2 min-h-[44px] border border-[#22283A] text-[#E8EAED] hover:border-[#00E5A8] hover:text-[#00E5A8] hover:-translate-y-0.5"
              href="https://github.com/Siddhu123456"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
