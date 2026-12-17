"use client";

import { useEffect, useRef } from "react";

/**
 * 首頁首屏氛圍短片：進視窗才載入播放，離開視窗暫停。
 * prefers-reduced-motion 時只顯示 poster 靜態圖，不載入影片。
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      poster="/images/hero-living-room.webp"
      muted
      loop
      playsInline
      preload="none"
      aria-label="客廳裡的冷氣輕送風，窗邊午後光線"
      className="aspect-[16/9] w-full object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
    >
      <source src="/videos/hero-living-room.mp4" type="video/mp4" />
    </video>
  );
}
