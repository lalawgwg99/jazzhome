"use client";

import { useEffect, useState } from "react";
import { SCRAP_SUBSIDY } from "@/lib/site-data";

// 購買期限剩餘天數：以台灣日曆日即時計算（期限日 − 今天），不寫死天數。
// 四段顯示：期限前剩 N 天／期限日當天（最後一天）／申請期剩 M 天／補助已截止只剩退稅。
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

export function CountdownDays() {
  const [daysLeft, setDaysLeft] = useState<number | null>(null);
  const [applyDaysLeft, setApplyDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    const today = taipeiToday();
    const { year, monthIndex, day } = SCRAP_SUBSIDY.purchaseDeadlineParts;
    const deadline = new Date(year, monthIndex, day);
    const applyDeadline = new Date(2027, 0, 31);
    setDaysLeft(Math.round((deadline.getTime() - today.getTime()) / 86400000));
    setApplyDaysLeft(Math.round((applyDeadline.getTime() - today.getTime()) / 86400000));
  }, []);

  if (daysLeft === null || applyDaysLeft === null) {
    return (
      <p className="text-base font-semibold text-[#8C6438]">
        購買期限至 {SCRAP_SUBSIDY.purchaseDeadline}
      </p>
    );
  }
  if (daysLeft === 0) {
    return (
      <p className="text-base font-semibold text-[#8C6438]">
        今天（{SCRAP_SUBSIDY.purchaseDeadline}）是最後購買與舊機回收日，申請至 {SCRAP_SUBSIDY.applyDeadline}
      </p>
    );
  }
  if (daysLeft < 0 && applyDaysLeft >= 0) {
    return (
      <p className="text-base font-semibold text-[#8C6438]">
        購買期限已截止（{SCRAP_SUBSIDY.purchaseDeadline}）；已購機並回收者，申請至 {SCRAP_SUBSIDY.applyDeadline}（剩 {applyDaysLeft} 天）
      </p>
    );
  }
  if (applyDaysLeft < 0) {
    return (
      <p className="text-base font-semibold text-[#8C6438]">
        2026 年度汰舊換新補助已截止；節能家電貨物稅退稅仍可申請（政策至 2029/12/31，購買次日起 6 個月內）
      </p>
    );
  }
  return (
    <p className="flex items-baseline gap-2 text-base text-[#555555]">
      距購買期限 {SCRAP_SUBSIDY.purchaseDeadline} 還剩
      <span className="text-[56px] font-extrabold leading-none text-[#111111] lg:text-[72px]">
        {daysLeft}
      </span>
      天（不含今天）
    </p>
  );
}
