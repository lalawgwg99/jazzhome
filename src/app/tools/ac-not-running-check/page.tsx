import { SelfCheckPage, selfCheckMetadata } from "@/components/SelfCheckPage";

export const metadata = selfCheckMetadata("ac-not-running-check");

export default function Page() {
  return <SelfCheckPage slug="ac-not-running-check" />;
}
