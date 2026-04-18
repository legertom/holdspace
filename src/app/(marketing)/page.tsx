"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Users,
  FileCheck2,
  Clock,
  ShieldCheck,
  Link2,
  Receipt,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-cream-50">
      {/* Nav */}
      <header className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-display text-xl text-moss-900 inline-flex items-baseline gap-1"
        >
          Holdspace
          <span className="h-[5px] w-[5px] rounded-full bg-terra-500 translate-y-[-2px]" />
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-[13px] text-moss-800">
          <a href="#product" className="hover:underline underline-offset-4">
            Product
          </a>
          <a href="#features" className="hover:underline underline-offset-4">
            Features
          </a>
          <a href="#pricing" className="hover:underline underline-offset-4">
            Pricing
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard">Sign in</Link>
          </Button>
          <Button variant="primary" size="sm" asChild>
            <Link href="/dashboard">Start free</Link>
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 pt-12 md:pt-20 pb-20 md:pb-24">
        <div className="max-w-3xl">
          <Badge tone="terra" className="mb-5">
            <Sparkles className="h-3 w-3" /> Now in private beta
          </Badge>
          <h1 className="font-display text-[48px] md:text-[78px] leading-[1.02] text-moss-900 tracking-[-0.02em]">
            Doula care,
            <br />
            without the paperwork tax.
          </h1>
          <p className="mt-6 text-[17px] md:text-[19px] text-ink-muted leading-relaxed max-w-2xl">
            Holdspace is the practice OS for modern doula care. Track clients,
            log services, and generate Carrot and Maven reimbursement packages
            in a single click — so you spend your afternoons with families, not
            inside a spreadsheet.
          </p>
          <div className="mt-8 flex items-center gap-3 flex-wrap">
            <Button variant="primary" size="lg" asChild>
              <Link href="/dashboard">
                Start free <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <Link href="/dashboard">See a demo</Link>
            </Button>
          </div>
          <div className="mt-10 text-[12px] uppercase tracking-[0.12em] text-ink-muted">
            Built with practicing doulas in Brooklyn, Austin, and Oakland
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="bg-cream-100 border-y border-cream-200 py-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-12">
            <div className="text-[12px] uppercase tracking-[0.12em] text-terra-600">
              The problem
            </div>
            <h2 className="font-display text-3xl md:text-4xl text-moss-900 mt-2 tracking-[-0.01em]">
              Every tool says: &ldquo;not designed for doulas.&rdquo;
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                stat: "30 min",
                label:
                  "Average time doulas spend preparing a single Carrot reimbursement by hand.",
              },
              {
                stat: "0",
                label:
                  "Practice management tools that support Carrot and Maven out of the box.",
              },
              {
                stat: "Sheets",
                label:
                  "Most doulas are tracking reimbursement status in a Google Sheet, still.",
              },
            ].map((p) => (
              <div
                key={p.stat}
                className="rounded-xl border border-cream-200 bg-cream-50 p-6"
              >
                <div className="font-display text-[44px] text-moss-900 leading-none">
                  {p.stat}
                </div>
                <div className="text-[14px] text-ink-muted mt-3 leading-relaxed">
                  {p.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product preview */}
      <section
        id="product"
        className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-24"
      >
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-[12px] uppercase tracking-[0.12em] text-terra-600">
            The wedge
          </div>
          <h2 className="font-display text-3xl md:text-5xl text-moss-900 mt-2 tracking-[-0.015em]">
            Carrot and Maven paperwork, in one click.
          </h2>
          <p className="text-[16px] text-ink-muted mt-4">
            Holdspace pulls from your service log and credentials to generate a
            superbill and attestation that matches what each benefits provider
            expects. You review. You send.
          </p>
        </div>

        <div className="mt-14 rounded-2xl border border-cream-200 bg-gradient-to-b from-cream-100 to-cream-50 p-6 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="paper rounded-xl p-6">
              <div className="text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                Document preview
              </div>
              <div className="mt-3 font-display text-xl text-moss-900 uppercase tracking-[0.1em]">
                Superbill
              </div>
              <div className="mt-3 text-[12px] text-ink-muted">
                Prenatal visits · Nov 2025 — Apr 2026
              </div>
              <div className="mt-5 space-y-1.5 text-[12px] text-moss-900">
                {[
                  ["12/03/2025", "Prenatal consultation", "$300.00"],
                  ["01/14/2026", "Prenatal visit", "$225.00"],
                  ["02/04/2026", "Prenatal visit", "$300.00"],
                  ["03/18/2026", "Prenatal visit", "$300.00"],
                ].map((row) => (
                  <div
                    key={row[0]}
                    className="flex justify-between border-b border-cream-200 pb-1.5"
                  >
                    <span className="tabular-nums text-ink-muted w-24">
                      {row[0]}
                    </span>
                    <span className="flex-1 px-2">{row[1]}</span>
                    <span className="tabular-nums">{row[2]}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-moss-900/20 flex justify-between text-[13px]">
                <span className="text-ink-muted">Total due</span>
                <span className="font-display text-[17px] tabular-nums">
                  $2,100.00
                </span>
              </div>
            </div>
            <div className="paper rounded-xl p-6">
              <div className="text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                Document preview
              </div>
              <div className="mt-3 font-display text-xl text-moss-900">
                Doula Care Attestation
              </div>
              <div className="mt-3 text-[12px] text-ink-muted italic">
                Carrot-compatible documentation
              </div>
              <p className="mt-5 text-[12px] text-moss-900 leading-relaxed">
                I, Amara Okoye, CD(DONA) CPD, attest that I provided doula
                services to Maya Chen between December 3, 2025 and April 18,
                2026 totaling 14 hours across 8 sessions…
              </p>
              <div className="mt-5 pt-3 border-t border-cream-200 text-[11px] text-ink-muted">
                <div>DONA International · Certified Birth Doula</div>
                <div>Cert #DB-184229 · Valid through Mar 2027</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section
        id="features"
        className="bg-cream-100 border-t border-cream-200 py-20"
      >
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-12">
            <div className="text-[12px] uppercase tracking-[0.12em] text-terra-600">
              Everything your practice needs
            </div>
            <h2 className="font-display text-3xl md:text-4xl text-moss-900 mt-2 tracking-[-0.01em]">
              Holdspace, end to end.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                icon: Users,
                title: "Client CRM",
                body:
                  "Track everyone you're caring for — prenatal, postpartum, completed — in one view, with tags, packages, and private notes.",
              },
              {
                icon: FileCheck2,
                title: "Benefits-ready documents",
                body:
                  "One click generates a Carrot or Maven-ready reimbursement package using your credentials and the client's service log.",
              },
              {
                icon: Clock,
                title: "Service logging",
                body:
                  "Log hours in seconds — prenatals, overnights, postpartum visits — and have them roll up automatically into invoices and superbills.",
              },
              {
                icon: ShieldCheck,
                title: "Credential vault",
                body:
                  "Certifications, liability, expiration dates — stored once, pulled into every document that needs them.",
              },
              {
                icon: Link2,
                title: "Booking pages",
                body:
                  "A public link for inquiries to request a consultation without email back-and-forth.",
              },
              {
                icon: Receipt,
                title: "Invoicing",
                body:
                  "Clean, doula-appropriate invoices with payment status, sent directly to clients or to an HR benefits inbox.",
              },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="rounded-xl border border-cream-200 bg-cream-50 p-6"
                >
                  <div className="h-9 w-9 rounded-lg bg-moss-800 text-cream-50 flex items-center justify-center">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </div>
                  <div className="mt-4 font-display text-lg text-moss-900">
                    {f.title}
                  </div>
                  <div className="text-[13.5px] text-ink-muted mt-1.5 leading-relaxed">
                    {f.body}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6 md:px-10 text-center">
          <div className="font-display text-2xl md:text-[28px] text-moss-900 leading-[1.3] tracking-[-0.01em]">
            &ldquo;I was doing my billing at midnight, three clients deep,
            rebuilding the same Carrot document from scratch each time.
            Holdspace gave me my evenings back. My reimbursements process
            faster and I actually trust the paperwork now.&rdquo;
          </div>
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="h-10 w-10 rounded-full bg-blush-200 flex items-center justify-center text-moss-800 font-medium">
              RJ
            </div>
            <div className="text-left text-[13px]">
              <div className="text-moss-900 font-medium">Rosa Jiménez, CD</div>
              <div className="text-ink-muted">Oakland, CA</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section
        id="pricing"
        className="bg-moss-900 text-cream-50 py-20 md:py-28"
      >
        <div className="max-w-5xl mx-auto px-6 md:px-10 text-center">
          <h2 className="font-display text-4xl md:text-6xl tracking-[-0.015em]">
            Spend more time with families.
            <br />
            Less with paperwork.
          </h2>
          <p className="mt-5 text-cream-100/80 max-w-xl mx-auto text-[15px]">
            Free while in private beta. No credit card. Bring your
            credentials, your clients, and start generating reimbursement
            packages today.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
            <Button
              variant="accent"
              size="lg"
              asChild
            >
              <Link href="/dashboard">Start free</Link>
            </Button>
            <Button
              variant="ghost"
              size="lg"
              asChild
              className="!text-cream-50 hover:!bg-moss-800"
            >
              <Link href="/dashboard">See a demo</Link>
            </Button>
          </div>
        </div>
      </section>

      <footer className="max-w-6xl mx-auto px-6 md:px-10 py-10 flex items-center justify-between text-[12px] text-ink-muted flex-wrap gap-3">
        <div>© Holdspace, Inc.</div>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-moss-800">
            Privacy
          </a>
          <a href="#" className="hover:text-moss-800">
            Terms
          </a>
          <a href="#" className="hover:text-moss-800">
            Contact
          </a>
        </div>
      </footer>
    </div>
  );
}
