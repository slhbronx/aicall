const steps = [
  {
    number: "01",
    title: "Connect Your Providers",
    description:
      "Link your preferred voice AI providers (Vapi, Retell, ElevenLabs) and telephony in minutes. No code required.",
  },
  {
    number: "02",
    title: "Configure Your Agents",
    description:
      "Set up AI voice agents with custom scripts, tone of voice, and business logic. Train them on your specific workflows.",
  },
  {
    number: "03",
    title: "Launch Campaigns",
    description:
      "Upload contacts, set schedules, and launch automated calling campaigns. Monitor performance in real-time.",
  },
  {
    number: "04",
    title: "Scale & Optimize",
    description:
      "Analyze call outcomes, refine agent scripts, and scale from 10 to 10,000+ calls per day with zero additional headcount.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-card-border py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            How It Works
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Go live in under 30 minutes
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            From setup to your first AI-powered call, the entire process takes
            less than half an hour.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div key={step.number} className="relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="absolute top-8 left-full hidden h-px w-full bg-gradient-to-r from-card-border to-transparent lg:block" />
              )}
              <div className="text-4xl font-bold text-accent/20">
                {step.number}
              </div>
              <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
