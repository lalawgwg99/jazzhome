import type { AffiliateProduct } from "@/lib/monetization";
import { affiliatePlatforms } from "@/lib/monetization";
import { AffiliateDisclosure } from "./AffiliateDisclosure";

interface ProductRecommendationsProps {
  products: AffiliateProduct[];
  title?: string;
}

export function ProductRecommendations({
  products,
  title = "規格對照商品與購買通路",
}: ProductRecommendationsProps) {
  const activeProducts = products.filter((p) => p.url);
  if (activeProducts.length === 0) return null;

  return (
    <section className="mt-12">
      <h3 className="font-serif text-[22px] font-bold text-[#111111]">{title}</h3>
      <AffiliateDisclosure className="mt-2" />
      <div className="mt-4 border-t border-black/[0.08]">
        {activeProducts.map((product) => {
          const platform = affiliatePlatforms[product.platform];
          return (
            <div
              key={`${product.platform}-${product.name}`}
              className="flex flex-col gap-3 border-b border-black/[0.06] py-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="flex flex-wrap items-baseline gap-x-2.5">
                  <span className={`font-mono text-xs font-bold ${platform.tagText}`}>
                    {platform.name}
                  </span>
                  <span className="text-base font-bold text-[#111111]">{product.name}</span>
                </p>
                {product.note && (
                  <p className="mt-1 text-sm leading-[1.7] text-[#555555]">{product.note}</p>
                )}
                {product.price && (
                  <p className="mt-1 font-mono text-sm font-medium text-[#111111]">
                    參考售價：{product.price}
                  </p>
                )}
              </div>
              <AffiliateButton
                href={product.url}
                platform={product.platform}
                label={platform.name}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}

function AffiliateButton({
  href,
  platform,
  label,
}: {
  href: string;
  platform: string;
  label: string;
}) {
  if (!href) {
    return (
      <span className="font-mono text-xs text-[#777777]">通路連結整理中</span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      data-affiliate={platform}
      className="skm-btn inline-flex min-h-[48px] shrink-0 items-center justify-center gap-1.5 bg-[#111111] px-5 text-base font-semibold text-[#D4AF37] hover:bg-black"
    >
      <span>前往 {label} 查看 ↗</span>
    </a>
  );
}
