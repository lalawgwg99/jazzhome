import { SelfCheckPage, selfCheckMetadata } from "@/components/SelfCheckPage";

export const metadata = selfCheckMetadata("refrigerator-always-running-check");

export default function Page() {
  return <SelfCheckPage slug="refrigerator-always-running-check" />;
}
