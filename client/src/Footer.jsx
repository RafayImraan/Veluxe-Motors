export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black py-16">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black/80 to-black" />
      <div className="absolute inset-0 opacity-70">
        <div className="absolute -top-32 right-12 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute -bottom-32 left-12 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
      </div>
      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="flex flex-col gap-5">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Aurum Motors</p>
          <h3 className="text-2xl text-white/90">A private studio for performance collectors.</h3>
          <p className="max-w-sm text-sm text-white/70">
            Concierge-driven, precision-engineered vehicles and cinematic experiences for a curated clientele.
          </p>
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-white/50">
            <span className="h-[1px] w-12 bg-gold/60" />
            Aurum Signature Circle
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li>Concierge: +92 (333) 24227539</li>
            <li>Email: abduraffay@gmail.com</li>
            <li>Studio: Beverly Hills, CA</li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Explore</p>
          <div className="mt-4 flex flex-col gap-2 text-sm text-white/70">
            <a className="transition hover:text-gold" href="#models">
              Signature Collection
            </a>
            <a className="transition hover:text-gold" href="#technology">
              Technology
            </a>
            <a className="transition hover:text-gold" href="#experience">
              Experience
            </a>
            <a className="transition hover:text-gold" href="#private-collection">
              Private Collection
            </a>
          </div>
        </div>

        <div className="glass-panel rounded-3xl border border-white/10 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Private Updates</p>
          <p className="mt-3 text-sm text-white/70">
            Receive atelier news, limited build slots, and curated launches.
          </p>
          <form className="mt-4 flex flex-col gap-3">
            <input
              type="email"
              placeholder="you@domain.com"
              className="rounded-full border border-white/20 bg-black/40 px-4 py-2 text-sm text-white/80 placeholder:text-white/40 focus:border-gold focus:outline-none"
            />
            <button type="button" className="btn-gold w-full">
              Subscribe
            </button>
          </form>
          <div className="mt-4 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/50">
            <span className="h-[1px] w-10 bg-gold/40" />
            Private Studio Access
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 pt-6 text-xs text-white/50">
        <span>© 2026 Aurum Motors. All rights reserved.</span>
        <div className="flex items-center gap-4">
          <a className="transition hover:text-gold" href="#top">
            Instagram
          </a>
          <a className="transition hover:text-gold" href="#top">
            LinkedIn
          </a>
          <a className="transition hover:text-gold" href="#top">
            YouTube
          </a>
        </div>
        <button
          type="button"
          className="rounded-full border border-white/20 px-4 py-2 uppercase tracking-[0.3em] transition hover:border-gold hover:text-gold"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Back to Top
        </button>
      </div>
    </footer>
  );
}
