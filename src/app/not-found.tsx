import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-cream-50 flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        <div className="font-display text-[80px] text-moss-900 leading-none">
          404
        </div>
        <p className="mt-4 text-ink-muted">
          We couldn&apos;t find that page. Let&apos;s get you back somewhere
          useful.
        </p>
        <Link
          href="/dashboard"
          className="inline-flex mt-6 items-center gap-2 rounded-lg bg-moss-800 text-cream-50 px-5 h-11 text-sm"
        >
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}
