"use client";

import { useState } from "react";
import { Calendar, Clock, MapPin } from "lucide-react";

type Lang = "hakha" | "zomi" | "mm";

export default function InvitationCard() {
  const [lang, setLang] = useState<Lang>("hakha");

  const tabs: { id: Lang; label: string }[] = [
    { id: "hakha", label: "Hakha (Lai)" },
    { id: "zomi", label: "Zomi (Tedim)" },
    { id: "mm", label: "မြန်မာ" },
  ];

  return (
    <section className="flex flex-col justify-center items-center py-12 px-4 bg-[#fdfbf7]">
      {/* Language Switcher Tabs */}
      <div className="flex items-center gap-1.5 mb-6 bg-[#f3efe6] p-1 rounded-full border border-[#d6cfc0]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setLang(tab.id)}
            className={`px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 cursor-pointer ${
              lang === tab.id
                ? "bg-[#2c2c2c] text-[#fcfaf6] shadow-sm"
                : "text-neutral-600 hover:text-neutral-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Vintage Frame Card Box */}
      <div className="relative max-w-lg w-full bg-[#fcfaf6] border-[6px] border-double border-[#2c2c2c] p-6 sm:p-10 text-center text-neutral-800 shadow-2xl rounded-sm">
        {/* ================= HAKHA CHIN (LAI) ================= */}
        {lang === "hakha" && (
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-wide text-neutral-900 mb-2 leading-snug">
              KUTSIH THLACAM SAWMNAK
            </h2>

            <div className="flex justify-center items-center my-3 text-neutral-500">
              <span className="h-[1px] w-12 bg-neutral-400"></span>
              <span className="mx-3 text-sm">❦</span>
              <span className="h-[1px] w-12 bg-neutral-400"></span>
            </div>

            {/* Groom & Parents */}
            <div className="text-sm sm:text-base leading-relaxed space-y-1 mb-4">
              <p className="text-xs sm:text-sm text-neutral-600">
                Hakha, Dawrthar sang um
              </p>
              <p className="font-semibold text-neutral-900">
                Pu Kam Ngaih Lian le Pastor Niang Ngoih Cing hna i
              </p>
              <p className="text-xs sm:text-sm text-neutral-600">
                kan fapa upabik
              </p>
              <h3 className="text-xl sm:text-2xl font-bold py-2 text-neutral-900 tracking-wide">
                Go Lian Mung
              </h3>
            </div>

            <p className="font-bold text-sm my-1 text-neutral-700">le</p>

            {/* Bride & Parents */}
            <div className="text-sm sm:text-base leading-relaxed space-y-1 mb-5">
              <h3 className="text-xl sm:text-2xl font-bold py-2 text-neutral-900 tracking-wide">
                Gaelle Sui Hnem Iang
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600">
                Surkhua Khuami, Hakha Pyidawta sang um
              </p>
              <p className="font-semibold text-neutral-900">
                (Saya Hram Len) le Pi Hniang Sii hna i
              </p>
              <p className="text-xs sm:text-sm text-neutral-600">
                kan fanu hniangbik
              </p>
            </div>

            {/* Invitation Text */}
            <p className="text-xs sm:text-sm text-neutral-700 my-4 leading-relaxed font-medium">
              Kutsih thlacamnak ah nan kan telpinak lai kaphnih chungkhar nih
              thlaihchannak he kan in sawm hna.
            </p>

            <div className="flex justify-center items-center my-4 text-neutral-500">
              <span className="h-[1px] w-16 bg-neutral-400"></span>
              <span className="mx-2 text-xs">◆</span>
              <span className="h-[1px] w-16 bg-neutral-400"></span>
            </div>

            {/* Ceremony Details */}
            <div className="space-y-2.5 text-neutral-800">
              <p className="text-xs sm:text-sm font-bold tracking-wider text-amber-800 uppercase">
                Kutsih Thlacamnak
              </p>
              <div className="flex items-center justify-center gap-2">
                <Calendar className="w-5 h-5 text-amber-700 shrink-0" />
                <span className="font-bold tracking-wide text-base sm:text-lg">
                  December 29, 2026 (Tuesday)
                </span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Clock className="w-5 h-5 text-amber-700 shrink-0" />
                <span className="font-semibold text-sm sm:text-base text-neutral-700">
                  12:00 Noon
                </span>
              </div>
              <div className="pt-1 text-center">
                <p className="font-bold text-sm sm:text-base text-neutral-900 leading-snug inline-flex items-center gap-1">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-amber-700 shrink-0" />
                  <span>Hakha Baptist Church</span>
                </p>
                <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">
                  Hakha, Chin State
                </p>
              </div>

              {/* Reception */}
              <div className="pt-4 mt-4 border-t border-neutral-300/70 space-y-1">
                <p className="text-xs sm:text-sm font-bold tracking-wider text-amber-800 uppercase">
                  Rawl Dumtinak
                </p>
                <p className="font-semibold text-sm sm:text-base text-neutral-800">
                  2:00 PM – 4:00 PM
                </p>
                <p className="font-bold text-sm sm:text-base text-neutral-900">
                  STRAIT HALL
                </p>
              </div>

              {/* Bible Verse */}
              <p className="pt-4 text-xs italic text-neutral-600 leading-relaxed">
                &ldquo;Therefore what God has joined together, let no one
                separate.&rdquo;
                <br />
                <span className="font-semibold not-italic">(Mark 10:9)</span>
              </p>
            </div>
          </div>
        )}

        {/* ================= ZOMI (TEDIM) ================= */}
        {lang === "zomi" && (
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-wide text-neutral-900 mb-2 leading-snug">
              MOPAWI SAPNA
            </h2>

            <div className="flex justify-center items-center my-3 text-neutral-500">
              <span className="h-[1px] w-12 bg-neutral-400"></span>
              <span className="mx-3 text-sm">❦</span>
              <span className="h-[1px] w-12 bg-neutral-400"></span>
            </div>

            {/* Groom & Parents */}
            <div className="text-sm sm:text-base leading-relaxed space-y-1 mb-4">
              <p className="font-semibold text-neutral-900">
                Pa Kam Ngaih Lian leh Pastor Niang Ngoih Cing te&apos;
              </p>
              <p className="text-xs sm:text-sm text-neutral-600">Tapa upen</p>
              <h3 className="text-xl sm:text-2xl font-bold py-2 text-neutral-900 tracking-wide">
                Go Lian Mung
              </h3>
            </div>

            <p className="font-bold text-sm my-1 text-neutral-700">&amp;</p>

            {/* Bride & Parents */}
            <div className="text-sm sm:text-base leading-relaxed space-y-1 mb-5">
              <p className="font-semibold text-neutral-900">
                (Pa Hram Len) leh Nu Hniang Sii te&apos;
              </p>
              <p className="text-xs sm:text-sm text-neutral-600">Tanu neupen</p>
              <h3 className="text-xl sm:text-2xl font-bold py-2 text-neutral-900 tracking-wide">
                Gaelle Sui Hnem Iang
              </h3>
            </div>

            {/* Invitation Text */}
            <p className="text-xs sm:text-sm text-neutral-700 my-4 leading-relaxed font-medium">
              Te&apos; MOPAWI ah nong uap nadingun itna lianpi tawh kong sam uh
              hi.
            </p>

            <div className="flex justify-center items-center my-4 text-neutral-500">
              <span className="h-[1px] w-16 bg-neutral-400"></span>
              <span className="mx-2 text-xs">◆</span>
              <span className="h-[1px] w-16 bg-neutral-400"></span>
            </div>

            {/* Ceremony Details */}
            <div className="space-y-2.5 text-neutral-800">
              <p className="text-xs sm:text-sm font-bold tracking-wider text-amber-800 uppercase">
                Siangtho Kiteenna
              </p>
              <div className="flex items-center justify-center gap-2">
                <Calendar className="w-5 h-5 text-amber-700 shrink-0" />
                <span className="font-bold tracking-wide text-base sm:text-lg">
                  December 29, 2026 (Tuesday)
                </span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Clock className="w-5 h-5 text-amber-700 shrink-0" />
                <span className="font-semibold text-sm sm:text-base text-neutral-700">
                  12:00 Noon
                </span>
              </div>
              <div className="pt-1 text-center">
                <p className="font-bold text-sm sm:text-base text-neutral-900 leading-snug inline-flex items-center gap-1">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-amber-700 shrink-0" />
                  <span>Hakha Baptist Church (Suang Biakinn)</span>
                </p>
                <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">
                  Hakha, Chin State
                </p>
              </div>

              {/* Reception */}
              <div className="pt-4 mt-4 border-t border-neutral-300/70 space-y-1">
                <p className="text-xs sm:text-sm font-bold tracking-wider text-amber-800 uppercase">
                  Lawmvakna
                </p>
                <p className="font-semibold text-sm sm:text-base text-neutral-800">
                  2:00 PM – 4:00 PM
                </p>
                <p className="font-bold text-sm sm:text-base text-neutral-900">
                  STRAIT HALL
                </p>
              </div>

              {/* Bible Verse */}
              <p className="pt-4 text-xs italic text-neutral-600 leading-relaxed">
                &ldquo;Therefore what God has joined together, let no one
                separate.&rdquo;
                <br />
                <span className="font-semibold not-italic">(Mark 10:9)</span>
              </p>
            </div>
          </div>
        )}

        {/* ================= BURMESE ================= */}
        {lang === "mm" && (
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-wide text-neutral-900 mb-2 leading-snug">
              မင်္ဂလာဧည့်ခံပွဲ ဖိတ်ကြားလွှာ
            </h2>

            <div className="flex justify-center items-center my-3 text-neutral-500">
              <span className="h-[1px] w-12 bg-neutral-400"></span>
              <span className="mx-3 text-sm">❦</span>
              <span className="h-[1px] w-12 bg-neutral-400"></span>
            </div>

            {/* Groom & Parents */}
            <div className="text-sm sm:text-base leading-relaxed space-y-1 mb-4">
              <p className="text-xs sm:text-sm text-neutral-600">
                ချင်းပြည်နယ်၊ ဟားခါးမြို့၊ ဈေးသစ်ရပ်ကွက်နေ
              </p>
              <p className="font-semibold text-neutral-900">
                ဦးကမ်ငိုက်လျန် နှင့် ဒေါ်ညောင်းငွေ့ကျိန် တို့၏သားကြီး
              </p>
              <h3 className="text-xl sm:text-2xl font-bold py-2 text-neutral-900 tracking-wide">
                မောင်ဂိုလျန်းမုန်
              </h3>
            </div>

            <p className="font-bold text-sm my-1 text-neutral-700">နှင့်</p>

            {/* Bride & Parents */}
            <div className="text-sm sm:text-base leading-relaxed space-y-1 mb-5">
              <p className="text-xs sm:text-sm text-neutral-600">
                ချင်းပြည်နယ်၊ ဟားခါးမြို့၊ ပြည်တော်သာရပ်ကွက်နေ
              </p>
              <p className="font-semibold text-neutral-900">
                (ဦးဟရမ်လဲန်း) နှင့် ဒေါ်နီယာန်ဆီး တို့၏သမီးထွေး
              </p>
              <h3 className="text-xl sm:text-2xl font-bold py-2 text-neutral-900 tracking-wide">
                မဂဲလ်းရွှေနှမ်းအီယာန်
              </h3>
            </div>

            {/* Invitation Text */}
            <p className="text-xs sm:text-sm text-neutral-700 my-4 leading-relaxed font-medium">
              တို့၏ “လက်ထပ်မင်္ဂလာဧည့်ခံပွဲ” သို့ ကြွရောက်ချီးမြှင့်ပေးပါရန်
              နှစ်ဖက်သောမိဘများနှင့် ကျွန်တော်၊ ကျွန်မတို့မှ
              ချစ်ခင်လေးစားစွာဖြင့် ဖိတ်ကြားအပ်ပါသည်။
            </p>

            <div className="flex justify-center items-center my-4 text-neutral-500">
              <span className="h-[1px] w-16 bg-neutral-400"></span>
              <span className="mx-2 text-xs">◆</span>
              <span className="h-[1px] w-16 bg-neutral-400"></span>
            </div>

            {/* Ceremony Details */}
            <div className="space-y-2.5 text-neutral-800">
              <p className="text-xs sm:text-sm font-bold text-amber-800">
                လက်ထပ်မင်္ဂလာအစီအစဉ်
              </p>
              <div className="flex items-center justify-center gap-2">
                <Calendar className="w-5 h-5 text-amber-700 shrink-0" />
                <span className="font-bold tracking-wide text-sm sm:text-base">
                  ဒီဇင်ဘာလ (၂၉) ရက်၊ ၂၀၂၆ (အင်္ဂါနေ့)
                </span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Clock className="w-5 h-5 text-amber-700 shrink-0" />
                <span className="font-semibold text-sm sm:text-base text-neutral-700">
                  နေ့လည် (၁၂:၀၀) နာရီ
                </span>
              </div>
              <div className="pt-1 text-center">
                <p className="font-bold text-sm sm:text-base text-neutral-900 leading-snug">
                  <span className="inline-flex items-center gap-1 align-middle">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-amber-700 shrink-0 inline" />
                    <span>မင်္ဂလာနေရာ -</span>
                  </span>{" "}
                  <span className="inline-block">
                    ဟားခါးနှစ်ခြင်းခရစ်ယာန်အသင်းတော်
                  </span>
                </p>
                <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">
                  ဈေးဟောင်းရပ်ကွက်၊ ဟားခါးမြို့။
                </p>
              </div>

              {/* Reception */}
              <div className="pt-4 mt-4 border-t border-neutral-300/70 space-y-1">
                <p className="text-xs sm:text-sm font-bold text-amber-800">
                  ဧည့်ခံကျွေးမွေးခြင်း အစီအစဉ်
                </p>
                <p className="font-semibold text-sm sm:text-base text-neutral-800">
                  နေ့လည် (၂:၀၀) နာရီမှ (၄:၀၀) နာရီအထိ
                </p>
                <p className="font-bold text-sm sm:text-base text-neutral-900">
                  Strait Hall
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
