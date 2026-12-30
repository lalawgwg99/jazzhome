import { SelfCheckPage, selfCheckMetadata } from "@/components/SelfCheckPage";

export const metadata = selfCheckMetadata("washer-water-inlet-check");

export default function Page() {
  return <SelfCheckPage slug="washer-water-inlet-check" />;
}
