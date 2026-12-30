"use client";

import { useEffect, useState } from "react";
import { SCRAP_SUBSIDY, formatTwd } from "@/lib/site-data";

// 汰舊換新補助購買期限倒數：前端即時計算，口徑與補助頁 CountdownDays 一致——
// 以台灣日曆日算「期限日 − 今天」（不含今天；例：12/21 距 12/31 還剩 10 天），
// 不用訪客裝置時區（國外時區會多算 1–2 天）、不寫死天數。
// 期限日當天顯示「最後一天」，不誤判截止；截止後顯示申請期限。
function taipeiToday(): Date {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Taipei",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (type: string) => Number(parts.find((x) => x.type === type)?.value);
  return new Date(get("year"), get("month") - 1, get("day"));
}

export function SubsidyCountdown() {
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    const today = taipeiToday();
    const { year, monthIndex, day } = SCRAP_SUBSIDY.purchaseDeadlineParts;
    const deadline = new Date(year, monthIndex, day);
    setDaysLeft(Math.round((deadline.getTime() - today.getTime()) / 86400000));
  }, []);

  if (daysLeft === null) {
    return (
      <span className="font-semibold text-[#8C6438]">
        汰舊換新 NT${formatTwd(SCRAP_SUBSIDY.amount)} 購買期限至 {SCRAP_SUBSIDY.purchaseDeadline}
      </span>
    );
  }
  if (daysLeft === 0) {
    return (
      <span className="font-semibold text-[#8C6438]">
        今天（{SCRAP_SUBSIDY.purchaseDeadline}）是汰舊換新 NT${formatTwd(SCRAP_SUBSIDY.amount)}{" "}
        最後購買與舊機回收日，申請至 {SCRAP_SUBSIDY.applyDeadline}
      </span>
    );
  }
  if (daysLeft < 0) {
    return (
      <span className="font-semibold text-[#8C6438]">
        汰舊換新補助購買期限已截止（{SCRAP_SUBSIDY.purchaseDeadline}），申請至 {SCRAP_SUBSIDY.applyDeadline}
      </span>
    );
  }
  return (
    <span className="font-semibold text-[#8C6438]">
      汰舊換新 NT${formatTwd(SCRAP_SUBSIDY.amount)} 購買期限倒數{" "}
      <span className="text-base font-extrabold text-[#111111]">{daysLeft}</span>{" "}
      天（不含今天，至 {SCRAP_SUBSIDY.purchaseDeadline}）
    </span>
  );
}
