import { LineCta } from "./LineCta";
import { monetization } from "@/lib/monetization";

export function MonetizationFunnel() {
  return (
    <section className="py-14 sm:py-16 bg-[#FAF9F8]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <LineCta
          variant="banner"
          title={monetization.lineConsultTitle}
          description={monetization.lineConsultDesc}
        />
      </div>
    </section>
  );
}
