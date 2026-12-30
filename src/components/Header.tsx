import { calculatorHref } from "../pages/brewSteps";
import { useBrewSuffix } from "../lib/useBrewLink";
import { useEffect, useRef } from "react";
import { FiMenu } from "react-icons/fi";
import { posthog } from "../lib/posthog";

export default function Header({
  path,
  locale,
  alternate,
}: {
  path: string;
  locale: "en" | "es";
  alternate?: string;
}) {
  const suffix = useBrewSuffix();
  const en = locale === "en";
  const home = en ? "/en" : "/";
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const closeOutside = (event: Event) => {
      const panel = menu.current;
      if (
        panel?.open &&
        event.target instanceof Node &&
        !panel.contains(event.target)
      ) {
        panel.open = false;
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);

  const isHome = path === home;
  const links = [
    [
      en ? "/coffee-to-water-ratio-calculator" : "/calculadora-cafe-agua",
      en ? "Calculator" : "Calculadora",
    ],
    [en ? "/en/blog" : "/blog", en ? "Recipes & guides" : "Recetas y guías"],
    [en ? "/en/contact" : "/contact", en ? "Contact" : "Contacto"],
  ];
  const items = links.map(([href, label]) => (
    <a
      key={href}
      href={calculatorHref(href, path, suffix)}
      aria-current={path === href ? "page" : undefined}
    >
      {label}
    </a>
  ));
  const language = (
    <a
      href={(alternate || (en ? "/" : "/en")) + suffix}
      lang={en ? "es" : "en"}
    >
      {en ? "ES" : "EN"}
    </a>
  );
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === "Escape" && menu.current?.open) {
          menu.current.open = false;
          menu.current.querySelector("summary")?.focus();
        }
      }}
    >
      <a className="wordmark" href={home}>
        <span>Ritual</span> Café
      </a>
      <nav>
        {items}
        {language}
      </nav>
      <a
        className="download"
        href={
          isHome
            ? en
              ? "/en/blog"
              : "/blog"
            : ["/coffee-brewing-app", "/es/app-para-preparar-cafe"].includes(
                  path,
                )
              ? "#download"
              : home + "#download"
        }
        onClick={() =>
          posthog.capture(
            isHome ? "header recipes clicked" : "header download clicked",
            { location: "header" },
          )
        }
      >
        {isHome
          ? en
            ? "Recipes"
            : "Recetas"
          : en
            ? "Download app"
            : "Descargar app"}
      </a>
      <details ref={menu}>
        <summary aria-label={en ? "Menu" : "Menú"}>
          <FiMenu />
        </summary>
        <nav>
          {items}
          {language}
        </nav>
      </details>
    </header>
  );
}
