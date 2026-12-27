import { notFound } from "next/navigation";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import {
  BrandCompareChart,
  DehumidifierSizeChart,
  InstallQuoteChart,
  InverterFixedChart,
  HeatingCostChart,
  FridgeInverterChart,
  WasherDryerCapacityChart,
  SplitVsWindowChart,
} from "@/components/PlainCharts";
import { ProductRecommendations } from "@/components/ProductRecommendations";
import {
  AcIcon,
  RefrigeratorIcon,
  WasherIcon,
  TvIcon,
  ChecklistIcon,
  BoutiqueIcon,
} from "@/components/Icons";
import {
  articles,
  getArticleBySlug,
} from "@/lib/articles";
import { getCategoryBySlug } from "@/lib/categories";
import { parseInlineLinks } from "@/lib/inline-links";
import { getToolBySlug } from "@/lib/tools";
import {
  buildMetadata,
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
} from "@/lib/seo";

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: BlogPageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return buildMetadata({
    title: article.title,
    description: article.description,
    path: `/blog/${slug}`,
    keywords: article.keywords,
    type: "article",
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt,
    image: article.image,
  });
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const category = getCategoryBySlug(article.category);
  if (!category) notFound();

  const relatedTool = article.relatedToolSlug
    ? getToolBySlug(article.relatedToolSlug)
    : undefined;

  const CategoryIconComp =
    category.slug === "air-conditioner"
      ? AcIcon
      : category.slug === "refrigerator"
      ? RefrigeratorIcon
      : category.slug === "washing-machine"
      ? WasherIcon
      : TvIcon;

  const toolIcons: Record<string, React.ReactNode> = {
    "ac-calculator": <AcIcon size={22} className="text-[#A67C52]" />,
    "ac-install-checklist": <ChecklistIcon size={22} className="text-[#A67C52]" />,
    "ac-brand-matrix": <BoutiqueIcon size={22} className="text-[#A67C52]" />,
    "refrigerator-calculator": <RefrigeratorIcon size={22} className="text-[#A67C52]" />,
    "washing-machine-calculator": <WasherIcon size={22} className="text-[#A67C52]" />,
    "tv-distance": <TvIcon size={22} className="text-[#A67C52]" />,
  };

  const articleJsonLd = buildArticleJsonLd({
    title: article.title,
    description: article.description,
    slug: article.slug,
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt,
  });

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: category.shortName, path: `/topics/${category.slug}` },
    { name: article.title, path: `/blog/${slug}` },
  ]);

  return (
    <>
      <JsonLd data={[articleJsonLd, breadcrumb]} />

      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Luxury Breadcrumb */}
        <nav className="flex items-center gap-1.5 font-mono text-xs text-[#777777]">
          <Link href="/" className="hover:text-[#111111] transition-colors">
            首頁
          </Link>
          <span>/</span>
          <Link
            href={`/topics/${category.slug}`}
            className="hover:text-[#111111] transition-colors"
          >
            {category.shortName}
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-semibold truncate max-w-[200px] sm:max-w-none">
            {article.title}
          </span>
        </nav>

        {/* Article Header */}
        <header className="mt-6 border-b border-black/[0.08] pb-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#777777]">
            <span className="flex items-center gap-1.5 font-semibold tracking-[0.12em] text-[#8C6438]">
              <CategoryIconComp size={14} className="text-[#A67C52]" />
              <span>{category.shortName}</span>
            </span>
            <span>·</span>
            <time dateTime={article.publishedAt}>{article.publishedAt}</time>
            {article.updatedAt && (
              <span>（更新於 {article.updatedAt}）</span>
            )}
            <span>·</span>
            <span>{article.readingMinutes} 分鐘閱讀</span>
          </div>

          <h1 className="mt-4 font-serif text-[32px] font-bold leading-[1.3] text-[#111111] sm:text-[40px]">
            {article.title}
          </h1>

          <p className="mt-4 text-base leading-[1.8] text-[#555555]">
            {article.description}
          </p>

        </header>

        {/* Article hero image */}
        {article.image && (
          <figure className="mt-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.image}
              alt={article.imageAlt ?? article.title}
              width={article.imagePortrait ? 1152 : 1280}
              height={article.imagePortrait ? 1728 : 720}
              className={
                article.imagePortrait
                  ? "mx-auto h-auto w-full max-w-[480px]"
                  : "aspect-[16/9] w-full object-cover"
              }
            />
          </figure>
        )}

        {/* 30-Second Key Takeaways */}
        {article.takeaways && article.takeaways.length > 0 && (
          <div className="my-10 border-t-2 border-[#A67C52] pt-5">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
              ✦ 30 秒重點結論速讀
            </p>
            <ul className="mt-3">
              {article.takeaways.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 border-b border-black/[0.05] py-2.5 text-base text-[#333333] last:border-b-0"
                >
                  <span className="font-bold text-[#A67C52]">✓</span>
                  <span className="leading-[1.7]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Table of Contents Quick Nav */}
        <div className="my-8">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#777777]">
            這篇講什麼
          </p>
          <div className="mt-2 border-t border-black/[0.08]">
            {article.sections.map((section, idx) => (
              <a
                key={idx}
                href={`#section-${idx}`}
                className="flex min-h-[44px] items-center gap-3 border-b border-black/[0.05] text-base font-medium text-[#111111] transition-colors hover:text-[#A67C52]"
              >
                <span className="font-mono text-xs font-bold text-[#A67C52]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>{section.heading.split("、")[1] || section.heading}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Article Sections */}
        <div className="mt-10 space-y-12">
          {article.sections.map((section, idx) => (
            <section key={idx} id={`section-${idx}`} className="space-y-4 scroll-mt-20">
              <h2 className="font-serif text-[24px] font-bold leading-snug text-[#111111] sm:text-[26px]">
                {section.heading}
              </h2>

              <div className="space-y-3.5">
                {section.body.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-base leading-[1.85] text-[#333333]"
                  >
                    {parseInlineLinks(p).map((seg, segIdx) =>
                      seg.type === "link" ? (
                        <Link
                          key={segIdx}
                          href={seg.href}
                          className="font-semibold text-[#8C6438] underline decoration-[#A67C52]/50 underline-offset-4 transition-colors hover:text-[#A67C52]"
                        >
                          {seg.text}
                        </Link>
                      ) : (
                        <span key={segIdx}>{seg.text}</span>
                      )
                    )}
                  </p>
                ))}
              </div>

              {/* Table rendering */}
              {section.table && (
                <div className="my-6 overflow-x-auto">
                  <table className="w-full text-left text-base">
                    <thead className="border-y border-black/[0.12] text-base font-bold text-[#111111]">
                      <tr>
                        {section.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="py-3 pr-3 align-top">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/[0.05] text-base text-[#444444]">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="break-words py-3 pr-3 align-top font-medium">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {article.slug === "daikin-hitachi-panasonic-36kw-compare" && idx === 0 && (
                <BrandCompareChart />
              )}

              {article.slug === "ac-quote-redline-breakdown" && idx === 0 && (
                <InstallQuoteChart />
              )}

              {article.slug === "inverter-vs-fixed-ac" && idx === 0 && (
                <InverterFixedChart />
              )}

              {article.slug === "dehumidifier-buying-guide-2026" && idx === 0 && (
                <DehumidifierSizeChart />
              )}

              {article.slug === "ac-winter-heating-cost-calculation" && idx === 0 && (
                <HeatingCostChart />
              )}

              {article.slug === "refrigerator-inverter-vs-fixed-frequency-power-guide" && idx === 0 && (
                <FridgeInverterChart />
              )}

              {article.slug === "washer-dryer-not-drying-troubleshooting" && idx === 0 && (
                <WasherDryerCapacityChart />
              )}

              {article.slug === "split-vs-window-ac-guide" && idx === 1 && (
                <SplitVsWindowChart />
              )}

              {/* Callout rendering — color block, full-bleed on mobile */}
              {section.callout && (
                <div
                  className={`-mx-4 px-4 py-5 text-base leading-[1.8] sm:-mx-6 sm:px-6 ${
                    section.callout.type === "warning"
                      ? "bg-[#FFFBEB] text-[#92400E]"
                      : section.callout.type === "tip"
                      ? "bg-[#F7F3EE] text-[#8C6438]"
                      : "bg-[#F3EFE9] text-[#111111]"
                  }`}
                >
                  <p className="mb-1 flex items-center gap-1.5 font-bold">
                    <span>
                      {section.callout.type === "warning"
                        ? "⚠️"
                        : section.callout.type === "tip"
                        ? "✦"
                        : "ℹ️"}
                    </span>
                    <span>{section.callout.title}</span>
                  </p>
                  <p>{section.callout.text}</p>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Related Tool */}
        {relatedTool && (
          <div className="mt-14 border-t-2 border-[#111111] pt-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2.5">
                  {toolIcons[relatedTool.slug] || <AcIcon size={22} className="text-[#A67C52]" />}
                  <p className="text-lg font-bold text-[#111111]">
                    搭配使用：{relatedTool.name}
                  </p>
                </div>
                <p className="mt-1.5 text-sm leading-[1.7] text-[#555555]">
                  {relatedTool.description}
                </p>
              </div>
              <Link
                href={`/tools/${relatedTool.slug}`}
                className="skm-btn inline-flex min-h-[48px] shrink-0 items-center justify-center gap-1.5 bg-[#111111] px-5 text-base font-semibold text-[#D4AF37] hover:bg-black"
              >
                <span>立即開啟試算</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        )}

        {/* Affiliate Recommendations */}
        {article.affiliateProducts &&
          article.affiliateProducts.some((p) => p.url) && (
            <ProductRecommendations products={article.affiliateProducts} />
          )}
      </article>
    </>
  );
}
