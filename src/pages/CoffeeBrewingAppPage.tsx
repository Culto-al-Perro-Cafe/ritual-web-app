import { FiChevronDown, FiClock } from "react-icons/fi";
import Stores from "../components/Stores";
import {
  coffeeBrewingAppContent,
  type CoffeeBrewingAppLocale,
} from "../seo/coffeeBrewingApp";

export default function CoffeeBrewingAppPage({
  locale = "en",
}: {
  locale?: CoffeeBrewingAppLocale;
}) {
  const en = locale === "en";
  const { hero, recipe, pours, journal, groups, faqTitle } =
    coffeeBrewingAppContent[locale];
  return (
    <article className="app-guide">
      <section className="app-intro">
        <div>
          <h1 className="font-h1">{hero.h1}</h1>
          <p>{hero.subheadline}</p>
          <Stores en={en} primary qr />
        </div>
        <section className="sample-brew">
          <h2>
            {recipe} <FiClock aria-hidden />
          </h2>
          <p>
            {en ? "15 g coffee · 240 g water" : "15 g de café · 240 g de agua"}
          </p>
          <h3>
            {en
              ? "At each cue, pour to this weight"
              : "Con cada aviso, vierte hasta este peso"}
          </h3>
          <ol>
            {pours.map(([time, grams, action]) => (
              <li key={grams}>
                <strong>
                  <span>{time}</span>
                  {grams}
                </strong>
                {action}
              </li>
            ))}
          </ol>
          <a href="#coffee-brew-journal" className="underline">
            {en ? "See the journal entry" : "Ver la nota en el diario"}
          </a>
        </section>
      </section>
      <section id="coffee-brew-journal" className="journal-entry">
        <div>
          <h2>{journal.title}</h2>
          <p>
            {en
              ? "Save this brew as a favorite with its timing, amounts and notes."
              : "Guarda esta preparación como favorita con sus tiempos, cantidades y notas."}
          </p>
        </div>
        <div>
          <h3>{recipe} · 1:16</h3>
          <p>{journal.note}</p>
          <p>
            <strong>{en ? "Next time" : "Próxima taza"}</strong> ·{" "}
            {journal.next}
          </p>
        </div>
      </section>
      <section className="app-questions">
        <h2>{faqTitle}</h2>
        {groups.map((group) => (
          <div key={group.topic}>
            <h3>{group.topic}</h3>
            {group.questions.map(({ question, answer }) => (
              <details key={question}>
                <summary>
                  {question}
                  <FiChevronDown aria-hidden />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        ))}
      </section>
      <section className="app-end">
        <h2>{en ? "Download Ritual Café" : "Descarga Ritual Café"}</h2>
        <Stores en={en} />
      </section>
    </article>
  );
}
