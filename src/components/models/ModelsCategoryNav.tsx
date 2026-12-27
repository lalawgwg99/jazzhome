"use client";

import { useEffect, useState } from "react";

export type ModelCategory = {
  id: string;
  label: string;
  count: number;
};

/**
 * 型號庫常駐分類列：sticky 在頁首（h-16）正下方，每顆 ≥44px 帶台數，
 * 一點跳段，滑到哪段亮哪顆。數量由資料長度傳入，不寫死。
 */
export function ModelsCategoryNav({ categories }: { categories: ModelCategory[] }) {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? "");

  useEffect(() => {
    const sections = categories
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      // 上緣扣掉頁首＋分類列雙層常駐高，下緣只認最上面那段
      { rootMargin: "-128px 0px -70% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [categories]);

  return (
    <nav
      aria-label="型號分類"
      className="sticky top-16 z-40 -mx-4 mt-8 border-y border-black/[0.08] bg-[#FAF9F8]/95 px-4 backdrop-blur-md sm:-mx-6 sm:px-6"
    >
      <div className="flex gap-1 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {categories.map((c) => {
          const active = c.id === activeId;
          return (
            <a
              key={c.id}
              href={`#${c.id}`}
              onClick={() => setActiveId(c.id)}
              aria-current={active ? "true" : undefined}
              className={`flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 px-3 text-[15px] ${
                active
                  ? "border-[#A67C52] font-bold text-[#111111]"
                  : "border-transparent font-medium text-[#666666] hover:text-[#111111]"
              }`}
            >
              {c.label}
              <span className={`font-mono text-xs ${active ? "text-[#8C6438]" : "text-[#999999]"}`}>
                {c.count} 台
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
