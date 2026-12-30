import { AUTHORS } from "../seo/authors";

const author = AUTHORS.joseSalcido;

export default function AuthorProfilePage({ en = false }) {
  return (
    <article className="max-w-5xl mx-auto px-6 py-xl space-y-12">
      <header className="border-b-3 border-ink pb-10 space-y-5">
        <p className="font-label-bold text-label-bold uppercase text-brand-roast">
          {en ? "Author" : "Autor"}{" "}
        </p>
        <h1 className="font-h1 text-[44px] md:text-[64px] leading-none uppercase text-ink">
          {author.name}
        </h1>
        <p className="font-body-lg text-body-lg text-ink max-w-3xl">
          {en
            ? "CEO of Culto al Perro Café and author of the Ritual Café brewing guides."
            : "CEO de Culto al Perro Café y autor de guías de preparación para Ritual Café."}
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-lg items-start">
        <div className="bg-brand-white border-2 border-ink shadow-hard p-5">
          <p className="font-label-bold text-label-bold uppercase text-brand-roast">
            {en ? "Brewing guides" : "Guías de preparación"}
          </p>
          <nav
            className="author-guides"
            aria-label={en ? "Jose’s guides" : "Guías de Jose"}
          >
            <a href={en ? "/recipes/v60" : "/recetas/v60"}>V60</a>
            <a href={en ? "/recipes/aeropress-recipe" : "/recetas/aeropress"}>
              AeroPress
            </a>
            <a href={en ? "/recipes/french-press" : "/recetas/prensa-francesa"}>
              {en ? "French press" : "Prensa francesa"}
            </a>
            <a href={en ? "/guides/ratios" : "/guias/proporciones-molienda"}>
              {en ? "Ratios and grind" : "Proporciones y molienda"}
            </a>
          </nav>
        </div>

        <div className="space-y-4">
          <h2 className="font-h2 text-h2 leading-tight text-ink">
            {en ? "About Jose" : "Sobre Jose"}
          </h2>
          <p className="font-body-md text-body-md text-ink leading-8">
            {en ? (
              "Jose writes about recipes, ratios, grind size and repeatable brewing routines."
            ) : (
              <>
                Jose escribe sobre recetas, proporciones, molienda y rutinas de
                preparación para ayudar a que el café diario sea más claro,
                repetible y fácil de disfrutar.
              </>
            )}
          </p>
          <a
            className="inline-block bg-brand-roast text-white border-2 border-ink px-5 py-3 font-label-bold text-label-bold shadow-hard active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all uppercase"
            href={author.worksFor?.url}
          >
            {en ? "Visit Culto al Perro Café" : "Visitar Culto al Perro Café"}
          </a>
        </div>
      </section>
    </article>
  );
}
