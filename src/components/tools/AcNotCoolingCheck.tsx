"use client";

// 2026-12-30 量產重構：流程引擎抽到 SelfCheckFlow，設定在 lib/self-checks。
// 此檔保留為相容轉接，避免舊引用斷掉。
import { SelfCheckFlow } from "./SelfCheckFlow";
import { getSelfCheck } from "@/lib/self-checks";

export function AcNotCoolingCheck() {
  return <SelfCheckFlow check={getSelfCheck("ac-not-cooling-check")!} />;
}
