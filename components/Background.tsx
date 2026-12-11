export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-60" />
      <div className="absolute -left-40 top-[-10rem] h-[34rem] w-[34rem] rounded-full bg-neon/10 blur-[130px] animate-drift" />
      <div
        className="absolute -right-32 top-24 h-[28rem] w-[28rem] rounded-full bg-cyber/10 blur-[120px] animate-drift"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute bottom-[-8rem] left-1/3 h-[30rem] w-[30rem] rounded-full bg-violet/10 blur-[130px] animate-drift"
        style={{ animationDelay: "-11s" }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon/40 to-transparent" />
      <div className="absolute left-1/2 top-0 h-full w-px bg-gradient-to-b from-neon/10 via-transparent to-transparent" />
      <div
        className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-neon/[0.05] to-transparent animate-scan"
        style={{ animationDuration: "14s" }}
      />
    </div>
  );
}
