import { useState } from "react";
import BatchSize from "../components/BatchSize";
import { portionLabel, scalePour } from "../lib/brew";
import { useBrewLink, useRememberBrew, ratioText } from "../lib/useBrewLink";
import { brewSteps, planFor } from "./brewSteps";
import { getAuthor, type AuthorId } from "../seo/authors";
import ArticleHelpfulFeedback from "../components/ArticleHelpfulFeedback";

type Detail = {
  label: string;
  value: string;
};

type Section = {
  title: string;
  body: string[];
};

export type SeoArticle = {
  path: string;
  kicker: string;
  title: string;
  description: string;
  intro: string;
  datePublished: string;
  dateModified: string;
  authorId: AuthorId;
  keywords?: string[];
  image?: string;
  bylinePrefix?: string;
  details: Detail[];
  sections: Section[];
  ctaTitle: string;
  ctaBody: string;
  ctaLabel?: string;
  relatedCalculator?: {
    body: string;
    href: string;
    label: string;
  };
};

type SeoArticlePageProps = {
  article: SeoArticle;
};

export default function SeoArticlePage({ article }: SeoArticlePageProps) {
  const author = getAuthor(article.authorId);
  const locale = !/^\/(recetas|guias)\//.test(article.path) ? "en" : "es";

  const en = locale === "en";
  const brew = brewSteps[article.path];
  const link = useBrewLink();
  const scaled = link && link.method === brew?.method ? link : null;
  const total = brew?.steps[brew.steps.length - 1][1] ?? 0;
  const [changedCapacity, setChangedCapacity] = useState(false);
  const [capacity, setCapacity] = useState(scaled?.capacity ?? "");
  const plan = brew
    ? planFor(
        article.path,
        scaled?.coffee ?? String(brew.coffee),
        scaled?.water ?? String(total),
        capacity,
      )
    : null;
  const query =
    brew && plan?.valid
      ? new URLSearchParams({
          method: brew.method,
          ...(capacity ? { capacity } : {}),
          coffee: String(scaled?.coffee ?? brew.coffee),
          water: String(scaled?.water ?? total),
          ...(scaled
            ? { ratio: String(scaled.ratio), field: scaled.input.field }
            : {}),
        })
      : null;
  useRememberBrew((scaled || changedCapacity) && query ? query.toString() : "");
  const sections = article.sections.map((section) => (
    <section className="space-y-4" key={section.title}>
      <h2 className="font-h2 text-h2 leading-tight text-ink">
        {section.title}
      </h2>
      <div className="space-y-4">
        {section.body.map((paragraph) => (
          <p
            className="font-body-md text-body-md text-ink leading-8"
            key={paragraph}
          >
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  ));
  return (
    <article className="reading max-w-5xl mx-auto px-6 py-xl space-y-8">
      <header className="border-b-3 border-ink pb-10 space-y-5">
        <h1 className="font-h1 text-[44px] md:text-[64px] leading-none uppercase text-ink">
          {article.title}
        </h1>
        <p className="font-body-lg text-body-lg text-ink max-w-3xl">
          {scaled
            ? en
              ? "Your brew uses " +
                scaled.coffee +
                " g of coffee and " +
                scaled.water +
                " g of water in total."
              : "Tu preparación lleva " +
                scaled.coffee +
                " g de café y " +
                scaled.water +
                " g de agua en total."
            : article.intro}
        </p>
        <p className="font-label-bold text-label-bold uppercase text-ink">
          {article.bylinePrefix ?? "Por"}{" "}
          <a
            className="text-brand-roast underline"
            href={
              locale === "en"
                ? "/en/authors/jose-salcido"
                : new URL(author.url).pathname
            }
          >
            {author.name}
          </a>
        </p>
      </header>

      <div className="space-y-4">
        <dl className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {article.details.map((detail) => (
            <div className="p-4" key={detail.label}>
              <dt className="font-label-bold text-label-bold uppercase text-brand-roast">
                {detail.label}
              </dt>
              <dd className="font-h3 text-h3 text-ink mt-2">
                {scaled && detail.label === "Ratio"
                  ? "1:" + ratioText(scaled.ratio)
                  : detail.value}
              </dd>
            </div>
          ))}
        </dl>

        <nav
          className="guide-links"
          aria-label={en ? "Brewing tools" : "Herramientas de preparación"}
        >
          {brew && (
            <a href="#steps" className="underline">
              {en ? "Jump to timed steps" : "Ir a los pasos con tiempos"}
            </a>
          )}
          {article.relatedCalculator && (!plan || plan.valid) && (
            <a
              href={article.relatedCalculator.href + (query ? "?" + query : "")}
              className="underline"
            >
              {article.relatedCalculator.label}
            </a>
          )}
        </nav>
      </div>
      {brew && plan && (
        <section id="steps" tabIndex={-1}>
          <h2 className="font-h2 text-h2">
            {!plan.valid
              ? en
                ? "Check batch size"
                : "Revisa el tamaño de tanda"
              : plan.count > 1
                ? en
                  ? "Brew in " + plan.count + " batches"
                  : "Prepara en " + plan.count + " tandas"
                : en
                  ? "Brew with " + plan.groups[0].coffee + " g of coffee"
                  : "Prepara con " + plan.groups[0].coffee + " g de café"}
          </h2>
          <BatchSize
            en={en}
            plan={plan}
            value={capacity}
            onChange={(value) => {
              setChangedCapacity(true);
              setCapacity(value);
            }}
          />
          {plan.valid && (
            <>
              {brew.method !== "v60" && (
                <p>
                  <strong>{en ? "Before starting" : "Antes de empezar"}</strong>{" "}
                  ·{" "}
                  {brew.method === "aeropress"
                    ? en
                      ? "Heat water to 92–94 °C. Fit the paper filter, stand the AeroPress on a sturdy mug, add medium-fine grounds and zero the scale."
                      : "Calienta el agua a 92–94 °C. Coloca el filtro de papel y apoya la AeroPress sobre una taza resistente. Añade café de molienda media fina y pon la báscula en cero."
                    : en
                      ? "Heat water to 92–95 °C. Remove the plunger, add coarse grounds to the press and zero the scale."
                      : "Calienta el agua a 92–95 °C. Retira el émbolo, añade café de molienda gruesa a la prensa y pon la báscula en cero."}
                </p>
              )}
              {brew.method === "v60" && (
                <p>
                  <strong>{en ? "Before starting" : "Antes de empezar"}</strong>{" "}
                  ·{" "}
                  {en
                    ? "Heat water to 92–96 °C. Rinse the filter, discard the rinse water, add the grounds and zero the scale."
                    : "Calienta el agua a 92–96 °C. Enjuaga el filtro, desecha el agua del enjuague, agrega el café y pon la báscula en cero."}
                </p>
              )}
              <p>
                {en
                  ? "Keep the scale running. Each weight includes the water already poured."
                  : "No reinicies la báscula. Cada peso incluye el agua que ya vertiste."}
              </p>
              {plan.groups.map((group) => (
                <table className="steps-table" key={group.from}>
                  <caption
                    className={
                      plan.count > 1 ? "text-left font-bold" : "sr-only"
                    }
                  >
                    {plan.count > 1
                      ? portionLabel(group, en) +
                        " · " +
                        group.coffee +
                        (en ? " g coffee" : " g de café")
                      : en
                        ? "Timed brewing steps"
                        : "Pasos y tiempos de preparación"}
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">{en ? "Time" : "Tiempo"}</th>
                      <th scope="col">{en ? "Total water" : "Agua total"}</th>
                      <th scope="col">{en ? "Action" : "Acción"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {brew.steps.map(([time, water, esAction, enAction], i) => (
                      <tr key={time}>
                        <th scope="row">{i + 1}</th>
                        <td>{time}</td>
                        <td>{scalePour(water, total, group.water)} g</td>
                        <td>{en ? enAction : esAction}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ))}{" "}
            </>
          )}
        </section>
      )}
      <div className="guide-prose space-y-10">
        {scaled || (plan && (plan.count > 1 || !plan.valid)) ? (
          <details>
            <summary>
              {en ? "See the original recipe" : "Ver receta original"} ·{" "}
              {brew?.coffee} g / {total} g
            </summary>
            <div className="space-y-10">{sections}</div>
          </details>
        ) : (
          sections
        )}
      </div>

      <ArticleHelpfulFeedback
        articlePath={article.path}
        articleTitle={article.title}
        locale={locale}
      />

      <aside className="bg-brand-sand border-2 border-ink shadow-hard p-6 md:p-8 space-y-3">
        <h2 className="font-h3 text-h3 text-ink">{article.ctaTitle}</h2>
        <p className="font-body-md text-body-md text-ink leading-8">
          {article.ctaBody}
        </p>
        <a
          className="inline-block bg-brand-roast text-white border-2 border-ink px-5 py-3 font-label-bold text-label-bold shadow-hard active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all uppercase"
          href={locale === "en" ? "/en#download" : "/#download"}
        >
          {article.ctaLabel ?? "Descargar Ritual Cafe"}
        </a>
      </aside>
    </article>
  );
}
