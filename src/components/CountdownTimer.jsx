import { useState, useEffect } from "react";

const TARGET = new Date("2026-11-01T00:00:00");

function calc() {
  const diff = TARGET - Date.now();
  if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 };
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff % 86400000) / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
  };
}

export default function CountdownTimer() {
  const [t, setT] = useState(calc);

  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { v: t.d, l: "أيام", pad: false },
    { v: t.h, l: "ساعات", pad: true },
    { v: t.m, l: "دقائق", pad: true },
    { v: t.s, l: "ثوان", pad: true },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
      {units.map(({ v, l, pad }) => (
        <div
          key={l}
          className="flex flex-col items-center bg-white/[0.05] border border-white/10 rounded-xl px-2 py-3 sm:py-4"
        >
          <span
            dir="ltr"
            className="text-2xl sm:text-[28px] font-extrabold text-white tabular-nums leading-none"
          >
            {pad ? String(v).padStart(2, "0") : v}
          </span>
          <span className="text-[10.5px] sm:text-[11.5px] text-white/45 mt-2 font-medium">
            {l}
          </span>
        </div>
      ))}
    </div>
  );
}
