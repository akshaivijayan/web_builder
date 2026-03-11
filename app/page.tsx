import { Sparkles, WandSparkles } from "lucide-react";

import { LandingGenerateForm } from "@/components/site/landing-generate-form";
import { TopNav } from "@/components/site/top-nav";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const samplePrompts = [
  "Create a SaaS landing page for a team productivity app with a pricing section.",
  "Build a modern portfolio page for a product designer in New York.",
  "Generate a startup landing page for AI bookkeeping software."
];

const features = [
  {
    title: "Prompt to Production UI",
    description:
      "Turn plain-English prompts into polished website sections in seconds."
  },
  {
    title: "Instant Section Variations",
    description:
      "Regenerate hero, testimonials, and CTAs with one click while preserving style."
  },
  {
    title: "Deploy-Ready Output",
    description:
      "Export clean React code that feels handcrafted, not generic template output."
  }
];

const testimonials = [
  {
    quote:
      "PromptSite helped us launch our waitlist page in 15 minutes. The quality was surprisingly high.",
    name: "Maya Turner",
    role: "Founder, Orbitly"
  },
  {
    quote:
      "The generated layouts feel like a designer touched every section. It is now part of our weekly workflow.",
    name: "Alex Kim",
    role: "Growth Lead, Northgrid"
  },
  {
    quote:
      "Our marketing team iterates 5x faster by starting with PromptSite drafts and refining from there.",
    name: "Rohan Patel",
    role: "Head of Marketing, Fluxbase"
  }
];

export default function LandingPage() {
  return (
    <div className="app-shell min-h-screen">
      <TopNav />

      <main>
        <section className="container py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="animate-fade-up">
              <Sparkles className="mr-1 h-3.5 w-3.5" />
              AI Website Builder
            </Badge>
            <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-slate-950 animate-fade-up md:text-6xl">
              Build Websites With Just a Prompt
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-balance text-lg text-slate-600 animate-fade-up animate-delay-150">
              Describe your idea and get a beautiful landing page instantly.
            </p>
          </div>

          <Card className="mx-auto mt-10 max-w-3xl rounded-3xl border-slate-200/80 surface-glow animate-fade-up animate-delay-300">
            <CardContent className="p-4 sm:p-6">
              <LandingGenerateForm />
            </CardContent>
          </Card>
        </section>

        <section className="container py-10">
          <div className="mb-6 flex items-center gap-2 text-slate-900">
            <WandSparkles className="h-4 w-4" />
            <h2 className="text-lg font-semibold">Example Prompts</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {samplePrompts.map((prompt) => (
              <Card key={prompt} className="rounded-2xl border-slate-200/70 bg-white/65 transition-transform hover:-translate-y-0.5">
                <CardContent className="p-5">
                  <p className="text-sm leading-relaxed text-slate-700">{prompt}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="features" className="container py-14 md:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Built for fast-moving teams
            </h2>
            <p className="mt-4 text-slate-600">
              Everything you need to go from idea to launch-ready landing page.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="rounded-2xl border-slate-200/70 bg-white/70 transition-transform hover:-translate-y-0.5">
                <CardContent className="p-6">
                  <h3 className="text-base font-semibold text-slate-900">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="testimonials" className="container py-14 md:py-20">
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((item) => (
              <Card key={item.name} className="rounded-2xl border-slate-200/70 bg-white/70 transition-transform hover:-translate-y-0.5">
                <CardContent className="p-6">
                  <p className="text-sm leading-relaxed text-slate-700">&ldquo;{item.quote}&rdquo;</p>
                  <div className="mt-5">
                    <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer id="pricing" className="border-t border-slate-200/80 py-8">
        <div className="container flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>(c) {new Date().getFullYear()} PromptSite. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-slate-900">
              Terms
            </a>
            <a href="#" className="hover:text-slate-900">
              Privacy
            </a>
            <a href="#" className="hover:text-slate-900">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
