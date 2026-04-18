"use client";

import * as React from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { doula } from "@/lib/mock";

export default function SettingsPage() {
  const [form, setForm] = React.useState(doula);

  function bind<K extends keyof typeof form>(key: K) {
    return {
      value: form[key] as string,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setForm((f) => ({ ...f, [key]: e.target.value })),
    };
  }

  return (
    <div className="space-y-8 max-w-3xl">
      <header>
        <h1 className="font-display text-4xl text-moss-900 tracking-[-0.01em]">
          Settings
        </h1>
        <p className="text-ink-muted mt-1">
          Your practice profile and booking details.
        </p>
      </header>

      <form
        className="space-y-8"
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("Settings saved");
        }}
      >
        <section className="rounded-xl border border-cream-200 bg-cream-100/60 p-6 space-y-5">
          <div>
            <h2 className="font-display text-xl text-moss-900">Profile</h2>
            <p className="text-[13px] text-ink-muted mt-1">
              How clients and benefits paperwork will see you.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Full name</Label>
              <Input {...bind("name")} />
            </div>
            <div className="space-y-1.5">
              <Label>Credential initials</Label>
              <Input {...bind("credentials")} />
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <Label>Practice name</Label>
              <Input {...bind("practice")} />
            </div>
            <div className="space-y-1.5">
              <Label>City</Label>
              <Input {...bind("city")} />
            </div>
            <div className="space-y-1.5">
              <Label>Booking slug</Label>
              <div className="flex items-center rounded-lg border border-cream-200 bg-cream-50 overflow-hidden">
                <span className="px-3 text-[13px] text-ink-muted border-r border-cream-200">
                  holdspace.co/book/
                </span>
                <input
                  className="flex-1 h-10 px-3 text-sm bg-transparent focus:outline-none"
                  value={form.bookingSlug}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, bookingSlug: e.target.value }))
                  }
                />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input type="email" {...bind("email")} />
            </div>
            <div className="space-y-1.5">
              <Label>Phone</Label>
              <Input {...bind("phone")} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Address</Label>
            <Input {...bind("address")} />
          </div>
          <div className="space-y-1.5">
            <Label>Bio (shown on booking page)</Label>
            <Textarea rows={4} {...bind("bio")} />
          </div>
        </section>

        <div className="flex justify-end">
          <Button variant="primary" type="submit">
            Save changes
          </Button>
        </div>
      </form>
    </div>
  );
}
