import { posthog } from "../lib/posthog";
export default function Footer({
  en,
  alternate,
}: {
  en: boolean;
  alternate: string;
}) {
  const links = en
    ? [
        ["/coffee-brewing-app", "The app"],
        ["/recipes/v60", "V60 recipe"],
        ["/recipes/french-press", "French press"],
        ["/guides/ratios", "Ratios"],
        ["/coffee-to-water-ratio-calculator", "Calculator"],
        ["/en/contact", "Contact"],
        ["/en/blog", "Blog"],
        ["/en/privacy", "Privacy"],
      ]
    : [
        ["/es/app-para-preparar-cafe", "La app"],
        ["/recetas/v60", "Receta V60"],
        ["/recetas/prensa-francesa", "Prensa francesa"],
        ["/guias/proporciones-molienda", "Proporciones"],
        ["/calculadora-cafe-agua", "Calculadora"],
        ["/contact", "Contacto"],
        ["/blog", "Blog"],
        ["/privacidad", "Privacidad"],
      ];
  return (
    <footer>
      <a className="wordmark" href={en ? "/en" : "/"}>
        <span>Ritual</span> Café
      </a>
      <nav>
        {links.map(([url, label]) => (
          <a key={url} href={url}>
            {label}
          </a>
        ))}
        <a href={alternate} lang={en ? "es" : "en"}>
          {en ? "Español" : "English"}
        </a>
      </nav>
      <a
        href="https://perro.cafe"
        onClick={() =>
          posthog.capture("header store clicked", { location: "footer" })
        }
      >
        © 2026 Culto al Perro Café
      </a>
    </footer>
  );
}
