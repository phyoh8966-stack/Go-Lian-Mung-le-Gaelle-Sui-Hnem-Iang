"use client";

import { useState } from "react";
import { Gift, Copy, Check } from "lucide-react";

export default function WeddingGift() {
  const [copied, setCopied] = useState(false);

  const handleCopy = (accountNumber: string) => {
    navigator.clipboard.writeText(accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-12 px-4 max-w-md mx-auto text-center">
      {/* ခေါင်းစဉ် */}
      <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-amber-100/80 text-amber-800 mb-3">
        <Gift className="w-5 h-5" />
      </div>
      <h2 className="font-serif text-2xl text-stone-800 tracking-wide">
        Wedding Gift
      </h2>
      <p className="text-xs text-stone-500 mt-1.5 leading-relaxed">
        မင်္ဂလာလက်ဖွဲ့ ပေးပို့လိုပါက အောက်ပါ KBZPay QR မှတစ်ဆင့် ပေးပို့နိုင်ပါသည်
      </p>

      {/* KBZPay QR Card Box */}
      <div className="mt-6 bg-white/80 backdrop-blur-sm border border-amber-200/70 rounded-2xl p-6 shadow-sm">
        <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-4">
          KBZPay
        </span>

        <div className="w-48 h-48 mx-auto bg-stone-50 border border-stone-200 rounded-xl p-2 flex items-center justify-center overflow-hidden">
          <img
            src="/kpay-qr.jpg"
            alt="KBZPay QR"
            className="w-full h-full object-contain rounded-lg"
          />
        </div>



        
      </div>
    </section>
  );
}