import { SelfCheckPage, selfCheckMetadata } from "@/components/SelfCheckPage";

export const metadata = selfCheckMetadata("washer-not-draining-check");

export default function Page() {
  return <SelfCheckPage slug="washer-not-draining-check" />;
}
