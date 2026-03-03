"use client";

import { useState, type FormEvent } from "react";

export default function CTA() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="border-t border-card-border py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-2xl border border-card-border bg-card p-8 md:p-16">
          {/* Background glow */}
          <div className="pointer-events-none absolute -top-40 -right-40 h-80 w-80 rounded-full bg-accent/10 blur-[100px]" />

          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">

              Ready to never miss a call again?
            </h2>
            <p className="mt-4 text-muted">
              Start your 7-day free trial today. No credit card required. Set up
              your AI agent in minutes and start taking calls right away.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6">
                <div className="flex items-center justify-center gap-2 text-emerald-400">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="font-medium">Thank you!</span>
                </div>
                <p className="mt-2 text-sm text-muted">
                  We&apos;ll be in touch within 24 hours to set up your account.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4"
              >
                <input
                  type="text"
                  placeholder="Your name"
                  required
                  className="flex-1 rounded-lg border border-card-border bg-background px-4 py-3 text-sm text-foreground placeholder-muted/60 outline-none transition-colors focus:border-accent"
                />
                <input
                  type="email"
                  placeholder="you@yourbusiness.com"
                  required
                  className="flex-1 rounded-lg border border-card-border bg-background px-4 py-3 text-sm text-foreground placeholder-muted/60 outline-none transition-colors focus:border-accent"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-accent px-8 py-3 text-sm font-medium text-white transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/20"
                >
                  Get Started
                </button>
              </form>
            )}

            <p className="mt-6 text-xs text-muted/60">
              By signing up, you agree to our Terms of Service and Privacy
              Policy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
