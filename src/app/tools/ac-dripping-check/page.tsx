import { SelfCheckPage, selfCheckMetadata } from "@/components/SelfCheckPage";

export const metadata = selfCheckMetadata("ac-dripping-check");

export default function Page() {
  return <SelfCheckPage slug="ac-dripping-check" />;
}
