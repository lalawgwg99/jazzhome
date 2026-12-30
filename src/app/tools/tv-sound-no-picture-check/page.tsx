import { SelfCheckPage, selfCheckMetadata } from "@/components/SelfCheckPage";

export const metadata = selfCheckMetadata("tv-sound-no-picture-check");

export default function Page() {
  return <SelfCheckPage slug="tv-sound-no-picture-check" />;
}
