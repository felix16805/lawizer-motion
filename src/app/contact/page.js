"use client";
import { useState } from "react";

const TOPICS = ["Find a lawyer", "Lawyer application", "Billing & plans", "Technical support", "Press inquiry", "Other"];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", _open: false });
  const [focused, setFocused] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const update = (f) => (e) => setForm(s => ({ ...s, [f]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 1600);
  };

  const inputClass = (f) => `w-full bg-white/3 border rounded-xl px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 font-['DM_Sans'] placeholder-white/20 ${focused === f ? "border-violet-500 bg-violet-500/5 shadow-lg shadow-violet-500/10 ring-4 ring-violet-500/10" : "border-white/8 hover:border-white/15"}`;
  const labelClass = "block text-xs font-semibold tracking-widest uppercase text-white/30 mb-2";

  return (
    <main className="bg-[#02020a] min-h-screen">

      <section className="relative pt-40 pb-20 px-8 text-center overflow-hidden">
        <div className="absolute inset-0 bg-mesh" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-violet-600/15 blur-3xl rounded-full" />
        <div className="relative z-10">
          <p className="reveal text-xs font-semibold tracking-widest uppercase text-violet-400 mb-4">Contact</p>
          <h1 className="reveal delay-100 font-syne text-6xl font-black text-white tracking-tight mb-4">
            We&apos;re here to <span className="text-gradient">help.</span>
          </h1>
          <p className="reveal delay-200 text-white/40 font-light text-lg">Questions about finding a lawyer, billing, or anything else — reach out.</p>
        </div>
      </section>

      <section className="pb-24 px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8">

          <div className="md:col-span-2 flex flex-col gap-4">
            {[
              { icon: "📧", label: "Email", value: "hello@lawizer.com" },
              { icon: "📞", label: "Phone", value: "+1 (800) 529-4937" },
              { icon: "📍", label: "Address", value: "350 5th Avenue, New York, NY" },
              { icon: "🕐", label: "Hours", value: "Mon–Fri, 8am–8pm EST" },
            ].map((c, i) => (
              <div key={c.label} className={`reveal delay-${i * 100} glass glass-hover rounded-2xl p-5 flex items-center gap-4`}>
                <div className="w-11 h-11 bg-violet-500/10 rounded-xl flex items-center justify-center text-xl flex-shrink-0">{c.icon}</div>
                <div>
                  <div className="text-xs font-semibold tracking-widest uppercase text-violet-400 mb-0.5">{c.label}</div>
                  <div className="text-sm text-white/70">{c.value}</div>
                </div>
              </div>
            ))}

            <div className="reveal delay-400 relative rounded-2xl overflow-hidden p-6 mt-2">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 to-pink-600/10" />
              <div className="absolute inset-0 border border-violet-500/20 rounded-2xl" />
              <div className="relative">
                <div className="text-xs font-semibold tracking-widest uppercase text-violet-400 mb-2">Are you an attorney?</div>
                <h3 className="font-syne font-bold text-xl text-white mb-2">Join Lawizer&apos;s Network</h3>
                <p className="text-sm text-white/40 font-light leading-relaxed mb-5">Get discovered by thousands of clients seeking legal help in your practice area.</p>
                <a href="#" className="inline-flex items-center gap-2 text-xs font-bold text-white bg-violet-600 hover:bg-violet-500 px-4 py-2.5 rounded-xl transition-colors no-underline">Apply as a Lawyer →</a>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 reveal reveal-right">
            <div className="glass rounded-3xl p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-violet-600/10 rounded-full blur-2xl pointer-events-none" />

              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 text-center relative z-10">
                  <div className="w-20 h-20 bg-violet-500/10 border border-violet-500/30 rounded-full flex items-center justify-center text-3xl mb-6" style={{ animation: "pulse-glow 2s infinite" }}>✓</div>
                  <h3 className="font-syne text-3xl font-black text-white mb-3">Message sent!</h3>
                  <p className="text-white/40 text-sm max-w-xs leading-relaxed">We&apos;ll get back to you within one business day.</p>
                  <button onClick={() => setSent(false)} className="mt-8 text-sm font-semibold text-violet-400 hover:text-violet-300 bg-transparent border-none cursor-none transition-colors">Send another →</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-5">
                  <div className="grid grid-cols-2 gap-5">
                    {[{ label: "Full Name", field: "name", placeholder: "Enter your name", type: "text" }, { label: "Email", field: "email", placeholder: "example@example.com", type: "email" }].map(f => (
                      <div key={f.field}>
                        <label className={labelClass}>{f.label}</label>
                        <input type={f.type} required placeholder={f.placeholder} value={form[f.field]} onChange={update(f.field)} onFocus={() => setFocused(f.field)} onBlur={() => setFocused("")} className={inputClass(f.field)} />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className={labelClass}>Subject</label>
                    <div className="relative">
                      <div onClick={() => setForm(f => ({ ...f, _open: !f._open }))} className={`w-full bg-white/3 border rounded-xl px-4 py-3.5 text-sm cursor-none select-none flex items-center justify-between transition-all duration-300 ${form._open ? "border-violet-500 bg-violet-500/5 ring-4 ring-violet-500/10" : form.subject ? "border-violet-500/40" : "border-white/8 hover:border-white/15"}`}>
                        <span className={form.subject ? "text-white" : "text-white/20"}>{form.subject || "Select a topic..."}</span>
                        <span className={`text-xs transition-all duration-300 ${form._open ? "rotate-180 text-violet-400" : "text-white/20"}`}>▼</span>
                      </div>
                      {form._open && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-[#0d0d1a] border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden">
                          {TOPICS.map((o, i) => (
                            <div key={o} onClick={() => setForm(f => ({ ...f, subject: o, _open: false }))} className={`px-4 py-3 text-sm cursor-none flex items-center justify-between transition-all duration-150 ${form.subject === o ? "bg-violet-600/15 text-violet-300" : "text-white/50 hover:bg-white/5 hover:text-white"} ${i < TOPICS.length - 1 ? "border-b border-white/5" : ""}`}>
                              {o}
                              {form.subject === o && <span className="text-violet-400 text-xs">✓</span>}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    {form.subject && (
                      <div className="mt-2 inline-flex items-center gap-1.5 bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold px-3 py-1 rounded-full">
                        ✓ {form.subject}
                        <span onClick={() => setForm(f => ({ ...f, subject: "" }))} className="cursor-none opacity-50 hover:opacity-100 ml-1">✕</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className={labelClass}>Message</label>
                    <textarea required placeholder="Tell us how we can help..." value={form.message} onChange={update("message")} onFocus={() => setFocused("message")} onBlur={() => setFocused("")} className={`${inputClass("message")} resize-none min-h-36`} />
                  </div>

                  <button type="submit" disabled={sending} className="btn-glow w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 disabled:opacity-60 text-white font-semibold py-4 rounded-2xl text-sm transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2 border-none cursor-none">
                    {sending ? (
                      <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full" style={{ animation: "spin-slow 0.7s linear infinite" }} />Sending...</>
                    ) : "Send message →"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
