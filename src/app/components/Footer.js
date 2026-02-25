const COLS = {
  "For Clients":  ["Find a Lawyer", "Practice Areas", "How It Works", "Client Reviews", "Legal Resources"],
  "For Lawyers":  ["Join Network", "Lawyer Login", "Pricing", "Success Stories", "Partner Program"],
  "Company":      ["About Us", "Careers", "Press", "Blog", "Contact"],
  "Legal":        ["Privacy Policy", "Terms of Service", "Cookies", "Accessibility"],
};

export default function Footer() {
  return (
    <footer className="relative bg-[#02020a] border-t border-white/5 pt-20 pb-10 px-8 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-violet-600/10 blur-3xl rounded-full pointer-events-none" />
      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-purple-700 rounded-xl flex items-center justify-center font-syne font-black text-white text-sm">L</div>
              <span className="font-syne font-bold text-xl text-white">Lawizer</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs mb-6">
              Connecting people with verified legal professionals since 2020. Justice, simplified.
            </p>
            <div className="flex gap-2">
              {["𝕏", "in", "f", "▶"].map(s => (
                <a key={s} href="#" className="w-8 h-8 rounded-lg glass flex items-center justify-center text-xs text-white/40 hover:text-violet-400 hover:border-violet-500/30 transition-all duration-200 no-underline">{s}</a>
              ))}
            </div>
          </div>
          {Object.entries(COLS).map(([h, links]) => (
            <div key={h}>
              <p className="text-xs font-semibold tracking-widest uppercase text-violet-400 mb-5">{h}</p>
              <ul className="list-none p-0 m-0 flex flex-col gap-3">
                {links.map(l => (
                  <li key={l}><a href="#" className="text-sm text-white/40 hover:text-white transition-colors duration-200 no-underline">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">© {new Date().getFullYear()} Lawizer, Inc. All rights reserved. Not a law firm. Does not provide legal advice.</p>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-xs text-white/20">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
