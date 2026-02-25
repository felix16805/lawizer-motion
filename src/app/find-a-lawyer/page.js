"use client";
import { useState } from "react";

const PRACTICE_AREAS = ["All Areas", "Criminal Defense", "Family Law", "Immigration", "Personal Injury", "Corporate Law", "Real Estate", "Employment Law", "Intellectual Property", "Bankruptcy", "Tax Law"];

const LAWYERS = [
  { name: "Margaret Chen", title: "Senior Partner", firm: "Chen & Associates", area: "Criminal Defense", rating: 4.9, reviews: 312, exp: "18 yrs", location: "New York, NY", rate: "$350/hr", avatar: "MC", badges: ["Top Rated", "Free Consult"], color: "from-violet-600 to-purple-700" },
  { name: "James Okafor", title: "Lead Attorney", firm: "Okafor Law Group", area: "Personal Injury", rating: 4.8, reviews: 248, exp: "14 yrs", location: "Chicago, IL", rate: "$300/hr", avatar: "JO", badges: ["Free Consult"], color: "from-pink-600 to-rose-700" },
  { name: "Sofia Reyes", title: "Partner", firm: "Reyes Immigration Law", area: "Immigration", rating: 5.0, reviews: 189, exp: "11 yrs", location: "Miami, FL", rate: "$280/hr", avatar: "SR", badges: ["Top Rated", "Bilingual"], color: "from-emerald-600 to-teal-700" },
  { name: "David Park", title: "Managing Partner", firm: "Park & Kim LLP", area: "Corporate Law", rating: 4.7, reviews: 143, exp: "20 yrs", location: "San Francisco, CA", rate: "$420/hr", avatar: "DP", badges: ["Top Rated"], color: "from-blue-600 to-indigo-700" },
  { name: "Aisha Johnson", title: "Attorney", firm: "Johnson Family Law", area: "Family Law", rating: 4.9, reviews: 267, exp: "9 yrs", location: "Atlanta, GA", rate: "$240/hr", avatar: "AJ", badges: ["Free Consult", "Bilingual"], color: "from-amber-600 to-orange-700" },
  { name: "Carlos Mendez", title: "Senior Counsel", firm: "Mendez & Partners", area: "Real Estate", rating: 4.6, reviews: 98, exp: "15 yrs", location: "Los Angeles, CA", rate: "$310/hr", avatar: "CM", badges: ["Top Rated"], color: "from-cyan-600 to-sky-700" },
];

function Stars({ rating }) {
  return (
    <span className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={`text-xs ${i <= Math.round(rating) ? "text-violet-400" : "text-white/10"}`}>★</span>
      ))}
    </span>
  );
}

export default function FindALawyer() {
  const [search, setSearch] = useState("");
  const [area, setArea] = useState("All Areas");
  const [location, setLocation] = useState("");

  const filtered = LAWYERS.filter(l => {
    const matchArea = area === "All Areas" || l.area === area;
    const matchSearch = l.name.toLowerCase().includes(search.toLowerCase()) || l.area.toLowerCase().includes(search.toLowerCase()) || l.firm.toLowerCase().includes(search.toLowerCase());
    const matchLocation = !location || l.location.toLowerCase().includes(location.toLowerCase());
    return matchArea && matchSearch && matchLocation;
  });

  return (
    <main className="bg-[#02020a] min-h-screen">

      {/* Header + Search */}
      <section className="relative pt-40 pb-16 px-8 overflow-hidden">
        <div className="absolute inset-0 bg-mesh" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-violet-600/15 blur-3xl rounded-full" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="reveal text-xs font-semibold tracking-widest uppercase text-violet-400 mb-4">Attorney Directory</p>
          <h1 className="reveal delay-100 font-syne text-5xl md:text-6xl font-black text-white tracking-tight mb-4">
            Find your <span className="text-gradient">attorney.</span>
          </h1>
          <p className="reveal delay-200 text-white/40 font-light text-lg mb-10">Search 12,000+ verified lawyers by name, practice area, or location.</p>

          {/* Search bar */}
          <div className="reveal delay-300 glass rounded-2xl p-2 flex flex-col sm:flex-row gap-2">
            <input type="text" placeholder="Search by name, firm, or legal issue..." value={search} onChange={e => setSearch(e.target.value)}
              className="flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder-white/25 outline-none" />
            <input type="text" placeholder="City or state..." value={location} onChange={e => setLocation(e.target.value)}
              className="sm:w-44 bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none focus:border-violet-500/50 transition-colors" />
            <button className="btn-glow px-6 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white text-sm font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5 border-none cursor-none">
              Search →
            </button>
          </div>
        </div>
      </section>

      {/* Filters + Results */}
      <section className="pb-24 px-8">
        <div className="max-w-7xl mx-auto">

          {/* Practice area filters */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {PRACTICE_AREAS.map(a => (
              <button key={a} onClick={() => setArea(a)} className={`text-xs font-semibold px-4 py-2 rounded-full transition-all duration-200 border-none cursor-none ${area === a ? "bg-violet-600 text-white shadow-lg shadow-violet-500/25" : "glass text-white/50 hover:text-white hover:border-violet-500/30"}`}>
                {a}
              </button>
            ))}
          </div>

          {/* Count */}
          <p className="text-xs text-white/30 mb-6 text-center">{filtered.length} attorney{filtered.length !== 1 ? "s" : ""} found</p>

          {/* Cards */}
          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <div className="text-4xl mb-4">⚖️</div>
              <p className="font-syne font-bold text-white text-xl mb-2">No attorneys found</p>
              <p className="text-white/30 text-sm">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((l, i) => (
                <div key={l.name} className={`reveal delay-${(i % 3) * 100} glass glass-hover rounded-3xl overflow-hidden group`}>
                  {/* Card header */}
                  <div className={`bg-gradient-to-br ${l.color} p-6 flex items-start gap-4 relative overflow-hidden`}>
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`, backgroundSize: "20px 20px" }} />
                    <div className="relative w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center font-syne font-black text-white text-lg flex-shrink-0">{l.avatar}</div>
                    <div className="relative">
                      <h3 className="font-syne font-bold text-white text-base mb-0.5">{l.name}</h3>
                      <p className="text-white/70 text-xs mb-3">{l.title} · {l.firm}</p>
                      <div className="flex gap-1.5 flex-wrap">
                        {l.badges.map(b => (
                          <span key={b} className="text-xs font-semibold bg-white/15 text-white px-2.5 py-0.5 rounded-full">{b}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="p-6">
                    <div className="grid grid-cols-2 gap-3 mb-5">
                      {[
                        { label: "Practice", val: l.area },
                        { label: "Experience", val: l.exp },
                        { label: "Location", val: l.location },
                        { label: "Rate", val: l.rate },
                      ].map(item => (
                        <div key={item.label}>
                          <div className="text-xs text-white/25 uppercase tracking-wider mb-1">{item.label}</div>
                          <div className="text-sm text-white font-medium">{item.val}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 pb-5 mb-5 border-b border-white/5">
                      <Stars rating={l.rating} />
                      <span className="text-sm font-semibold text-violet-400">{l.rating}</span>
                      <span className="text-xs text-white/30">({l.reviews} reviews)</span>
                    </div>

                    <div className="flex gap-3">
                      <a href="/contact" className="flex-1 text-center text-xs font-semibold py-2.5 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white rounded-xl transition-all duration-200 no-underline">Book Consult</a>
                      <a href="/contact" className="px-4 py-2.5 glass text-xs font-medium text-white/70 hover:text-white rounded-xl transition-all duration-200 no-underline">Profile</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
