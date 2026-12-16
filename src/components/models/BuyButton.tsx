"use client";

import { buildBuyUrl, type AffiliatePlatform } from "@/lib/monetization";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

interface BuyButtonProps {
  modelSlug: string;
  modelName: string;
  platform: AffiliatePlatform;
  channelName: string;
  rawUrl: string;
  affiliateUrl?: string;
  price: number;
  source: "model-page" | "calculator" | "models-index" | "fridge-calculator" | "washer-calculator" | "dehumidifier-calculator" | "air-purifier-calculator" | "heater-calculator";
  compact?: boolean;
}

export function BuyButton({
  modelSlug,
  modelName,
  platform,
  channelName,
  rawUrl,
  affiliateUrl,
  price,
  source,
  compact = false,
}: BuyButtonProps) {
  const href = affiliateUrl ?? buildBuyUrl(platform, rawUrl);
  const handleClick = () => {
    window.gtag?.("event", "affiliate_click", {
      model_slug: modelSlug,
      model_name: modelName,
      platform,
      price,
      source,
    });
  };
  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored noopener noreferrer"
      onClick={handleClick}
      className={`skm-btn inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#111111] font-semibold text-[#D4AF37] hover:bg-black ${
        compact ? "px-4 py-2 text-sm" : "px-6 py-3 text-base"
      }`}
    >
      到{channelName}看價格
      <span aria-hidden>→</span>
    </a>
  );
}
