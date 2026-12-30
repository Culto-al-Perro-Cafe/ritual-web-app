import { calculatorHref } from "../pages/brewSteps";
import { useBrewSuffix } from "../lib/useBrewLink";
import { posthog } from "../lib/posthog";

export default function Footer({
  en,
  alternate,
  path,
}: {
  en: boolean;
  alternate: string;
  path: string;
}) {
  const suffix = useBrewSuffix();
  const groups = en
    ? [
        {
          title: "Brewing guides",
          links: [
            ["/recipes/v60", "V60"],
            ["/recipes/french-press", "French press"],
            ["/recipes/aeropress-recipe", "AeroPress"],
            ["/guides/ratios", "Ratios and grind"],
          ],
        },
        {
          title: "Explore",
          links: [
            ["/coffee-brewing-app", "The app"],
            ["/coffee-to-water-ratio-calculator", "Calculator"],
            ["/en/blog", "Recipes & guides"],
          ],
        },
        {
          title: "Support",
          links: [
            ["/en/contact", "Contact"],
            ["/en/privacy", "Privacy"],
          ],
        },
      ]
    : [
        {
          title: "Guías de café",
          links: [
            ["/recetas/v60", "V60"],
            ["/recetas/prensa-francesa", "Prensa francesa"],
            ["/recetas/aeropress", "AeroPress"],
            ["/guias/proporciones-molienda", "Proporciones y molienda"],
          ],
        },
        {
          title: "Explora",
          links: [
            ["/es/app-para-preparar-cafe", "La app"],
            ["/calculadora-cafe-agua", "Calculadora"],
            ["/blog", "Recetas y guías"],
          ],
        },
        {
          title: "Ayuda",
          links: [
            ["/contact", "Contacto"],
            ["/privacidad", "Privacidad"],
          ],
        },
      ];
  return (
    <footer>
      <div className="footer-brand">
        <a className="wordmark" href={en ? "/en" : "/"}>
          <span>Ritual</span> Café
        </a>
        <a
          href="https://perro.cafe"
          onClick={() =>
            posthog.capture("header store clicked", { location: "footer" })
          }
        >
          {en ? "Coffee shop" : "Tienda de café"}
        </a>
        <small>© 2026 Culto al Perro Café</small>
      </div>
      {groups.map((group) => (
        <nav key={group.title} aria-label={group.title}>
          <h2>{group.title}</h2>
          {group.links.map(([url, label]) => (
            <a key={url} href={calculatorHref(url, path, suffix)}>
              {label}
            </a>
          ))}
        </nav>
      ))}
      <a
        className="footer-language"
        href={alternate + suffix}
        lang={en ? "es" : "en"}
      >
        {en ? "Español" : "English"}
      </a>
    </footer>
  );
}
