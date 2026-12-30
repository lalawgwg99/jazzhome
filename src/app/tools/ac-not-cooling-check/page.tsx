import { SelfCheckPage, selfCheckMetadata } from "@/components/SelfCheckPage";

export const metadata = selfCheckMetadata("ac-not-cooling-check");

export default function Page() {
  return <SelfCheckPage slug="ac-not-cooling-check" />;
}
