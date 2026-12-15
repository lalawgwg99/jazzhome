import { notFound } from "next/navigation";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { JsonLd } from "@/components/JsonLd";
import { AcBrandSelector } from "@/components/tools/AcBrandSelector";
import { AcCalculator } from "@/components/tools/AcCalculator";
import { RefrigeratorCalculator } from "@/components/tools/RefrigeratorCalculator";
import { WashingMachineCalculator } from "@/components/tools/WashingMachineCalculator";
import { TvDistanceCalculator } from "@/components/tools/TvDistanceCalculator";
import { DehumidifierCalculator } from "@/components/tools/DehumidifierCalculator";
import { AirPurifierCalculator } from "@/components/tools/AirPurifierCalculator";
import {
  AcIcon,
  RefrigeratorIcon,
  WasherIcon,
  TvIcon,
} from "@/components/Icons";
import { getCategoryBySlug, categories } from "@/lib/categories";
import { getArticlesByCategory } from "@/lib/articles";
import { getToolsByCategory } from "@/lib/tools";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

interface TopicPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: TopicPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};

  return buildMetadata({
    title: `${category.name}選購與注意事項生活決策手帳`,
    description: category.hubIntro,
    path: `/topics/${slug}`,
    keywords: category.keywords,
  });
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const categoryArticles = getArticlesByCategory(category.slug);
  const categoryTools = getToolsByCategory(category.slug);

  const CategoryIconComp =
    category.slug === "air-conditioner"
      ? AcIcon
      : category.slug === "refrigerator"
      ? RefrigeratorIcon
      : category.slug === "washing-machine"
      ? WasherIcon
      : TvIcon;

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: `${category.name}專題`, path: `/topics/${slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />

      {/* Header Banner - Luxury Department Store Style */}
      <section className="border-b border-black/[0.08] bg-[#FAF9F8] py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <nav className="flex items-center gap-1.5 font-mono text-xs text-[#777777]">
            <Link href="/" className="hover:text-[#111111] transition-colors">
              首頁
            </Link>
            <span>/</span>
            <span className="text-[#111111] font-semibold">{category.name}選品手帳</span>
          </nav>

          <div className="mt-5 flex items-start gap-4 sm:gap-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={category.iconImage}
              alt={`${category.name}圖標`}
              width={640}
              height={640}
              className="anim-float h-20 w-20 shrink-0 object-cover sm:h-28 sm:w-28"
            />
            <div>
              <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
                {category.slug !== "cleaning" && category.slug !== "dehumidifier" && category.slug !== "air-purifier" && <CategoryIconComp size={16} className="text-[#A67C52]" />}
                <span>2026 品類選購總覽</span>
              </p>
              <h1 className="mt-2 font-serif text-[32px] font-bold leading-[1.3] text-[#111111] sm:text-[40px]">
                {category.name}選購、規格與施工注意事項手帳
              </h1>
            </div>
          </div>

          <p className="mt-4 max-w-3xl text-base leading-[1.8] text-[#52525B]">
            {category.hubIntro}
          </p>

          <p className="mt-5 border-t border-black/[0.06] pt-4 font-mono text-xs leading-relaxed text-[#555555]">
            {category.highlights.join(" · ")}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-16">
        {/* Section 1: Embedded Interactive Core Calculator（智慧清潔無計算器，隱藏） */}
        {category.slug !== "cleaning" && (
        <section>
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-6">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#A67C52]">
                互動試算工具
              </p>
              <h2 className="mt-1 font-serif text-[26px] font-bold text-[#111111]">
                {category.slug === "air-conditioner" && "冷氣坪數與噸數試算"}
                {category.slug === "refrigerator" && "冰箱容量與公升數試算"}
                {category.slug === "washing-machine" && "洗衣機公斤數與洗脫烘決策"}
                {category.slug === "tv" && "電視觀賞距離與黃金吋數試算"}
                {category.slug === "dehumidifier" && "除濕機坪數與公升數試算"}
                {category.slug === "air-purifier" && "空氣清淨機坪數與 CADR 試算"}
              </h2>
            </div>
          </div>

          {category.slug === "air-conditioner" && <AcCalculator />}
          {category.slug === "refrigerator" && <RefrigeratorCalculator />}
          {category.slug === "washing-machine" && <WashingMachineCalculator />}
          {category.slug === "tv" && <TvDistanceCalculator />}
          {category.slug === "dehumidifier" && <DehumidifierCalculator />}
          {category.slug === "air-purifier" && <AirPurifierCalculator />}
        </section>
        )}

        {/* Section 2: If AC, show 10-Brand Selector directly */}
        {category.slug === "air-conditioner" && (
          <section className="border-t border-black/[0.08] pt-12">
            <div className="mb-6">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#71717A]">
                2026 品牌規格對照
              </p>
              <h2 className="mt-1 font-serif text-[26px] font-bold text-[#111111]">
                台灣 10 大冷氣品牌最新規格庫（分離式 vs 窗型）
              </h2>
              <p className="mt-1 text-base text-[#555555]">
                大金、國際、日立、富士通、LG、禾聯、東元、聲寶、三菱重工、奇美
              </p>
            </div>

            <AcBrandSelector />
          </section>
        )}

        {/* Section 3: Dedicated Tools Cards Grid */}
        <section className="border-t border-black/[0.08] pt-12">
          <div className="flex items-baseline justify-between mb-6">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#71717A]">
                專屬工具庫
              </p>
              <h2 className="mt-1 font-serif text-[26px] font-bold text-[#111111]">
                {category.name}專屬工具庫
              </h2>
            </div>
          </div>

          <div className="border-t border-black/[0.08]">
            {categoryTools.map((tool, idx) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="group flex items-start gap-4 border-b border-black/[0.06] py-5"
              >
                <span className="mt-1 font-mono text-sm font-bold text-[#A67C52]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="flex items-center gap-2 text-lg font-bold text-[#111111] transition-colors group-hover:text-[#A67C52]">
                    <span>{tool.icon}</span>
                    <span>{tool.name}</span>
                  </h3>
                  <p className="mt-1 text-base leading-[1.7] text-[#555555]">
                    {tool.description}
                  </p>
                </div>
                <span className="mt-1 shrink-0 text-base font-bold text-[#8C6438] transition-colors group-hover:text-[#A67C52]">
                  開啟試算 →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Section 4: Category Research Articles */}
        <section className="border-t border-black/[0.08] pt-12">
          <div className="mb-6">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#71717A]">
              深度專欄
            </p>
            <h2 className="mt-1 font-serif text-[26px] font-bold text-[#111111]">
              {category.name}深度專欄與注意事項指南
            </h2>
          </div>

          {categoryArticles.length > 0 ? (
            <div className="border-t border-black/[0.08]">
              {categoryArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <p className="py-8 text-base text-[#777777]">專題文章持續整理中。</p>
          )}
        </section>
      </div>
    </>
  );
}
