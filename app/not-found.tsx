import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-[var(--bg-primary)] px-6 text-center">
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_50%_20%,rgb(139_92_246/0.15),transparent_60%)]" />
      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="avatar-ring h-16 w-16">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-[var(--bg-surface)] font-mono text-lg font-bold text-white">
            RZ
          </div>
        </div>
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-violet-400/60">
          404 / Not Found
        </p>
        <h1 className="text-4xl font-black text-white md:text-5xl">
          This page <span className="text-gradient">didn&apos;t ship</span>
        </h1>
        <p className="max-w-md text-sm text-white/50">
          The page you&apos;re looking for doesn&apos;t exist or moved.
          Let&apos;s get you back on track.
        </p>
        <Link
          href="/"
          className="mt-2 rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
