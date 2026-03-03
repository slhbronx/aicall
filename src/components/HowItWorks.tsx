const steps = [
  {
    number: "01",
    title: "Sign Up & Choose a Plan",
    description:
      "Pick the plan that fits your business. Start with a 7-day free trial — no credit card required.",
  },
  {
    number: "02",
    title: "Set Up Your AI Agent",
    description:
      "Tell your AI agent about your business, services, and how you want calls handled. No technical skills needed.",
  },
  {
    number: "03",
    title: "Connect Your Phone",
    description:
      "Forward your business number to AICall or get a new one. Your AI agent starts answering calls instantly.",
  },
  {
    number: "04",
    title: "Sit Back & Grow",
    description:
      "Your AI agent handles calls 24/7 while you focus on your business. Monitor results from your dashboard anytime.",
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
            Up and running in minutes
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Getting started is simple. No technical knowledge required — just
            sign up, set up your agent, and start taking calls.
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
