const PLANS = [
  {
    name: "Basic", price: "Free", period: "",
    desc: "For individuals exploring their legal options.",
    features: ["Browse all attorney profiles", "Read verified reviews", "3 contact requests/mo", "Basic search filters", "Email support"],
    missing: ["Unlimited contacts", "AI matching", "Priority support", "Document storage"],
    cta: "Get started free", highlight: false,
    gradient: "from-white/5 to-white/3",
  },
  {
    name: "Professional", price: "$29", period: "/month",
    desc: "For individuals with active legal needs.",
    features: ["Everything in Basic", "Unlimited contact requests", "AI-powered matching", "Advanced filters", "5GB document storage", "Live chat support", "Priority responses"],
    missing: ["Dedicated advisor", "Business entity support"],
    cta: "Start free trial", highlight: true, badge: "Most Popular",
    gradient: "from-violet-600/30 to-purple-900/20",
  },
  {
    name: "Enterprise", price: "$99", period: "/month",
    desc: "For businesses with ongoing legal needs.",
    features: ["Everything in Professional", "Dedicated legal advisor", "Multi-user team access", "Business entity support", "Unlimited document storage", "API access", "SLA guarantee"],
    missing: [],
    cta: "Contact sales", highlight: false,
    gradient: "from-white/5 to-white/3",
  },
];

export default function PricingPage() {
  return (
    <main className="bg-[#02020a] min-h-screen">

      <section className="relative pt-40 pb-24 px-8 text-center overflow-hidden">
        <div className="absolute inset-0 bg-mesh" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-violet-600/15 blur-3xl rounded-full" />
        <div className="relative z-10">
          <p className="reveal text-xs font-semibold tracking-widest uppercase text-violet-400 mb-4">Pricing</p>
          <h1 className="reveal delay-100 font-syne text-6xl md:text-7xl font-black text-white tracking-tight mb-6">
            Simple pricing.<br /><span className="text-gradient">No surprises.</span>
          </h1>
          <p className="reveal delay-200 text-white/40 text-lg font-light max-w-md mx-auto">Platform fees are separate from attorney fees. Cancel anytime.</p>
        </div>
      </section>

      <section className="pb-24 px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          {PLANS.map((plan, i) => (
            <div key={plan.name} className={`reveal delay-${i * 100} relative rounded-3xl overflow-hidden flex flex-col ${plan.highlight ? "scale-105 shadow-2xl shadow-violet-500/20" : ""}`}>
              <div className={`absolute inset-0 bg-gradient-to-b ${plan.gradient}`} />
              <div className={`absolute inset-0 border rounded-3xl ${plan.highlight ? "border-violet-500/40" : "border-white/8"}`} />
              {plan.badge && (
                <div className="absolute -top-px left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-600 to-purple-600 text-white text-xs font-bold px-4 py-1 rounded-b-xl">{plan.badge}</div>
              )}
              <div className="relative p-8 flex flex-col flex-1">
                <div className="mb-8">
                  <div className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-4">{plan.name}</div>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="font-syne text-5xl font-black text-white">{plan.price}</span>
                    <span className="text-sm text-white/30">{plan.period}</span>
                  </div>
                  <p className="text-sm text-white/40 font-light">{plan.desc}</p>
                </div>
                <div className="flex-1 mb-8 flex flex-col gap-2.5">
                  {plan.features.map(f => (
                    <div key={f} className="flex items-center gap-3">
                      <span className="w-5 h-5 bg-violet-500/20 rounded-full flex items-center justify-center text-violet-400 text-xs flex-shrink-0">✓</span>
                      <span className="text-sm text-white/70">{f}</span>
                    </div>
                  ))}
                  {plan.missing.map(f => (
                    <div key={f} className="flex items-center gap-3 opacity-30">
                      <span className="w-5 h-5 bg-white/5 rounded-full flex items-center justify-center text-white/30 text-xs flex-shrink-0">–</span>
                      <span className="text-sm text-white/30">{f}</span>
                    </div>
                  ))}
                </div>
                <a href="/contact" className={`text-center text-sm font-semibold py-3.5 rounded-2xl transition-all duration-300 hover:-translate-y-0.5 no-underline ${plan.highlight ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:shadow-xl hover:shadow-violet-500/30" : "glass text-white hover:border-violet-500/30"}`}>
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-8 text-xs text-white/20">14-day free trial on all paid plans · No credit card required</p>
      </section>

      <section className="py-20 px-8 border-t border-white/5">
        <div className="max-w-2xl mx-auto">
          <h2 className="reveal font-syne text-4xl font-black text-white text-center mb-12">Common questions</h2>
          <div className="flex flex-col gap-4">
            {[
              { q: "Are attorney fees separate?", a: "Yes. Lawizer's platform fee covers search, matching, and communication. Attorney fees are agreed directly between you and your lawyer." },
              { q: "Can I switch plans anytime?", a: "Yes. Upgrade or downgrade at any time. Changes take effect at the next billing cycle with no penalty." },
              { q: "Is there a free trial?", a: "All paid plans include a 14-day free trial. No credit card required to start." },
              { q: "Discounts for nonprofits?", a: "Yes — 50% off for registered nonprofits and legal aid organisations." },
            ].map((f, i) => (
              <div key={f.q} className={`reveal delay-${i * 100} glass glass-hover rounded-2xl p-6`}>
                <h3 className="font-syne font-bold text-white mb-2">{f.q}</h3>
                <p className="text-sm text-white/40 font-light leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
