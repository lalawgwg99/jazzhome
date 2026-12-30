import { SelfCheckPage, selfCheckMetadata } from "@/components/SelfCheckPage";

export const metadata = selfCheckMetadata("refrigerator-both-not-cold-check");

export default function Page() {
  return <SelfCheckPage slug="refrigerator-both-not-cold-check" />;
}
