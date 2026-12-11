import Link from "next/link";
import { ArrowRight, Check, CircleDollarSign, Code2, Layers3, Radio, ShieldCheck, Zap } from "lucide-react";

const steps = [
  ["01", "Choose a source", "Connect on Somnia, Base Sepolia, or Monad Testnet and sign an intent."],
  ["02", "Route through ArcGateway", "The gateway records the intent without a bridge or a network switch."],
  ["03", "Execute on Arc", "The relayer calls ArcExecutor on Arc Testnet and records the result."],
];

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl pb-12 pt-8 md:pt-16">
      <section className="grid items-end gap-10 border-b border-[var(--line)] pb-16 lg:grid-cols-[1.3fr_.7fr]">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 px-3 py-1.5 text-xs font-bold tracking-[.14em] text-[var(--primary)]"><Radio className="size-3.5" /> CROSS-CHAIN EXECUTION</p>
          <h1 className="max-w-4xl text-[clamp(2.75rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-tight text-foreground">
            Your USDC on Arc.<br /><span className="text-primary">Your intent anywhere.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Fund an Arc-native USDC vault and manage its 1:1 backed shares from a supported source network. Execution settles against real liquidity on Arc.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/vault" className="neo-button inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-on-primary hover:bg-[var(--primary-strong)]">
              Open USDC vault <ArrowRight className="size-4" />
            </Link>
            <Link href="/basic-testing" className="neo-button inline-flex items-center border-control-line bg-card-bg px-6 py-3.5 text-primary hover:border-primary hover:bg-primary/5">
              Basic Testing
            </Link>
          </div>
        </div>
        <div className="settlement-card p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-night-accent/30 bg-night-accent/10 text-night-accent">
              <CircleDollarSign className="size-5" aria-hidden="true" />
            </span>
            <p className="text-xs font-bold tracking-[.16em] text-night-accent">DESTINATION LIQUIDITY</p>
          </div>
          <p className="mt-5 font-heading text-3xl font-bold tracking-tight">Arc Testnet USDC</p>
          <ul className="mt-5 space-y-3 border-t border-night-muted/25 pt-5 text-sm text-night-muted">
            {["1:1 backed principal", "Sponsor-funded yield only", "Live source-to-Arc execution"].map((feature) => (
              <li key={feature} className="flex items-center gap-2.5">
                <Check className="size-4 shrink-0 text-night-accent" aria-hidden="true" /> {feature}
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-lg bg-black/20 px-3 py-2.5 text-xs text-night-muted">Testnet demo. Intents are instructions—not a USDC bridge.</p>
        </div>
      </section>

      <section className="py-16"><div className="mb-8 flex items-end justify-between gap-4"><div><p className="text-xs font-bold tracking-[.14em] text-[var(--primary)]">THE FLOW</p><h2 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">One intent, clear execution.</h2></div><Link href="/architecture" className="hidden text-sm font-bold text-[var(--primary)] hover:underline sm:block">View architecture →</Link></div><div className="grid gap-4 md:grid-cols-3">{steps.map(([number, title, copy]) => <article key={number} className="remit-card p-6"><span className="text-sm font-bold text-[var(--primary)]">{number}</span><h3 className="mt-8 text-xl font-bold text-foreground">{title}</h3><p className="mt-3 leading-relaxed text-[var(--muted)]">{copy}</p></article>)}</div></section>

      <section className="grid gap-4 md:grid-cols-3"><article className="remit-card p-6"><Zap className="size-5 text-[var(--primary)]" /><h3 className="mt-5 font-bold text-foreground">Fund on Arc</h3><p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">Only Arc-held USDC can enter the vault. Unused funding is reclaimable.</p></article><article className="remit-card p-6"><Layers3 className="size-5 text-[var(--primary)]" /><h3 className="mt-5 font-bold text-foreground">Manage from three testnets</h3><p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">Deposit, withdraw, and harvest instructions start on deployed source gateways.</p></article><article className="remit-card p-6"><Code2 className="size-5 text-[var(--primary)]" /><h3 className="mt-5 font-bold text-foreground">Verify every step</h3><p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">The UI displays source and Arc transaction links plus real vault backing.</p></article></section>
      <section className="mt-16 flex flex-col gap-5 rounded-2xl border border-tertiary/20 bg-accent/35 p-7 md:flex-row md:items-center md:justify-between"><div><div className="flex items-center gap-2 font-bold text-foreground"><ShieldCheck className="size-5 text-tertiary" /> On-chain backing</div><p className="mt-2 text-sm text-muted">The vault exposes its on-chain backing. Yield is optional and sponsor-funded; no APY is advertised.</p></div><Link href="/vault" className="neo-button w-fit shrink-0 border-control-line bg-card-bg px-5 py-2.5 text-sm text-primary hover:border-primary hover:bg-primary/5">Explore the vault</Link></section>
    </div>
  );
}
