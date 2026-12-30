import { SelfCheckPage, selfCheckMetadata } from "@/components/SelfCheckPage";

export const metadata = selfCheckMetadata("refrigerator-not-cold-check");

export default function Page() {
  return <SelfCheckPage slug="refrigerator-not-cold-check" />;
}
