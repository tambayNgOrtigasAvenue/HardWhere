import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full studio-sweep flex items-center justify-center p-6">
      <div className="hud-glass rounded-2xl p-6 max-w-md w-full flex flex-col gap-3">
        <span className="font-mono text-[11px] font-semibold text-accent-cyan uppercase">
          404 · Route Not Found
        </span>
        <h1 className="text-base font-semibold text-hud-text">
          Workstation route does not exist
        </h1>
        <Link
          href="/"
          className="mt-2 self-start rounded-full bg-accent-cyan text-accent-cyan-contrast px-4 py-1.5 text-xs font-medium"
        >
          Return to HardWhere Workstation
        </Link>
      </div>
    </div>
  );
}
