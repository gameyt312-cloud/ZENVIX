import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center font-bold text-white text-lg">
            Z
          </div>
          <span className="text-xl font-bold tracking-tight">ZENVIX</span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition font-medium"
          >
            Launch App
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-block mb-4 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-sm">
          Your Own AI Workspace
        </div>
        <h1 className="text-4xl sm:text-6xl font-bold leading-tight mb-6">
          One AI.{" "}
          <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Every Task.
          </span>
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10">
          Chat, write code, create images, cook better, make music ideas and get help with anything —
          all inside ZENVIX. Now with chat history, quick suggestions, copy & regenerate, and a much smarter AI engine.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/dashboard"
            className="px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition font-semibold text-lg"
          >
            Start Using ZENVIX →
          </Link>
          <a
            href="#features"
            className="px-8 py-3.5 rounded-xl border border-slate-700 hover:border-slate-500 transition font-medium text-lg"
          >
            See Features
          </a>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Everything you need in one place</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Aether",
              desc: "Intelligent conversation and structured reasoning.",
              icon: "◈",
            },
            {
              title: "Forge",
              desc: "Professional code engineering, debugging and architecture.",
              icon: "⚒",
            },
            {
              title: "Lumina",
              desc: "High-quality visual prompt studio for any style.",
              icon: "✧",
            },
            {
              title: "Savor",
              desc: "Culinary recipes, technique and dietary adaptations.",
              icon: "◉",
            },
            {
              title: "Resonance",
              desc: "Original lyrics, song structure and musical ideas.",
              icon: "♫",
            },
            {
              title: "Orbit",
              desc: "Strategy, writing, productivity and business ideas.",
              icon: "◎",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 transition"
            >
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to try ZENVIX?</h2>
        <p className="text-slate-400 mb-8">
          No external API keys needed for the core experience. Open the app and start creating.
        </p>
        <Link
          href="/dashboard"
          className="inline-block px-10 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 transition font-semibold text-lg"
        >
          Open ZENVIX Dashboard
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-500 text-sm">
        <p>© 2026 ZENVIX — Your Own AI Workspace</p>
      </footer>
    </div>
  );
}
