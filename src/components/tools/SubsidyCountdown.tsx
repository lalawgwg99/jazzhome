"use client";

import { useEffect, useState } from "react";
import { SCRAP_SUBSIDY, formatTwd } from "@/lib/site-data";

// 汰舊換新補助購買期限：以「日曆日」倒數，每天看都正確，不需重建站。
export function SubsidyCountdown() {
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
      <span className="font-semibold text-[#8C6438]">
        汰舊換新 ${formatTwd(SCRAP_SUBSIDY.amount)} 購買期限至 {SCRAP_SUBSIDY.purchaseDeadline}
      </span>
    );
  }
  if (daysLeft <= 0) {
    return (
      <span className="font-semibold text-[#8C6438]">
        汰舊換新補助購買期限已截止（{SCRAP_SUBSIDY.purchaseDeadline}），申請至 {SCRAP_SUBSIDY.applyDeadline}
      </span>
    );
  }
  return (
    <span className="font-semibold text-[#8C6438]">
      汰舊換新 ${formatTwd(SCRAP_SUBSIDY.amount)} 購買期限倒數{" "}
      <span className="text-base font-extrabold text-[#111111]">{daysLeft}</span>{" "}
      天（至 {SCRAP_SUBSIDY.purchaseDeadline}）
    </span>
  );
}
