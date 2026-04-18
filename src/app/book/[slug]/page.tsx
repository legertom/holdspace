"use client";

import * as React from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, Clock, MapPin } from "lucide-react";
import { toast } from "sonner";
import { doula } from "@/lib/mock";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { format, addDays, startOfWeek } from "date-fns";

const apptTypes = [
  {
    id: "consult",
    title: "Free 20-min consultation",
    duration: "20 minutes",
    blurb:
      "A low-pressure intro call to talk through what you're looking for.",
    price: "Complimentary",
  },
  {
    id: "birth",
    title: "Birth package intake",
    duration: "60 minutes",
    blurb:
      "For families who've chosen birth support. We'll walk through timeline, preferences, and package details.",
    price: "Included with package",
  },
  {
    id: "postpartum",
    title: "Postpartum support intake",
    duration: "45 minutes",
    blurb:
      "For families preparing for or already in postpartum. Covers scheduling, coverage, and home visits.",
    price: "Included with package",
  },
];

function generateSlots() {
  const base = startOfWeek(new Date("2026-04-20"), { weekStartsOn: 1 });
  const days = Array.from({ length: 5 }, (_, i) => addDays(base, i));
  const slotTimes = ["10:00", "11:30", "2:00", "3:30"];
  return days.map((day) => ({
    date: day,
    slots: slotTimes.map((t, i) => ({
      time: t,
      label: `${t}${parseInt(t) < 12 ? " am" : " pm"}`,
      available: (i + day.getDate()) % 3 !== 0,
    })),
  }));
}

export default function BookingPage() {
  const params = useParams<{ slug: string }>();
  const [type, setType] = React.useState(apptTypes[0].id);
  const [slot, setSlot] = React.useState<string | null>(null);
  const days = React.useMemo(() => generateSlots(), []);

  if (params.slug !== doula.bookingSlug) return notFound();

  return (
    <div className="min-h-screen bg-cream-100">
      <div className="max-w-3xl mx-auto px-5 py-10 md:py-16">
        <div className="rounded-2xl border border-cream-200 bg-cream-50 overflow-hidden">
          <div className="p-8 md:p-10 border-b border-cream-200 flex items-center gap-5 flex-wrap">
            <Avatar initials={doula.initials} size="xl" />
            <div className="flex-1 min-w-[200px]">
              <h1 className="font-display text-3xl md:text-4xl text-moss-900 tracking-[-0.01em]">
                {doula.name}, {doula.credentials}
              </h1>
              <div className="text-ink-muted mt-1">
                {doula.practice} · {doula.city}
              </div>
            </div>
          </div>
          <div className="p-8 md:p-10 space-y-10">
            <p className="text-[15.5px] text-moss-900 leading-relaxed">
              {doula.bio}
            </p>

            <section className="space-y-3">
              <div className="text-[12px] uppercase tracking-[0.12em] text-ink-muted">
                Choose a session
              </div>
              <div className="space-y-3">
                {apptTypes.map((t) => {
                  const active = type === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setType(t.id)}
                      className={cn(
                        "w-full text-left rounded-xl border p-5 transition",
                        active
                          ? "border-moss-800 bg-cream-100"
                          : "border-cream-200 bg-cream-50 hover:bg-cream-100",
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="font-display text-lg text-moss-900">
                            {t.title}
                          </div>
                          <div className="text-[13px] text-ink-muted mt-1 flex items-center gap-2">
                            <Clock className="h-3.5 w-3.5" />
                            {t.duration}
                          </div>
                        </div>
                        <div className="text-[13px] text-moss-800">
                          {t.price}
                        </div>
                      </div>
                      <div className="text-[13.5px] text-moss-900 mt-2">
                        {t.blurb}
                      </div>
                      {active ? (
                        <div className="mt-3 inline-flex items-center gap-1 text-[12px] text-moss-800">
                          <Check className="h-3.5 w-3.5" /> Selected
                        </div>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="space-y-3">
              <div className="text-[12px] uppercase tracking-[0.12em] text-ink-muted">
                Pick a time
              </div>
              <div className="grid grid-cols-5 gap-2">
                {days.map((d) => (
                  <div key={d.date.toISOString()}>
                    <div className="text-center mb-2">
                      <div className="text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                        {format(d.date, "EEE")}
                      </div>
                      <div className="font-display text-lg text-moss-900">
                        {format(d.date, "d")}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      {d.slots.map((s) => {
                        const slotId = `${d.date.toISOString()}-${s.time}`;
                        const active = slot === slotId;
                        return (
                          <button
                            key={slotId}
                            disabled={!s.available}
                            onClick={() => setSlot(slotId)}
                            className={cn(
                              "w-full py-1.5 text-[12px] rounded-md tabular-nums transition",
                              !s.available &&
                                "text-cream-300 line-through cursor-not-allowed",
                              s.available &&
                                !active &&
                                "bg-cream-100 text-moss-800 hover:bg-cream-200",
                              active && "bg-moss-800 text-cream-50",
                            )}
                          >
                            {s.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-[12px] text-ink-muted flex items-center gap-1.5">
                <MapPin className="h-3 w-3" /> Eastern time · Virtual or in-person
              </div>
            </section>

            <section className="space-y-3">
              <div className="text-[12px] uppercase tracking-[0.12em] text-ink-muted">
                Your details
              </div>
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  toast.success(
                    "Thanks! Amara will follow up within 24 hours.",
                  );
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label>Name</Label>
                    <Input placeholder="Your name" required />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Email</Label>
                    <Input type="email" placeholder="you@email.com" required />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>Estimated due date</Label>
                  <Input type="date" />
                </div>
                <div className="space-y-1.5">
                  <Label>Tell Amara a bit about what you&apos;re looking for</Label>
                  <Textarea
                    rows={4}
                    placeholder="First baby? Planning a hospital or home birth? Any specifics on mind?"
                  />
                </div>
                <div className="pt-2">
                  <Button variant="accent" size="lg" type="submit">
                    Request appointment <ArrowRight className="h-4 w-4" />
                  </Button>
                  <div className="text-[12px] text-ink-muted mt-3">
                    By requesting, you&apos;ll receive a confirmation email. No
                    card needed.
                  </div>
                </div>
              </form>
            </section>
          </div>
        </div>

        <div className="mt-6 text-center text-[12px] text-ink-muted">
          Powered by{" "}
          <Link href="/" className="underline underline-offset-4">
            Holdspace
          </Link>
        </div>
      </div>
    </div>
  );
}
