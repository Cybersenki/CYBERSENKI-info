export default function Loading() {
  return (
    <div className="relative z-10 flex min-h-screen items-center justify-center px-5">
      <div className="glass w-full max-w-sm overflow-hidden p-6 text-center">
        <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-2xl border border-neon/25">
          <img src="/art/mascot.jpg" alt="" className="h-full w-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080B0A] via-transparent to-transparent" />
        </div>
        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.28em] text-neon">
          booting cybersenki os
        </p>
        <p className="mt-2 text-sm text-muted">Loading module…</p>
        <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-white/10">
          <div className="skeleton h-full w-2/3 rounded-full" />
        </div>
      </div>
    </div>
  );
}
