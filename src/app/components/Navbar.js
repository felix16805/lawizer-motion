"use client";
import { useState, useEffect } from "react";

const LINKS = [
  { label: "Find a Lawyer", href: "/find-a-lawyer" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-6"}`}>
        <div className={`absolute inset-0 transition-all duration-500 ${scrolled ? "bg-[#02020a]/80 backdrop-blur-xl border-b border-white/5" : ""}`} />
        <div className="relative max-w-7xl mx-auto px-8 flex items-center justify-between">

          <a href="/" className="flex items-center gap-3 no-underline group">
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 bg-violet-500 rounded-xl rotate-6 group-hover:rotate-12 transition-transform duration-300 opacity-60" />
              <div className="relative w-9 h-9 bg-gradient-to-br from-violet-500 to-purple-700 rounded-xl flex items-center justify-center font-syne font-black text-white text-sm">L</div>
            </div>
            <span className="font-syne font-bold text-xl text-white tracking-tight">Lawizer</span>
          </a>

          <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
            {LINKS.map(l => (
              <li key={l.label}>
                <a href={l.href} className="relative px-4 py-2 text-sm text-white/60 hover:text-white transition-colors duration-200 no-underline block"
                  onMouseEnter={() => setActive(l.label)} onMouseLeave={() => setActive("")}>
                  {l.label}
                  <span className={`absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-violet-500 to-pink-500 transition-all duration-300 ${active === l.label ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`} />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <a href="/contact" className="text-sm text-white/60 hover:text-white px-4 py-2 transition-colors no-underline">Log in</a>
            <a href="/find-a-lawyer" className="btn-glow text-sm font-semibold px-5 py-2.5 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white rounded-xl transition-all duration-200 hover:-translate-y-0.5 no-underline shadow-lg shadow-violet-500/25">
              Find a Lawyer →
            </a>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden relative w-8 h-8 flex flex-col justify-center gap-1.5 bg-transparent border-none cursor-none p-0">
            <span className={`block h-px w-full bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-px w-2/3 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-px w-full bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </nav>

      <div className={`fixed inset-0 z-40 transition-all duration-500 ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="absolute inset-0 bg-[#02020a]/95 backdrop-blur-2xl" onClick={() => setMenuOpen(false)} />
        <div className={`absolute top-0 right-0 h-full w-72 bg-white/3 border-l border-white/5 flex flex-col justify-center px-10 gap-6 transition-transform duration-500 ${menuOpen ? "translate-x-0" : "translate-x-full"}`}>
          {LINKS.map((l, i) => (
            <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)}
              className="font-syne text-2xl font-bold text-white no-underline hover:text-violet-400 transition-all duration-300"
              style={{ transitionDelay: menuOpen ? `${i * 80}ms` : "0ms" }}>
              {l.label}
            </a>
          ))}
          <a href="/find-a-lawyer" onClick={() => setMenuOpen(false)} className="mt-4 text-center text-sm font-semibold px-6 py-3.5 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl no-underline">
            Find a Lawyer →
          </a>
        </div>
      </div>
    </>
  );
}
