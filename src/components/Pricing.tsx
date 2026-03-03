const plans = [
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    description: "Perfect for small businesses and solo professionals getting started with AI calls.",
    features: [
      "1 AI voice agent",
      "Up to 100 calls/month",
      "Inbound call handling",
      "Appointment booking",
      "Call recordings & transcripts",
      "Email support",
    ],
    cta: "Start Free Trial",
    featured: false,
  },
  {
    name: "Pro",
    price: "$79",
    period: "/month",
    description: "For growing businesses that need more capacity and outbound capabilities.",
    features: [
      "3 AI voice agents",
      "Up to 500 calls/month",
      "Inbound & outbound calls",
      "CRM integration",
      "Smart scheduling",
      "Advanced analytics",
      "Priority support",
    ],
    cta: "Start Free Trial",
    featured: true,
  },
  {
    name: "Business",
    price: "$199",
    period: "/month",
    description: "For established businesses that need full automation at scale.",
    features: [
      "Unlimited AI voice agents",
      "Unlimited calls",
      "Multi-location support",
      "Custom voice & scripts",
      "API & webhook access",
      "Dedicated account manager",
      "Phone & chat support",
    ],
    cta: "Start Free Trial",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="border-t border-card-border py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            Pricing
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            No hidden fees. No long-term contracts. Pick a plan that fits your
            business and start automating calls today.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-xl border p-6 transition-all ${
                plan.featured
                  ? "border-accent/50 bg-accent/5 shadow-lg shadow-accent/5"
                  : "border-card-border bg-card hover:border-accent/20"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 py-0.5 text-xs font-medium text-white">
                  Most Popular
                </div>
              )}
              <div>
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-sm text-muted">{plan.period}</span>
                </div>
                <p className="mt-3 text-sm text-muted">{plan.description}</p>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-muted"
                  >
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-6 block rounded-lg py-2.5 text-center text-sm font-medium transition-all ${
                  plan.featured
                    ? "bg-accent text-white hover:bg-accent-light"
                    : "border border-card-border bg-card-hover text-foreground hover:border-accent/30"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          All plans include a 7-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}
