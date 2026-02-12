export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-slate-800 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-16">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-teal-400">
            Contact MAI
          </p>
          <h1
            id="hero-heading"
            className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl"
          >
            Tell us about your hiring needs.
          </h1>
        </div>
        <p className="max-w-prose text-sm leading-relaxed text-slate-300 sm:text-base">
          Share a bit about your team, the role, and what success looks like. We&apos;ll
          review your message and get back to you with a clear next step.
        </p>
        <div>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-teal-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-teal-300 focus-visible:bg-teal-300"
          >
            Go to contact form
          </a>
        </div>
      </div>
    </section>
  );
}

