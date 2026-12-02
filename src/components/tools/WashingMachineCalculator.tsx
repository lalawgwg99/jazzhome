"use client";

import { useState } from "react";
import { LineCta } from "@/components/LineCta";
import { lineUrl } from "@/lib/monetization";
import { SITE_VERIFICATION } from "@/lib/site-data";

type BeddingType = "light" | "double" | "heavy";
type BalconySun = "sunny" | "humid";
type FabricCare = "standard" | "delicate";

export function WashingMachineCalculator() {
  const [familyMembers, setFamilyMembers] = useState(3);
  const [beddingType, setBeddingType] = useState<BeddingType>("double");
  const [balconySun, setBalconySun] = useState<BalconySun>("sunny");
  const [fabricCare, setFabricCare] = useState<FabricCare>("standard");
  const [copied, setCopied] = useState(false);

  // Capacity bands (industry guides)
  let baseKg = familyMembers <= 2 ? 8 : familyMembers <= 4 ? 11 : 14;
  if (beddingType === "double") baseKg = Math.max(baseKg, 12);
  if (beddingType === "heavy") baseKg = Math.max(baseKg, 17);

  const recommendedKg = Math.min(17, Math.max(7, Math.round(baseKg)));

  const isDrumRecommended =
    balconySun === "humid" || fabricCare === "delicate" || familyMembers <= 4;

  const decisionTitle = isDrumRecommended
    ? "滾筒洗衣機（或洗脫烘一體／熱泵乾衣組合）"
    : "直立式變頻洗衣機（大容量高 CP）";

  const decisionDesc = isDrumRecommended
    ? "摔打式洗滌省水 50% 且極致保護衣物不打結，搭配溫水加熱洗滌去皮脂油垢；若陽台潮濕無日照，洗脫烘能徹底解決曬衣困擾。"
    : "洗程快速（約 35~45 分鐘），可隨時掀蓋加衣，大水流沖刷適合日常運動服與泥沙清潔，性價比極高。";

  const buildReportText = () =>
    `【JazzHome 洗衣機容量與選型試算】\n同住人數：${familyMembers} 人\n床包清洗需求：${
      beddingType === "light"
        ? "單人被單/薄涼被"
        : beddingType === "double"
        ? "一般雙人床包組"
        : "雙人加大厚被/冬被"
    }\n建議洗衣容量：${recommendedKg} kg 以上\n推薦機型：${decisionTitle}\n${decisionDesc}\n安裝提醒：確認陽台水龍頭距離、110V/220V 電壓與排水孔暢通。`;

  const handleCopy = () => {
    navigator.clipboard.writeText(buildReportText()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const handleCopyAndLine = () => {
    navigator.clipboard?.writeText(buildReportText()).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
    window.open(lineUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-8 pb-20 md:pb-0">
      {/* Stitch 7:5 Split Layout */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Control Card */}
        <div className="lg:col-span-7 skm-card border border-black/[0.08] bg-white p-6 sm:p-8 shadow-2xs space-y-7">
          {/* Step 01: Family Members */}
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <span className="font-mono text-xs font-semibold text-[#8C6438]">
                  步驟 01
                </span>
                <h2 className="mt-0.5 text-lg font-bold text-[#111111]">
                  同住家庭人數
                </h2>
              </div>
              <span className="rounded bg-[#F7F3EE] px-3 py-1 font-mono text-sm font-bold text-[#8C6438] border border-[#A67C52]/30">
                {familyMembers >= 6 ? "6 人以上" : `${familyMembers} 人`}
              </span>
            </div>

            <div className="mt-3.5 grid grid-cols-6 gap-2">
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setFamilyMembers(num)}
                  className={`skm-btn rounded-md py-2.5 text-sm font-semibold transition-all border ${
                    familyMembers === num
                      ? "bg-[#111111] text-[#D4AF37] border-[#A67C52]/40"
                      : "bg-[#FAF9F8] text-[#555555] border-black/[0.06] hover:border-[#A67C52]/40 hover:text-[#111111]"
                  }`}
                >
                  {num >= 6 ? "6人+" : `${num}人`}
                </button>
              ))}
            </div>
          </div>

          {/* Step 02: Bedding */}
          <div className="border-t border-black/[0.06] pt-6">
            <span className="font-mono text-xs font-semibold text-[#8C6438]">
              步驟 02
            </span>
            <h2 className="mt-0.5 text-lg font-bold text-[#111111]">
              被單與床包清洗需求
            </h2>
            <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
              {[
                {
                  id: "light" as const,
                  label: "單人薄被 / 涼被",
                  desc: "日常衣物為主，床包偶爾送洗",
                },
                {
                  id: "double" as const,
                  label: "雙人床包組",
                  desc: "定期自行清洗雙人床包與薄被套",
                },
                {
                  id: "heavy" as const,
                  label: "雙人加大厚冬被",
                  desc: "常洗加厚兩用被、天絲冬被或窗簾",
                },
              ].map((item) => {
                const selected = beddingType === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setBeddingType(item.id)}
                    className={`skm-btn rounded-xl p-3.5 text-left border transition-all ${
                      selected
                        ? "border-[#A67C52] bg-[#F7F3EE] shadow-2xs"
                        : "border-black/[0.08] bg-white hover:border-[#A67C52]/40 hover:bg-[#FAF9F8]"
                    }`}
                  >
                    <p className="text-base font-bold text-[#111111]">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm text-[#555555] leading-snug">
                      {item.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 03: Balcony */}
          <div className="border-t border-black/[0.06] pt-6">
            <span className="font-mono text-xs font-semibold text-[#8C6438]">
              步驟 03
            </span>
            <h2 className="mt-0.5 text-lg font-bold text-[#111111]">
              陽台通風與曬衣環境
            </h2>
            <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
              {[
                {
                  id: "sunny" as const,
                  label: "陽台通風採光佳",
                  desc: "日常曬衣容易乾，不強制依賴烘衣功能",
                },
                {
                  id: "humid" as const,
                  label: "無日照 / 潮濕或無陽台",
                  desc: "梅雨季曬不乾，強烈建議洗脫烘或乾衣機",
                },
              ].map((env) => {
                const selected = balconySun === env.id;
                return (
                  <button
                    key={env.id}
                    type="button"
                    onClick={() => setBalconySun(env.id)}
                    className={`skm-btn rounded-xl p-3.5 text-left border transition-all ${
                      selected
                        ? "border-[#A67C52] bg-[#F7F3EE] shadow-2xs"
                        : "border-black/[0.08] bg-white hover:border-[#A67C52]/40 hover:bg-[#FAF9F8]"
                    }`}
                  >
                    <p className="text-base font-bold text-[#111111]">
                      {env.label}
                    </p>
                    <p className="mt-1 text-sm text-[#555555] leading-snug">
                      {env.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 04: Fabric Care */}
          <div className="border-t border-black/[0.06] pt-6">
            <span className="font-mono text-xs font-semibold text-[#8C6438]">
              步驟 04
            </span>
            <h2 className="mt-0.5 text-lg font-bold text-[#111111]">
              衣物材質與護衣需求
            </h2>
            <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
              {[
                {
                  id: "standard" as const,
                  label: "一般棉質與休閒服",
                  desc: "追求洗程快速、洗淨力強即可",
                },
                {
                  id: "delicate" as const,
                  label: "襯衫、針織、高階衣物",
                  desc: "極需溫水洗淨、防打結與防變形功能",
                },
              ].map((care) => {
                const selected = fabricCare === care.id;
                return (
                  <button
                    key={care.id}
                    type="button"
                    onClick={() => setFabricCare(care.id)}
                    className={`skm-btn rounded-xl p-3.5 text-left border transition-all ${
                      selected
                        ? "border-[#A67C52] bg-[#F7F3EE] shadow-2xs"
                        : "border-black/[0.08] bg-white hover:border-[#A67C52]/40 hover:bg-[#FAF9F8]"
                    }`}
                  >
                    <p className="text-base font-bold text-[#111111]">
                      {care.label}
                    </p>
                    <p className="mt-1 text-sm text-[#555555] leading-snug">
                      {care.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Sticky Obsidian Instrument Panel */}
        <div
          id="washer-result-card"
          className="scroll-mt-20 lg:col-span-5 lg:sticky lg:top-24 rounded-xl bg-[#111111] p-6 sm:p-7 text-white border border-[#A67C52]/35 shadow-sm"
        >
          <div className="flex items-center justify-between gap-2 text-xs font-mono">
            <span className="text-[#D4AF37] font-semibold">即時洗量試算結果</span>
            <span className="text-stone-400">
              {SITE_VERIFICATION.lastVerifiedDate} 核實
            </span>
          </div>

          <p className="mt-4 text-sm text-stone-300">建議最低洗衣容量</p>
          <p className="mt-1 text-4xl font-extrabold font-mono tracking-tight text-[#D4AF37]">
            {recommendedKg}{" "}
            <span className="text-base font-sans font-normal text-stone-300">
              kg 以上
            </span>
          </p>
          <p className="mt-2 text-sm text-stone-300">
            符合 {familyMembers} 人家庭連續 2~3 天換洗衣物與床包清洗之安全餘裕。
          </p>

          <div className="mt-5 border-t border-white/10 pt-4 space-y-3 text-sm">
            <div>
              <p className="text-xs text-stone-400">推薦機型型態</p>
              <p className="mt-1 text-base font-bold text-white">
                {decisionTitle}
              </p>
              <p className="mt-1.5 text-sm text-stone-300 leading-relaxed">
                {decisionDesc}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={handleCopyAndLine}
              className="skm-btn flex w-full items-center justify-center gap-1.5 rounded-md bg-[#D4AF37] px-4 py-3 text-sm font-extrabold text-[#111111] hover:bg-[#e0be4e]"
            >
              <span>複製報告並開啟 LINE 免費審陽台水電</span>
              <span>↗</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="skm-btn flex w-full items-center justify-center gap-1.5 rounded-md bg-white/10 px-4 py-2.5 text-sm font-semibold text-stone-200 border border-white/10 hover:bg-white/15"
            >
              {copied ? "✓ 已複製評估報告" : "📋 僅複製評估報告文字"}
            </button>
          </div>
        </div>
      </div>

      {/* Reference Tips */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-[#FAF9F8] p-5 border border-black/[0.06] text-base leading-relaxed text-[#555555]">
          ✦ <strong className="text-[#111111]">洗脫烘容量提醒：</strong>
          洗脫烘一體的烘乾容量約為洗衣量的 6 成，厚被、鋪棉寢具一次烘不乾，請分批或送洗。
        </div>
        <div className="rounded-xl bg-[#FAF9F8] p-5 border border-black/[0.06] text-base leading-relaxed text-[#555555]">
          ✦ <strong className="text-[#111111]">陽台水電安裝提醒：</strong>
          歐美熱泵乾衣機多為 220V 專用插座；落水孔建議換裝「防溢泡沫落水接頭」防止大排水溢流。
        </div>
      </div>

      <LineCta
        variant="banner"
        title="陽台水電格局特殊？不確定能不能裝洗脫烘？"
        description="拍下陽台水龍頭、插座與落水孔照片傳到 LINE，由專業水電技師免費為您評估電壓、排水與堆疊施工條件。"
      />

      {/* Mobile Sticky Result Bar */}
      <div className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#A67C52]/40 bg-[#111111]/95 px-4 py-3 text-white backdrop-blur-md shadow-lg">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-stone-400 font-mono">即時試算結果</p>
            <p className="text-base font-bold font-mono text-white truncate">
              建議 <span className="text-[#D4AF37]">{recommendedKg} kg+</span>
              <span className="mx-1.5 text-stone-500">·</span>
              <span className="text-sm font-sans text-stone-200">
                {isDrumRecommended ? "滾筒優先" : "直立大容量"}
              </span>
            </p>
          </div>
          <a
            href="#washer-result-card"
            className="skm-btn shrink-0 rounded-md bg-[#D4AF37] px-3.5 py-2 text-sm font-extrabold text-[#111111]"
          >
            看報告 ↓
          </a>
        </div>
      </div>
    </div>
  );
}
