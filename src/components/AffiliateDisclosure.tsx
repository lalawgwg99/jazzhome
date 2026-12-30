import { monetization } from "@/lib/monetization";

interface AffiliateDisclosureProps {
  className?: string;
}

export function AffiliateDisclosure({ className = "" }: AffiliateDisclosureProps) {
  return (
    <p className={`text-xs leading-relaxed text-[#666666] ${className}`}>
      <span>ℹ️ </span>
      {monetization.affiliateDisclosure}
    </p>
  );
}
