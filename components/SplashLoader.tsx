"use client";

import { useEffect, useMemo, useState } from "react";

export default function SplashLoader({
  duration = 2200,
}: {
  duration?: number;
}) {
  const [percent, setPercent] = useState(0);
  const [finished, setFinished] = useState(false);
  const [visible, setVisible] = useState(true);

  const intervalMs = 25;
  const step = useMemo(() => 100 / (duration / intervalMs), [duration]);

  useEffect(() => {
    let id: NodeJS.Timeout | null = null;
    id = setInterval(() => {
      setPercent((p) => {
        const next = Math.min(100, Math.round((p + step) * 10) / 10);
        if (next >= 100) {
          if (id) clearInterval(id);
          // mark finished to trigger fade animation, then hide
          setFinished(true);
          setTimeout(() => setVisible(false), 600);
        }
        return next;
      });
    }, intervalMs);

    return () => {
      if (id) clearInterval(id);
    };
  }, [step]);

  if (!visible) return null;

  const size = 112;
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - percent / 100);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm transition-opacity duration-500 ${
        finished ? "opacity-0" : "opacity-100"
      }`}
    >
      <div
        className="flex flex-col items-center gap-4 p-6 bg-white/80 rounded-2xl shadow-2xl"
        style={{ minWidth: 220 }}
      >
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="block"
        >
          <defs>
            <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="50%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
            <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow
                dx="0"
                dy="6"
                stdDeviation="10"
                floodColor="#000"
                floodOpacity="0.12"
              />
            </filter>
          </defs>

          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#F3F4F6"
            strokeWidth={stroke}
            fill="none"
          />

          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="url(#g1)"
            strokeWidth={stroke}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{
              transition: "stroke-dashoffset 120ms linear, opacity 400ms",
            }}
            filter="url(#shadow)"
          />
        </svg>

        <div className="text-center">
          <div className="text-2xl font-semibold text-gray-900 tracking-tight">
            {Math.round(percent)}%
          </div>
          <div className="text-sm text-gray-500">Preparing your experience</div>
          <div className="mt-2 text-xs text-gray-400">Premium Store</div>
        </div>
      </div>
    </div>
  );
}
