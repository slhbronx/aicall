export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-32">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px] animate-pulse-glow" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-card-border bg-card px-4 py-1.5 text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            AI Voice Agents — Starting at $29/mo
          </div>

          {/* Heading */}
          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl md:leading-[1.1]">
            Never Miss a Call Again.
            <br />
            <span className="gradient-text">Your AI Receptionist, 24/7.</span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
            Let AI handle your business calls around the clock. Book appointments,
            answer questions, qualify leads, and follow up with customers —
            all on autopilot. Plans start at just $29/month.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="rounded-lg bg-accent px-8 py-3.5 text-sm font-medium text-white transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/20"
            >
              Start Free Trial
            </a>
            <a
              href="#how-it-works"
              className="rounded-lg border border-card-border bg-card px-8 py-3.5 text-sm font-medium text-foreground transition-all hover:border-muted/40 hover:bg-card-hover"
            >
              See How It Works
            </a>
          </div>

          {/* Stats */}
          <div className="mt-20 grid w-full max-w-3xl grid-cols-2 gap-8 border-t border-card-border pt-10 md:grid-cols-4">
            {[
              { value: "99.9%", label: "Uptime" },
              { value: "10K+", label: "Businesses" },
              { value: "<1s", label: "Response Time" },
              { value: "24/7", label: "Availability" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold tracking-tight md:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
