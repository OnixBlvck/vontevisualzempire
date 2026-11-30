import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

// BLVCK MVRKET is the visibility and marketing line of VonteVisualz.
// Custom quotes only — no fixed prices are listed here.
const STEPS = [
  {
    title: "Tell us your goal",
    text: "Tell us what you sell and what you want to achieve.",
  },
  {
    title: "We build a plan",
    text: "A marketing plan built around your goals, not a template.",
  },
  {
    title: "We create the content",
    text: "Promotional graphics, videos and posts made for your business.",
  },
  {
    title: "Track the response",
    text: "We help you track the response so you can see what is working.",
  },
];

const OPTIONS = [
  {
    title: "Content & Strategy",
    tagline: "We create it. You post it.",
    text: "Promotional graphics, videos, posts and a marketing plan — content made for you to post yourself.",
  },
  {
    title: "Managed Marketing",
    tagline: "We create, schedule and track approved content.",
    text: "We handle approved content and scheduling, and track the response for you.",
  },
];

export const Route = createFileRoute("/blvck-mvrket")({
  head: () => ({
    meta: [
      { title: "BLVCK MVRKET | VonteVisualz Marketing & Visibility" },
      {
        name: "description",
        content:
          "BLVCK MVRKET is the visibility and marketing line of VonteVisualz. Promotional graphics, videos, posts and a marketing plan — custom quotes only.",
      },
      { property: "og:title", content: "BLVCK MVRKET | VonteVisualz" },
      {
        property: "og:description",
        content:
          "You run your business. We help people find it, understand what you offer, and know how to book or buy from you.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: BlvckMvrketPage,
});

function BlvckMvrketPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-20 lg:px-8">
        <p className="label-xs text-royal">Visibility & Marketing</p>
        <h1 className="metal-text display mt-3 text-4xl sm:text-5xl">BLVCK MVRKET</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          You run your business. We help people find it, understand what you offer, and know how
          to book or buy from you.
        </p>

        <h2 className="mt-12 text-lg font-semibold tracking-wide text-foreground">What we do</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          We create your promotional graphics, videos, posts and a marketing plan — so you can
          focus on doing what you do best.
        </p>

        <h2 className="mt-12 text-lg font-semibold tracking-wide text-foreground">
          How it works
        </h2>
        <ol className="mt-6 grid gap-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="panel flex items-start gap-4 px-5 py-4">
              <span className="text-[0.6rem] tracking-[0.18em] uppercase text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block text-xs tracking-[0.16em] uppercase text-foreground">
                  {step.title}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                  {step.text}
                </span>
              </span>
            </li>
          ))}
        </ol>

        <h2 className="mt-12 text-lg font-semibold tracking-wide text-foreground">
          A simple example
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Say you charge $50 for a haircut. We create a promotion designed to get people to book
          with you. You provide the haircut and collect the payment.
        </p>
        <div className="panel mt-6 px-5 py-4">
          <p className="text-sm leading-relaxed text-foreground">
            If 10 extra customers actually pay $50 each, that is $500 in extra sales — before
            marketing and service costs.
          </p>
          <p className="mt-2 text-[0.65rem] tracking-[0.18em] uppercase text-gold">
            Example only — not a guaranteed result. Results vary.
          </p>
        </div>

        <h2 className="mt-12 text-lg font-semibold tracking-wide text-foreground">
          Choose the help you need
        </h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {OPTIONS.map((option) => (
            <div key={option.title} className="panel px-5 py-5">
              <p className="text-xs tracking-[0.16em] uppercase text-foreground">{option.title}</p>
              <p className="mt-2 text-sm font-medium text-gold">{option.tagline}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{option.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          Custom quote based on your goals and needs. Ad spend is separate if applicable.
        </p>

        <h2 className="mt-12 text-lg font-semibold tracking-wide text-foreground">
          Ready to get started?
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Tell us what you sell and what you want to achieve. We will put together a custom plan
          and quote.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href="mailto:VonteVisualz@gmail.com"
            className="flex min-h-11 items-center justify-center gap-3 border border-border bg-secondary/50 px-3 text-[0.6rem] tracking-[0.18em] uppercase text-silver transition-colors hover:border-royal/60 hover:text-foreground"
          >
            Email VonteVisualz@gmail.com
          </a>
          <a
            href="https://vontevisualzempire2027.vercel.app/#booking"
            className="flex min-h-11 items-center justify-center gap-3 border border-border bg-secondary/50 px-3 text-[0.6rem] tracking-[0.18em] uppercase text-silver transition-colors hover:border-royal/60 hover:text-foreground"
          >
            Request a booking
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
