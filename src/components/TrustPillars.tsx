import type { ArticleVerification } from "@/lib/trust";

interface VerifiedBadgeProps {
  verification: ArticleVerification;
}

export function VerifiedBadge({ verification }: VerifiedBadgeProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 py-1 text-xs text-[#6E6E73]">
      <span className="font-semibold text-[#248A3D]">✓ 型錄核實</span>
      {verification.specSource && (
        <span className="text-[#8E8E93]">
          數據來源：{verification.specSource}
          {verification.lastVerified && ` (${verification.lastVerified})`}
        </span>
      )}
    </div>
  );
}
