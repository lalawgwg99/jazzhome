"use client";

import { useEffect, useState } from "react";

// 汰舊換新補助購買期限 2026/12/31：以「日曆日」倒數，每天看都正確，不需重建站。
export function SubsidyCountdown() {
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const deadline = new Date(2026, 11, 31); // 2026/12/31
    setDaysLeft(Math.round((deadline.getTime() - today.getTime()) / 86400000));
  }, []);

  if (daysLeft === null) {
    return (
      <span className="font-semibold text-[#8C6438]">
        汰舊換新 $3,000 購買期限至 2026/12/31
      </span>
    );
  }
  if (daysLeft <= 0) {
    return (
      <span className="font-semibold text-[#8C6438]">
        汰舊換新補助購買期限已截止（2026/12/31），申請至 2027/01/31
      </span>
    );
  }
  return (
    <span className="font-semibold text-[#8C6438]">
      汰舊換新 $3,000 購買期限倒數{" "}
      <span className="text-base font-extrabold text-[#111111]">{daysLeft}</span>{" "}
      天（至 2026/12/31）
    </span>
  );
}
