import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto mt-16 max-w-md text-center">
      <div className="jp-serif text-[length:var(--text-display)] leading-none text-muted-foreground">
        迷
      </div>
      <h1 className="mt-4 text-[length:var(--text-xl)] font-semibold">Lost the path</h1>
      <p className="mt-1 text-[length:var(--text-sm)] text-muted-foreground">
        That page doesn’t exist. Let’s get you back to studying.
      </p>
      <Link
        href="/dashboard"
        className="mt-6 inline-flex rounded-full border border-border bg-accent shadow-sm px-5 py-2.5 text-[length:var(--text-sm)] font-semibold text-[color:var(--color-accent-foreground)] hover:shadow-md"
      >
        Back to Home
      </Link>
    </div>
  );
}
