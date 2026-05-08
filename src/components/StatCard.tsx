"use client";

import { useEffect, useState } from "react";

type Props = {
  title: string;
  value: number;
  subtitle?: string;
};

export default function StatCard({ title, value, subtitle }: Props) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (value === 0) return;

    const duration = 800;
    const start = performance.now();

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // cubic ease-out
      setCount(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }, [value]);

  return (
    <div className="rounded-lg border border-gray-900 bg-white p-5">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900">{count}</p>
      {subtitle && (
        <p className="mt-1 text-xs font-medium text-gray-500">{subtitle}</p>
      )}
    </div>
  );
}
