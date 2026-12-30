import { SelfCheckPage, selfCheckMetadata } from "@/components/SelfCheckPage";

export const metadata = selfCheckMetadata("washer-not-spinning-check");

export default function Page() {
  return <SelfCheckPage slug="washer-not-spinning-check" />;
}
