import Link from "next/link";
import type { Article } from "@/lib/articles";
import { getCategoryBySlug } from "@/lib/categories";

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const category = getCategoryBySlug(article.category);

  return (
    <article className="group border-b border-black/[0.06]">
      <Link href={`/blog/${article.slug}`} className="block py-5">
        {article.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={article.image}
            alt={article.imageAlt ?? article.title}
            width={1280}
            height={720}
            loading="lazy"
            className={`mb-4 aspect-[16/9] w-full ${article.imagePortrait ? "bg-[#FAF6EE] object-contain" : "object-cover"}`}
          />
        )}
        <p className="flex items-baseline gap-2.5 font-mono text-xs text-[#777777]">
          <span className="font-semibold tracking-[0.12em] text-[#8C6438]">
            {category?.name}
          </span>
          <span>·</span>
          <time dateTime={article.publishedAt}>{article.publishedAt}</time>
          <span>·</span>
          <span>{article.readingMinutes} 分鐘</span>
        </p>

        <h3 className="mt-2 font-serif text-xl font-bold leading-snug text-[#111111] transition-colors group-hover:text-[#A67C52]">
          {article.title}
        </h3>

        <p className="mt-1.5 line-clamp-2 text-base leading-[1.7] text-[#555555]">
          {article.description}
        </p>

        <p className="mt-2.5 text-base font-bold text-[#8C6438] transition-colors group-hover:text-[#A67C52]">
          閱讀全文 ↗
        </p>
      </Link>
    </article>
  );
}
