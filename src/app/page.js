const FEATURES = [
  { icon: "⚖️", title: "Verified Attorneys", desc: "Every lawyer is bar-checked, background-verified, and reviewed by real clients before listing.", tag: "Trust" },
  { icon: "🧠", title: "AI-Powered Matching", desc: "Describe your issue and our AI instantly surfaces the best-matched attorneys for your case.", tag: "AI" },
  { icon: "📍", title: "Find by Location", desc: "Filter by city, state, or ZIP. Find attorneys near you or those licensed in your jurisdiction.", tag: "Local" },
  { icon: "🛡️", title: "Confidential & Secure", desc: "Attorney-client privilege applies. All communications are end-to-end encrypted.", tag: "Privacy" },
  { icon: "💬", title: "Free Consultations", desc: "Hundreds of attorneys offer free first consultations. Clearly marked on every profile.", tag: "Free" },
  { icon: "⭐", title: "Real Reviews", desc: "Authentic, verified client reviews — never incentivized. Know who you're hiring.", tag: "Reviews" },
];

const TESTIMONIALS = [
  { name: "Rachel Kim", role: "Client — Immigration Case", text: "Found an immigration attorney in 10 minutes. She was incredible, and I would never have found her otherwise.", avatar: "RK", color: "from-violet-600 to-purple-700" },
  { name: "David Osei", role: "Client — Criminal Defense", text: "I was terrified. Lawizer matched me with someone who fought hard and got my charges reduced. Life-changing.", avatar: "DO", color: "from-pink-600 to-rose-700" },
  { name: "Maria Santos", role: "Client — Family Law", text: "The process was simple during the hardest time of my life. My lawyer was compassionate and brilliant.", avatar: "MS", color: "from-emerald-600 to-teal-700" },
];

const STATS = [
  { value: "12K+", label: "Verified Lawyers" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "180+", label: "Practice Areas" },
  { value: "24/7", label: "Support Available" },
];

const AREAS = ["Criminal Defense", "Family Law", "Immigration", "Personal Injury", "Corporate Law", "Real Estate", "Employment Law", "Intellectual Property"];

export default function Home() {
  return (
    <main>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-32 pb-20 overflow-hidden bg-mesh">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `linear-gradient(rgba(124,111,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(124,111,255,0.15) 1px, transparent 1px)`, backgroundSize: "72px 72px" }} />
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-violet-600/20 rounded-full blur-3xl" style={{ animation: "float 8s ease-in-out infinite" }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl" style={{ animation: "float2 10s ease-in-out infinite" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-violet-500/10 rounded-full" style={{ animation: "spin-slow 30s linear infinite" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-violet-500/5 rounded-full" style={{ animation: "spin-slow 50s linear infinite reverse" }} />

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="reveal inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-8">
            <span className="w-2 h-2 bg-emerald-400 rounded-full" style={{ animation: "pulse-glow 2s infinite" }} />
            <span className="text-xs font-semibold tracking-widest uppercase text-white/60">12,000+ verified attorneys nationwide</span>
            <span className="text-violet-400 text-xs">→</span>
          </div>

          <h1 className="reveal delay-100 font-syne text-6xl sm:text-7xl md:text-8xl font-black leading-none tracking-tighter mb-6">
            <span className="block text-white">Find the right lawyer.</span>
            <span className="block text-gradient">Win your case.</span>
          </h1>

          <p className="reveal delay-200 text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed font-light mb-12">
            Lawizer connects you with verified, top-rated attorneys in your area. Filter by practice, location, and budget — instantly.
          </p>

          <div className="reveal delay-300 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="/find-a-lawyer" className="btn-glow group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold rounded-2xl text-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-500/40 no-underline">
              <span className="flex items-center gap-2">Find a Lawyer <span className="group-hover:translate-x-1 transition-transform duration-200">→</span></span>
            </a>
            <a href="/#features" className="group px-8 py-4 glass rounded-2xl text-sm font-medium text-white/70 hover:text-white transition-all duration-200 no-underline hover:border-violet-500/30 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-xs">▶</span>
              How it works
            </a>
          </div>

          <p className="reveal delay-400 mt-6 text-xs text-white/25">Free to search · No account required · Confidential</p>
        </div>

        {/* Practice area pills */}
        <div className="reveal delay-500 relative z-10 mt-16 flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
          {AREAS.map(a => (
            <a key={a} href="/find-a-lawyer" className="text-xs font-medium px-4 py-2 glass rounded-full text-white/50 hover:text-white hover:border-violet-500/30 transition-all duration-200 no-underline">{a}</a>
          ))}
        </div>
      </section>

      {/* ── Ticker ── */}
      <div className="overflow-hidden border-y border-white/5 bg-white/2 py-4">
        <div className="flex gap-12 whitespace-nowrap" style={{ animation: "ticker 20s linear infinite" }}>
          {[...Array(3)].fill(["Criminal Defense", "✦", "Family Law", "✦", "Immigration", "✦", "Personal Injury", "✦", "Corporate Law", "✦", "Real Estate", "✦", "Employment", "✦", "IP Law", "✦"]).flat().map((t, i) => (
            <span key={i} className={`text-sm font-semibold ${t === "✦" ? "text-violet-500" : "text-white/20"}`}>{t}</span>
          ))}
        </div>
      </div>

      {/* ── Stats ── */}
      <section className="py-24 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-3xl overflow-hidden">
          {STATS.map((s, i) => (
            <div key={s.label} className={`reveal delay-${i * 100} bg-[#02020a] p-10 text-center hover:bg-white/3 transition-colors duration-300`}>
              <div className="font-syne text-5xl font-black text-gradient mb-2">{s.value}</div>
              <div className="text-sm text-white/40 font-light">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="reveal text-xs font-semibold tracking-widest uppercase text-violet-400 mb-4">Why Lawizer</p>
            <h2 className="reveal delay-100 font-syne text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
              We don&apos;t just list lawyers.<br /><span className="text-gradient">We vet them.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
              <div key={f.title} className={`reveal delay-${(i % 3) * 100} glass glass-hover rounded-3xl p-8 group`}>
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 bg-violet-500/10 group-hover:bg-violet-500/20 rounded-2xl flex items-center justify-center text-2xl transition-colors duration-300">{f.icon}</div>
                  <span className="text-xs font-semibold tracking-widest uppercase text-violet-400/60 group-hover:text-violet-400 transition-colors">{f.tag}</span>
                </div>
                <h3 className="font-syne font-bold text-lg text-white mb-3">{f.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed font-light">{f.desc}</p>
                <div className="mt-6 flex items-center gap-2 text-xs text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Learn more <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-24 px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="reveal text-xs font-semibold tracking-widest uppercase text-violet-400 mb-4">Real stories</p>
            <h2 className="reveal delay-100 font-syne text-5xl font-black text-white tracking-tight">Lives changed by the<br />right legal help</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={t.name} className={`reveal delay-${i * 100} glass glass-hover rounded-3xl p-8`}>
                <div className="flex gap-1 mb-6">{[...Array(5)].map((_, j) => <span key={j} className="text-violet-400 text-sm">★</span>)}</div>
                <p className="text-white/60 text-sm leading-relaxed mb-8 font-light">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 bg-gradient-to-br ${t.color} rounded-full flex items-center justify-center text-white text-xs font-bold`}>{t.avatar}</div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-white/30">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-32 px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-900/40 via-purple-900/40 to-pink-900/40" style={{ animation: "gradient-shift 8s ease infinite", backgroundSize: "200% 200%" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-violet-600/20 rounded-full blur-3xl" />
        <div className="relative max-w-3xl mx-auto text-center">
          <h2 className="reveal font-syne text-6xl font-black text-white tracking-tight leading-tight mb-6">
            Legal help is one<br /><span className="text-gradient">search away.</span>
          </h2>
          <p className="reveal delay-100 text-white/50 text-lg font-light mb-12 max-w-xl mx-auto">
            Join 50,000+ clients who found their attorney on Lawizer. Free to search, no account required.
          </p>
          <div className="reveal delay-200 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/find-a-lawyer" className="btn-glow px-10 py-4 bg-white text-gray-900 font-bold rounded-2xl text-sm hover:bg-gray-100 transition-all duration-200 hover:-translate-y-1 no-underline">Find a Lawyer →</a>
            <a href="/pricing" className="px-10 py-4 glass rounded-2xl text-sm font-medium text-white hover:border-white/20 transition-all duration-200 no-underline">View pricing</a>
          </div>
        </div>
      </section>

    </main>
  );
}
