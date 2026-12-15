import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import content from "./application-content.json";

/** Textes de l'application (copie de `mobile/lib/application-content.json` du dépôt
 * Hyllsinn/riversense-mobile, à recopier à chaque changement) : ces pages sont les adresses
 * publiques demandées par l'App Store et Google Play (audit du 15 décembre 2026). */
type Block = { heading?: boolean; text: string; url?: string };
type Section = { title: string; blocks: Block[] };
const sections = content as Section[];

function legalSections(titles: readonly string[]): Section[] {
  return titles.map((title) => {
    const section = sections.find((item) => item.title === title);
    if (!section) throw new Error(`Rubrique absente : ${title}`);
    return section;
  });
}

export function LegalPage({
  title,
  sections: titles,
}: {
  title: string;
  sections: readonly string[];
}) {
  return (
    <div className="rs-site">
      <main className="rs-panel rs-legal-page" aria-labelledby="legal-title">
        <Link className="rs-text-link" to="/">
          <ArrowLeft size={17} aria-hidden="true" /> Retour à River’Sense
        </Link>
        <h1 id="legal-title">{title}</h1>
        {legalSections(titles).map((section) => (
          <section key={section.title} className="rs-legal-section">
            {titles.length > 1 && <h2>{section.title}</h2>}
            {section.blocks.map((block, index) =>
              block.heading ? (
                <h3 key={index}>{block.text}</h3>
              ) : (
                <p key={index}>
                  {block.url ? (
                    <a className="rs-text-link" href={block.url} rel="noreferrer" target="_blank">
                      {block.text}
                    </a>
                  ) : (
                    block.text
                  )}
                </p>
              ),
            )}
          </section>
        ))}
        <Link className="rs-text-link" to="/" hash="assistance">
          Contacter l’assistance
        </Link>
      </main>
    </div>
  );
}
