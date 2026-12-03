import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { stegaClean } from "next-sanity";
import type { LegalContent } from "@/sanity/content/types";

const components: PortableTextComponents = {
  hardBreak: () => <br />,
  block: {
    address: ({ children }) => <address>{children}</address>,
    hours: ({ children }) => <p className="impressum-details">{children}</p>,
  },
  marks: {
    link: ({ value, children }) => {
      const href = stegaClean(value?.href);
      if (typeof href !== "string" || !/^(?:https?:|mailto:|tel:|\/(?!\/)|#)/i.test(href)) return <>{children}</>;
      return <a href={href} target={value?.newTab ? "_blank" : undefined} rel={value?.newTab ? "noreferrer" : undefined}>{children}</a>;
    },
  },
};

export function LegalPage({ content, type }: { content: LegalContent; type: "impressum" | "datenschutz" }) {
  const hasColumns = type === "impressum";
  return (
    <main>
      <div className={`${type}-page`}>
        <header className={`${type}-hero content-wrap`}>
          <div className={hasColumns ? "impressum-hero-copy" : undefined}>
            <h1>{content.title}</h1>
            <p>{content.intro}</p>
          </div>
        </header>
        <article className={`${type}-content content-wrap`}>
          {content.sections?.map((section) => (
            <section
              id={hasColumns ? `impressum-${section._key}` : section._key}
              className={hasColumns ? `impressum-block impressum-${section._key}` : "datenschutz-section"}
              key={section._key}
            >
              {hasColumns && <div><h2>{section.title}</h2></div>}
              <div className={hasColumns ? "impressum-details" : undefined}>
                {!hasColumns && <h2>{section.title}</h2>}
                <PortableText value={section.body ?? []} components={components} />
              </div>
            </section>
          ))}
          {content.updated && <p className="datenschutz-updated">{content.updated}</p>}
        </article>
      </div>
    </main>
  );
}
