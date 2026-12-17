"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isFinished: boolean;
};

const TARGET_DATE = "2026-12-29T12:00:00+06:30";

function getTimeLeft(target: string): CountdownParts {
  const rawDiff = new Date(target).getTime() - Date.now();
  const difference = Math.max(0, rawDiff);
  return {
    days: Math.floor(difference / 86_400_000),
    hours: Math.floor((difference / 3_600_000) % 24),
    minutes: Math.floor((difference / 60_000) % 60),
    seconds: Math.floor((difference / 1_000) % 60),
    isFinished: rawDiff <= 0,
  };
}

export default function CountdownTimer({ date }: { date?: string }) {
  const [timeLeft, setTimeLeft] = useState<CountdownParts | null>(null);
  const activeDate = date ?? TARGET_DATE;

  useEffect(() => {
    const update = () => setTimeLeft(getTimeLeft(activeDate));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, [activeDate]);

  if (timeLeft?.isFinished) {
    return (
      <div className="rounded-full border border-[#D4AF37]/50 bg-black/30 px-6 py-2.5 text-center backdrop-blur-sm">
        <p className="text-xs font-medium tracking-wider text-[#E8D8B6] sm:text-sm">
          မင်္ဂလာပွဲ အောင်မြင်စွာ ပြီးမြောက်ပါပြီ — ကျေးဇူးတင်ပါသည်
        </p>
      </div>
    );
  }

  const units: { label: string; value: number }[] = [
    { label: "Days", value: timeLeft?.days ?? 0 },
    { label: "Hours", value: timeLeft?.hours ?? 0 },
    { label: "Minutes", value: timeLeft?.minutes ?? 0 },
    { label: "Seconds", value: timeLeft?.seconds ?? 0 },
  ];

  return (
    <div aria-label="Countdown to the wedding" className="flex items-center justify-center gap-3 sm:gap-7">
      {units.map(({ label, value }) => (
        <div className="min-w-[3.6rem] text-center sm:min-w-[4.5rem]" key={label}>
          <motion.div
            key={value}
            initial={{ y: 7, opacity: 0.5 }}
            animate={{ y: 0, opacity: 1 }}
            className="font-display text-3xl tabular-nums text-white sm:text-4xl"
          >
            {String(value).padStart(2, "0")}
          </motion.div>
          <div className="mt-1 text-[8px] uppercase tracking-[0.2em] text-white/65 sm:text-[9px]">{label}</div>
        </div>
      ))}
    </div>
  );
}
