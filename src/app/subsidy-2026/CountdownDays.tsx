"use client";

import { useEffect, useState } from "react";
import { SCRAP_SUBSIDY } from "@/lib/site-data";

// 購買期限剩餘天數：以日曆日即時計算（期限日 − 今天），不寫死天數。
export function CountdownDays() {
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const { year, monthIndex, day } = SCRAP_SUBSIDY.purchaseDeadlineParts;
    const deadline = new Date(year, monthIndex, day);
    setDaysLeft(Math.round((deadline.getTime() - today.getTime()) / 86400000));
  }, []);

  if (daysLeft === null) {
    return (
      <p className="text-base font-semibold text-[#8C6438]">
        購買期限至 {SCRAP_SUBSIDY.purchaseDeadline}
      </p>
    );
  }
  if (daysLeft <= 0) {
    return (
      <p className="text-base font-semibold text-[#8C6438]">
        購買期限已截止（{SCRAP_SUBSIDY.purchaseDeadline}），申請至 {SCRAP_SUBSIDY.applyDeadline}
      </p>
    );
  }
  return (
    <p className="flex items-baseline gap-2 text-base text-[#555555]">
      距購買期限 {SCRAP_SUBSIDY.purchaseDeadline} 還剩
      <span className="text-[56px] font-extrabold leading-none text-[#111111] lg:text-[72px]">
        {daysLeft}
      </span>
      天
    </p>
  );
}
