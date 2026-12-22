import CookieSettings from "@/components/consent/CookieSettings";
import EmailLink from "@/components/site/EmailLink";
import { ArrowSwap, Section } from "@/components/site/ui";
import { EMAIL } from "@/content/legal";
import PageHero from "./PageHero";

/** Text with the email token turned into the link that hides from harvesters. */
function Text({ children }) {
  const parts = String(children).split(EMAIL);
  return parts.map((part, i) => (
    <span key={i}>
      {i > 0 && <EmailLink className="link-line text-ink" />}
      {part}
    </span>
  ));
}

function Paragraphs({ items }) {
  return items.map((p) => (
    <p key={p}>
      <Text>{p}</Text>
    </p>
  ));
}

/** A table on large screens, a list of cards on phones: no sideways scrolling. */
function Table({ head, rows }) {
  return (
    <div className="mt-6 overflow-hidden rounded-3xl bg-paper">
      <table className="w-full border-collapse text-left text-[15px] leading-relaxed max-md:block">
        <thead className="max-md:sr-only">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-6 pb-3 pt-5 font-normal text-muted">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="max-md:block">
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-line max-md:block max-md:px-5 max-md:py-5 max-md:first:border-t-0">
              {row.map((cell, i) => (
                <td key={head[i]} className={i === 0 ? "px-6 py-4 align-top text-ink max-md:block max-md:p-0 max-md:text-[16px]" : "px-6 py-4 align-top text-ink-soft max-md:mt-2 max-md:block max-md:p-0"}>
                  {i > 0 && <span className="block text-[13px] text-muted md:hidden">{head[i]}</span>}
                  <Text>{cell}</Text>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * The policy pages: the short version first for people in a hurry, then the
 * full text with its contents held beside it.
 */
export default function LegalDoc({ title, doc, ground = "ink", sprite = "lock" }) {
  return (
    <>
      <PageHero ground={ground} sprite={sprite} crumbs={[{ label: title }]} lead={title} intro={doc.intro} short>
        <span className="rounded-full bg-white px-4 py-2.5 text-[14px] leading-none text-[#0b0c10]">
          In force since <time dateTime={doc.updated.iso}>{doc.updated.text}</time>
        </span>
        {doc.settings && (
          <CookieSettings className="group inline-flex items-center gap-3 rounded-full bg-accent px-4 py-2.5 text-[14px] leading-none text-[#0b0c10]">
            Change my cookie choice
          </CookieSettings>
        )}
      </PageHero>

      {doc.summary && (
        <div className="edge py-1.5 md:py-2.5">
          <ul className="grid gap-3 md:gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {doc.summary.map(([t, c]) => (
              <li key={t} className="rounded-[1.75rem] bg-paper p-6 md:rounded-4xl md:p-7">
                <h2 className="font-display text-[1.35rem] leading-[1.12] tracking-[-0.03em]">{t}</h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft">
                  <Text>{c}</Text>
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Section className="pb-14 md:pb-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
          <nav aria-label="Contents" className="lg:sticky lg:top-24 lg:max-h-[calc(100svh-7rem)] lg:self-start lg:overflow-y-auto" data-lenis-prevent>
            <p className="text-[14px] text-muted">Contents</p>
            <ol className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-1">
              {doc.sections.map((s, i) => (
                <li key={s.h}>
                  <a href={`#sec-${i + 1}`} className="flex gap-4 text-[15px] leading-snug text-ink-soft transition-colors duration-300 hover:text-ink">
                    <span className="w-5 shrink-0 text-muted">{i + 1}</span>
                    <span>{s.h}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="max-w-[52rem] space-y-14 lg:space-y-16">
            {doc.sections.map((s, i) => (
              <section key={s.h} id={`sec-${i + 1}`} className="scroll-mt-28">
                <h2 className="flex gap-4 font-display text-[clamp(1.5rem,2.2vw,2.5rem)] leading-[1.08] tracking-[-0.035em]">
                  <span className="text-accent">{i + 1}.</span>
                  <span>{s.h}</span>
                </h2>
                <div className="prose-body mt-5 max-w-[44rem] text-[16.5px] leading-[1.7] text-ink-soft">{s.p && <Paragraphs items={s.p} />}</div>
                {s.list && (
                  <ul className="mt-5 max-w-[44rem] space-y-3 text-[16.5px] leading-relaxed text-ink-soft">
                    {s.list.map((item) => (
                      <li key={item} className="flex gap-4">
                        <ArrowSwap size={16} className="mt-1.5 text-accent" />
                        <span>
                          <Text>{item}</Text>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.table && <Table {...s.table} />}
                {s.after && (
                  <div className="prose-body mt-6 max-w-[44rem] text-[16.5px] leading-[1.7] text-ink-soft">
                    <Paragraphs items={s.after} />
                  </div>
                )}
              </section>
            ))}
          </article>
        </div>
      </Section>
    </>
  );
}
