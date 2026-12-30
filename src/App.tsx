import { useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { findRoute } from "./routes";

type AppProps = {
  path?: string;
};

function getCurrentPath() {
  if (typeof window === "undefined") {
    return "/";
  }

  return window.location.pathname.replace(/^\/(?:dist\/)?index\.html$/, "/");
}

function App({ path = getCurrentPath() }: AppProps) {
  useEffect(() => {
    const loading = document.getElementById("brew-loading");
    if (loading && !loading.hidden) {
      loading.hidden = true;
      if (location.hash === "#steps")
        document.getElementById("steps")?.scrollIntoView();
    }
  }, []);
  const page = findRoute(path);
  const en = page.lang === "en";
  const home = ["/", "/home", "/en"].includes(page.path);
  const alternate = new URL(
    page.alternateLanguages?.[en ? "es" : "en"] || (en ? "/" : "/en"),
    "https://ritual.perro.cafe",
  ).pathname;

  return (
    <>
      {!home && (
        <Header
          alternate={alternate}
          path={page.path}
          locale={page.lang === "en" ? "en" : "es"}
        />
      )}
      <main className={home ? "home flex-grow" : "inner flex-grow"}>
        {page.render()}
      </main>
      <Footer path={page.path} en={en} alternate={alternate} />
    </>
  );
}

export default App;
