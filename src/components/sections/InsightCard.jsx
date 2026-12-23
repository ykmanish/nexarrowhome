import Link from "next/link";
import { paths } from "@/lib/routes";
import { ArrowSwap, Art, Chip, cx } from "@/components/site/ui";

/** One article: its picture, what kind of piece it is, and the title. */
export default function InsightCard({ article, as: Tag = "h3", className = "", sizes = "(min-width: 1024px) 32vw, (min-width: 768px) 50vw, 100vw" }) {
  return (
    <Link href={paths.article(article.slug)} className={cx("group flex h-full flex-col rounded-[1.75rem] bg-paper p-3 md:rounded-4xl", className)}>
      <span className="relative block aspect-[4/3] overflow-hidden rounded-[1.25rem] md:rounded-3xl">
        <Art name={article.art} shape="card" sizes={sizes} className="transition-transform duration-1000 ease-[var(--ease)] group-hover:scale-[1.05]" />
        <Chip tone="white" className="absolute left-3 top-3">
          {article.tag}
        </Chip>
      </span>
      <span className="flex flex-1 flex-col justify-between gap-8 px-3 pb-3 pt-6 md:px-4 md:pb-4">
        <Tag className="font-display text-[clamp(1.3rem,1.65vw,1.95rem)] leading-[1.14] tracking-[-0.03em]">{article.title}</Tag>
        <span className="flex items-center justify-between gap-4 text-[14px] text-muted">
          <span>
            {article.date}, {article.read} read
          </span>
          <ArrowSwap up size={19} className="text-ink" />
        </span>
      </span>
    </Link>
  );
}
