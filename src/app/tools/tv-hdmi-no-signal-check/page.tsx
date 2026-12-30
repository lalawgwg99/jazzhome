import { SelfCheckPage, selfCheckMetadata } from "@/components/SelfCheckPage";

export const metadata = selfCheckMetadata("tv-hdmi-no-signal-check");

export default function Page() {
  return <SelfCheckPage slug="tv-hdmi-no-signal-check" />;
}
