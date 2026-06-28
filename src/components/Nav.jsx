import { useState } from "react";
import { NAV_ITEMS } from "../data/data";

export default function Nav({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-[clamp(1.25rem,5vw,3rem)] py-4 bg-[rgba(10,14,20,0.85)] backdrop-blur-[10px] border-b border-[#22283A]">
        <a href="#hero" className="font-bold text-[1.05rem] text-[#00E5A8] font-mono">
          TASM
        </a>

        <div className="hidden md:flex gap-7 text-[0.92rem] text-[#8B92A3]">
          {NAV_ITEMS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={`transition-colors duration-200 relative hover:text-[#E8EAED] ${
                activeSection === id
                  ? "text-[#E8EAED] after:content-[''] after:absolute after:bottom-[-6px] after:left-0 after:right-0 after:h-[2px] after:bg-[#00E5A8]"
                  : ""
              }`}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </div>

        <button
          className="md:hidden flex flex-col gap-[5px] cursor-pointer bg-transparent border-none p-[6px]"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="w-6 h-[2px] bg-[#E8EAED] block" />
          <span className="w-6 h-[2px] bg-[#E8EAED] block" />
          <span className="w-6 h-[2px] bg-[#E8EAED] block" />
        </button>
      </nav>

      {menuOpen && (
        <div className="fixed top-[60px] left-0 right-0 bg-[#12161F] border-b border-[#22283A] flex flex-col px-6 py-4 gap-4 z-[99]">
          {NAV_ITEMS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-[#E8EAED] hover:text-[#00E5A8] transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
