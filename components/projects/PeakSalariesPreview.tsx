'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Clock,
  LayoutDashboard,
  Lock,
  ScrollText,
  ShieldCheck,
  Timer,
  Users,
  Wallet,
} from 'lucide-react';
import { cn } from '@/lib/utils';

/** Fixed design canvas (16:10); scaled uniformly to fit whatever frame it sits in. */
const W = 800;
const H = 500;

const NAV = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Hours', icon: Timer },
  { label: 'Payroll runs', icon: Wallet, active: true },
  { label: 'People', icon: Users },
  { label: 'Audit trail', icon: ScrollText },
];

const ROWS = [
  { id: 'PP-0007', name: 'Team member A', hours: '168.0', net: '24,600', ok: true },
  { id: 'PP-0012', name: 'Team member B', hours: '152.5', net: '21,350', ok: true },
  { id: 'PP-0019', name: 'Team member C', hours: '171.0', net: '25,980', ok: true },
  { id: 'PP-0023', name: 'Team member D', hours: '144.0', net: '19,440', ok: false },
];

const GATES = [
  { label: 'Hours submitted', done: true },
  { label: 'Manager approval', done: true },
  { label: 'Finance review', done: true },
  { label: 'Payslips issued', done: false },
];

const AUDIT = [
  { t: '09:42', text: 'Finance approved run' },
  { t: '09:15', text: 'Hours locked for PP-0019' },
  { t: '08:58', text: 'Sign-in via email code' },
];

export function PeakSalariesPreview({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / W);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Illustrative Peak Salaries payroll interface: a payroll run with permanent IDs, approval gates, an audit trail and passwordless sign-in"
      className={cn('absolute inset-0 overflow-hidden bg-[#070a08]', className)}
    >
      <div
        aria-hidden
        className={cn(
          'absolute left-0 top-0 origin-top-left transition-opacity duration-300',
          scale === null ? 'opacity-0' : 'opacity-100'
        )}
        style={{ width: W, height: H, transform: `scale(${scale ?? 1})` }}
      >
        <div className="relative w-full h-full flex flex-col text-zinc-300 font-sans bg-[radial-gradient(ellipse_60%_50%_at_80%_0%,rgba(163,230,53,0.08),transparent_70%)]">
          {/* Top bar */}
          <div className="h-12 shrink-0 flex items-center justify-between px-5 border-b border-white/[0.06]">
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center w-7 h-7 rounded-md bg-lime-400 text-black text-[13px] font-bold">
                P
              </span>
              <span className="text-[13px] font-semibold text-white">Peak Point</span>
              <span className="text-zinc-600 text-[13px]">/</span>
              <span className="text-[13px] text-zinc-400">Payroll</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                <Lock className="w-3 h-3" />
                Passwordless Auth
              </span>
              <span className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-lime-300" />
            </div>
          </div>

          <div className="flex-1 flex min-h-0">
            {/* Sidebar */}
            <div className="w-[150px] shrink-0 border-r border-white/[0.06] p-3 space-y-1">
              {NAV.map(({ label, icon: Icon, active }) => (
                <div
                  key={label}
                  className={cn(
                    'flex items-center gap-2 rounded-md px-2.5 py-2 text-[12px]',
                    active
                      ? 'bg-lime-400/10 text-lime-300 font-medium'
                      : 'text-zinc-500'
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </div>
              ))}
            </div>

            {/* Main */}
            <div className="flex-1 min-w-0 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                    Payroll Run
                  </p>
                  <p className="text-[18px] font-semibold text-white mt-0.5">December 2026</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-400/10 border border-amber-400/20 px-2 py-1 text-[11px] font-medium text-amber-300">
                  <Clock className="w-3 h-3" />
                  Final gate pending
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { k: 'Gross pay', v: 'EGP 1.28M' },
                  { k: 'People', v: '48' },
                  { k: 'Hours logged', v: '7,412' },
                ].map((s) => (
                  <div
                    key={s.k}
                    className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5"
                  >
                    <p className="text-[10px] uppercase tracking-wider text-zinc-500">{s.k}</p>
                    <p className="text-[16px] font-semibold text-white mt-1">{s.v}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-lg border border-white/[0.06] overflow-hidden">
                <div className="grid grid-cols-[80px_1fr_60px_76px_28px] gap-2 px-3 py-2 text-[10px] uppercase tracking-wider text-zinc-500 bg-white/[0.02] border-b border-white/[0.06]">
                  <span>Perm. ID</span>
                  <span>Name</span>
                  <span className="text-right">Hours</span>
                  <span className="text-right">Net (EGP)</span>
                  <span />
                </div>
                {ROWS.map((r) => (
                  <div
                    key={r.id}
                    className="grid grid-cols-[80px_1fr_60px_76px_28px] gap-2 items-center px-3 py-2 text-[12px] border-b border-white/[0.04] last:border-0"
                  >
                    <span className="font-mono text-[11px] text-lime-300/90">{r.id}</span>
                    <span className="text-zinc-300 truncate">{r.name}</span>
                    <span className="text-right tabular-nums text-zinc-400">{r.hours}</span>
                    <span className="text-right tabular-nums text-white">{r.net}</span>
                    <span className="flex justify-end">
                      {r.ok ? (
                        <span className="grid place-items-center w-4 h-4 rounded-full bg-emerald-400/15 text-emerald-300">
                          <Check className="w-2.5 h-2.5" strokeWidth={3} />
                        </span>
                      ) : (
                        <span className="w-4 h-4 rounded-full border border-dashed border-zinc-600" />
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right rail */}
            <div className="w-[190px] shrink-0 border-l border-white/[0.06] p-4 space-y-5">
              <div>
                <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-zinc-500 mb-3">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Approval Gates
                </p>
                <ol className="space-y-2.5">
                  {GATES.map((g) => (
                    <li key={g.label} className="flex items-center gap-2 text-[12px]">
                      {g.done ? (
                        <span className="grid place-items-center w-4 h-4 rounded-full bg-emerald-400 text-black">
                          <Check className="w-2.5 h-2.5" strokeWidth={3.5} />
                        </span>
                      ) : (
                        <span className="w-4 h-4 rounded-full border border-lime-400/60 bg-lime-400/10" />
                      )}
                      <span className={g.done ? 'text-zinc-300' : 'text-lime-300'}>
                        {g.label}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-zinc-500 mb-3">
                  <ScrollText className="w-3.5 h-3.5 text-emerald-400" />
                  Audit Trail
                </p>
                <ul className="space-y-2.5 border-l border-white/[0.08] pl-3">
                  {AUDIT.map((a) => (
                    <li key={a.t} className="text-[11px] leading-snug">
                      <span className="font-mono text-zinc-500">{a.t}</span>
                      <p className="text-zinc-300">{a.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PeakSalariesPreview;
