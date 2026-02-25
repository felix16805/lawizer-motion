const TEAM = [
  { name: "Alexandra Moore", role: "CEO & Co-Founder", bio: "Former public defender with 15 years in criminal law. Built Lawizer to make legal help accessible to everyone.", avatar: "AM", color: "from-violet-600 to-purple-700" },
  { name: "James Okafor", role: "CTO & Co-Founder", bio: "Ex-Google engineer. Obsessed with building technology that solves real human problems at scale.", avatar: "JO", color: "from-pink-600 to-rose-700" },
  { name: "Priya Nair", role: "Head of Attorney Relations", bio: "Bar-certified attorney who ensures every lawyer on Lawizer meets our strict verification standards.", avatar: "PN", color: "from-emerald-600 to-teal-700" },
  { name: "Carlos Mendez", role: "Head of Product", bio: "Designed legal tech products for 10+ years. Passionate about making complex processes feel simple.", avatar: "CM", color: "from-blue-600 to-indigo-700" },
];

const VALUES = [
  { icon: "⚖️", title: "Justice for all", desc: "Legal help shouldn't be a privilege. We're on a mission to make quality representation accessible to everyone, regardless of income." },
  { icon: "🔍", title: "Radical transparency", desc: "No hidden fees, no fake reviews, no paid placements. Every ranking and rating is earned, never bought." },
  { icon: "🛡️", title: "Privacy first", desc: "Your legal matters are deeply personal. We treat your data with the same confidentiality your attorney would." },
  { icon: "🤝", title: "Genuine trust", desc: "We only list attorneys we'd recommend to our own families. Every lawyer is verified, reviewed, and held accountable." },
];

const MILESTONES = [
  { year: "2020", event: "Lawizer founded in Kolkata." },
  { year: "2021", event: "Reached 1,000 verified attorneys. Launched AI-powered matching." },
  { year: "2022", event: "Expanded to all 50 states. Series A funding of $12M raised." },
  { year: "2023", event: "10,000+ attorneys on platform. Launched mobile apps for iOS and Android." },
  { year: "2024", event: "50,000+ clients served. Named #1 legal tech platform by Forbes." },
  { year: "2025", event: "12,000+ verified attorneys. Expanding internationally to UK and Canada." },
];

export default function AboutPage() {
  return (
    <main className="bg-[#02020a] min-h-screen">

      {/* ── Header ── */}
      <section className="relative pt-40 pb-24 px-8 text-center overflow-hidden">
        <div className="absolute inset-0 bg-mesh" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-violet-600/15 blur-3xl rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-violet-500/10 rounded-full" style={{ animation: "spin-slow 30s linear infinite" }} />
        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="reveal text-xs font-semibold tracking-widest uppercase text-violet-400 mb-4">Our Story</p>
          <h1 className="reveal delay-100 font-syne text-6xl md:text-7xl font-black text-white tracking-tight leading-none mb-6">
            Justice shouldn&apos;t be<br /><span className="text-gradient">hard to find.</span>
          </h1>
          <p className="reveal delay-200 text-white/40 text-lg font-light leading-relaxed">
            Lawizer was built by lawyers and engineers who saw how broken the process of finding legal help was — and decided to fix it.
          </p>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="py-24 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="reveal text-xs font-semibold tracking-widest uppercase text-violet-400 mb-4">Our Mission</p>
            <h2 className="reveal delay-100 font-syne text-5xl font-black text-white tracking-tight leading-tight mb-6">
              Making legal help<br /><span className="text-gradient">human again.</span>
            </h2>
            <p className="reveal delay-200 text-white/40 font-light leading-relaxed text-lg mb-6">
              Every day, millions of people face legal problems alone — not because help doesn&apos;t exist, but because they don&apos;t know how to find it, afford it, or trust it.
            </p>
            <p className="reveal delay-300 text-white/40 font-light leading-relaxed text-lg">
              Lawizer changes that. We&apos;ve built the most rigorous attorney verification process in the industry, combined with technology that matches you to exactly the right lawyer in minutes — not weeks.
            </p>
          </div>

          {/* Stats card */}
          <div className="reveal reveal-right grid grid-cols-2 gap-4">
            {[
              { value: "12K+", label: "Verified Attorneys" },
              { value: "50K+", label: "Clients Served" },
              { value: "98%", label: "Satisfaction Rate" },
              { value: "180+", label: "Practice Areas" },
            ].map(s => (
              <div key={s.label} className="glass glass-hover rounded-3xl p-8 text-center">
                <div className="font-syne text-4xl font-black text-gradient mb-2">{s.value}</div>
                <div className="text-sm text-white/40 font-light">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-24 px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-40" />
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="reveal text-xs font-semibold tracking-widest uppercase text-violet-400 mb-4">What we stand for</p>
            <h2 className="reveal delay-100 font-syne text-5xl font-black text-white tracking-tight">Our values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v, i) => (
              <div key={v.title} className={`reveal delay-${i * 100} glass glass-hover rounded-3xl p-8 group`}>
                <div className="w-12 h-12 bg-violet-500/10 group-hover:bg-violet-500/20 rounded-2xl flex items-center justify-center text-2xl mb-5 transition-colors duration-300">{v.icon}</div>
                <h3 className="font-syne font-bold text-white text-lg mb-3">{v.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed font-light">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-24 px-8 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <p className="reveal text-xs font-semibold tracking-widest uppercase text-violet-400 mb-4">How we got here</p>
            <h2 className="reveal delay-100 font-syne text-5xl font-black text-white tracking-tight">Our journey</h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-violet-500/20 to-transparent" />
            <div className="flex flex-col gap-8">
              {MILESTONES.map((m, i) => (
                <div key={m.year} className={`reveal delay-${i * 100} flex gap-8 items-start`}>
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-purple-700 rounded-xl flex items-center justify-center font-syne font-black text-white text-xs z-10 relative">{m.year}</div>
                  </div>
                  <div className="glass glass-hover rounded-2xl p-5 flex-1">
                    <p className="text-sm text-white/60 font-light leading-relaxed">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="py-24 px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-30" />
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="reveal text-xs font-semibold tracking-widest uppercase text-violet-400 mb-4">The people behind Lawizer</p>
            <h2 className="reveal delay-100 font-syne text-5xl font-black text-white tracking-tight">Meet the team</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((t, i) => (
              <div key={t.name} className={`reveal delay-${i * 100} glass glass-hover rounded-3xl overflow-hidden group`}>
                <div className={`bg-gradient-to-br ${t.color} p-8 flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`, backgroundSize: "20px 20px" }} />
                  <div className="relative w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center font-syne font-black text-white text-2xl">{t.avatar}</div>
                </div>
                <div className="p-6">
                  <h3 className="font-syne font-bold text-white text-base mb-1">{t.name}</h3>
                  <p className="text-xs font-semibold text-violet-400 mb-3 tracking-wide">{t.role}</p>
                  <p className="text-xs text-white/40 leading-relaxed font-light">{t.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-8 border-t border-white/5">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="reveal font-syne text-5xl font-black text-white tracking-tight mb-6">
            Ready to find your<br /><span className="text-gradient">lawyer?</span>
          </h2>
          <p className="reveal delay-100 text-white/40 font-light text-lg mb-10">Join 50,000+ clients who found the right legal help on Lawizer.</p>
          <div className="reveal delay-200 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/find-a-lawyer" className="btn-glow px-10 py-4 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-bold rounded-2xl text-sm hover:shadow-2xl hover:shadow-violet-500/40 transition-all duration-200 hover:-translate-y-1 no-underline">Find a Lawyer →</a>
            <a href="/contact" className="px-10 py-4 glass rounded-2xl text-sm font-medium text-white hover:border-white/20 transition-all duration-200 no-underline">Contact us</a>
          </div>
        </div>
      </section>

    </main>
  );
}