import { Words } from "@/components/site/ui";

/**
 * One large centred sentence whose words light up as it scrolls through,
 * ink first, then a softer second half.
 */
export default function BigStatement() {
  return (
    <section className="gutter py-24 lg:py-36">
      <p
        data-scrub="words"
        className="mx-auto max-w-[22ch] text-balance text-center font-display text-[clamp(2rem,4.4vw,3.9rem)] leading-[1.1] tracking-[-0.035em] text-ink"
      >
        <Words text="We replace the spreadsheets, inboxes and copy-paste your team fights every day" />{" "}
        <span className="text-ink/40 dark:text-ink/50">
          <Words text="with one system that is simple to run and yours to keep." />
        </span>
      </p>
    </section>
  );
}
