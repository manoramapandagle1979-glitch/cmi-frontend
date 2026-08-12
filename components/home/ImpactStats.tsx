"use client";

import { useEffect, useRef, useState } from "react";
import { BarChart3, Building2, Layers, RefreshCw, Users } from "lucide-react";

type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string; "aria-hidden"?: boolean }>;
};

/**
 * TODO(client): confirm these figures before launch. Every number here is one
 * CMI already publishes on the current site; the brief's reference layout
 * (marketsandmarkets) leads with a headline "revenue impact delivered" figure
 * that CMI has not supplied, so none is invented here.
 */
const stats: Stat[] = [
  { value: 80, suffix: "+", label: "Paid and public data sources", icon: Layers },
  { value: 14, suffix: "", label: "Industries under continuous coverage", icon: Building2 },
  { value: 62, suffix: "%", label: "First-time clients who buy again", icon: RefreshCw },
  { value: 45, suffix: "%", label: "Clients requesting post-purchase customisation", icon: Users },
  { value: 50, suffix: "%", label: "Clients on annual research access", icon: BarChart3 },
];

const DURATION = 1400;

function useCountUp(target: number, start: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    let frame = 0;
    const began = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - began) / DURATION, 1);
      // easeOutCubic — fast start, settles on the final figure
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, start]);

  return value;
}

function StatCell({ stat, start }: { stat: Stat; start: boolean }) {
  const value = useCountUp(stat.value, start);
  const Icon = stat.icon;

  return (
    <div className="flex flex-col gap-3 px-6 py-6 sm:px-8">
      <Icon size={30} className="text-cyan" aria-hidden={true} />
      <span className="font-display text-4xl font-extrabold tracking-tight text-navy sm:text-[42px]">
        {stat.prefix}
        {value.toLocaleString()}
        {stat.suffix}
      </span>
      <span className="max-w-[22ch] text-sm leading-snug text-muted">{stat.label}</span>
    </div>
  );
}

export function ImpactStats() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="shell">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan">By the numbers</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            <span className="grad-text">The impact CMI has delivered</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Research is only worth commissioning if it changes a decision. These are the measures we hold
            ourselves to across the syndicated catalogue and custom mandates.
          </p>
        </div>

        <div ref={ref} className="mt-10 grid divide-y divide-line rounded-panel border border-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5">
          {stats.map((stat, index) => (
            <div key={stat.label} className={index === 0 ? "" : "lg:border-l lg:border-line"}>
              <StatCell stat={stat} start={visible} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
