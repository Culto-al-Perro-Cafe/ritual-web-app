import BatchSize from "./BatchSize";
import { planFor } from "../pages/brewSteps";
import { useRememberBrew, useBrewLink, ratioText } from "../lib/useBrewLink";
import { portionSummary, calculateBrew, type BrewInput } from "../lib/brew";
import { FiCopy, FiCheck } from "react-icons/fi";
import { useRef, useState, useEffect } from "react";
import { posthog } from "../lib/posthog";
import type { CoffeeRatioCalculatorContent } from "../seo/coffeeRatioCalculator";

type CoffeeRatioCalculatorProps = {
  content: CoffeeRatioCalculatorContent;
};

function CopyRecipe({ summary, en }: { summary: string; en: boolean }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }
  return (
    <>
      <button type="button" className="copy-recipe" onClick={copy}>
        {status === "copied" ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />}
        {en ? "Copy recipe" : "Copiar receta"}
      </button>
      <span role="status" className="copy-status">
        {status === "copied" ? (en ? "Copied" : "Receta copiada") : ""}
      </span>
      {status === "manual" && (
        <label className="block">
          {en
            ? "Select and copy the recipe below."
            : "Selecciona y copia la receta de abajo."}
          <textarea
            readOnly
            className="w-full"
            value={summary}
            onFocus={(event) => event.target.select()}
          />
        </label>
      )}
    </>
  );
}

export default function CoffeeRatioCalculator({
  content,
}: CoffeeRatioCalculatorProps) {
  const link = useBrewLink();
  const initial = content.methods.some((m) => m.id === link?.method)
    ? link
    : null;
  const en = content.lang === "en";
  const defaultMethod =
    content.methods.find((m) => m.id === initial?.method) ?? content.methods[0];
  const [methodId, setMethodId] = useState(defaultMethod.id);
  const [input, setInput] = useState<BrewInput>(
    initial?.input ?? {
      field: "coffee",
      value: "15.0",
    },
  );
  const [ratio, setRatio] = useState(
    String(initial?.ratio ?? defaultMethod.ratio),
  );

  const { coffee, water, validRatio, amountError, valid } = calculateBrew(
    input,
    Number(ratio),
  );
  const activeMethod =
    content.methods.find((method) => method.id === methodId) ?? defaultMethod;
  const [capacity, setCapacity] = useState(initial?.capacity ?? "");
  const plan = planFor(activeMethod.recipePath, coffee, water, capacity);
  const preferences = useRef(
    new Map<string, { ratio: string; capacity: string }>(),
  );
  useEffect(() => {
    if (!validRatio || !plan.valid) return;
    const settings = { ratio, capacity };
    preferences.current.set(methodId, settings);
    try {
      sessionStorage.setItem("brew:" + methodId, JSON.stringify(settings));
    } catch {
      // The in-memory preferences still work when browser storage is disabled.
    }
  }, [methodId, ratio, capacity, validRatio, plan.valid]);

  const query =
    valid && plan.valid
      ? new URLSearchParams({
          method: methodId,
          coffee,
          water,
          field: input.field,
          ratio,
          ...(capacity ? { capacity } : {}),
        }).toString()
      : "";
  useRememberBrew(query);
  const labels = content.calculator;
  const summary = valid
    ? [
        activeMethod.label,
        coffee + " g " + labels.coffeeLabel.toLowerCase(),
        water + " g " + labels.waterLabel.toLowerCase(),
        "1:" + ratioText(Number(ratio)),
      ].join(" · ")
    : "";
  const copiedRecipe =
    plan.count > 1
      ? [
          summary,
          ...plan.groups.map((group) => portionSummary(group, en)),
        ].join("\n")
      : summary;
  const [announcement, setAnnouncement] = useState(summary);
  useEffect(() => {
    const timer = window.setTimeout(() => setAnnouncement(summary), 400);
    return () => window.clearTimeout(timer);
  }, [summary]);

  function selectMethod(method: typeof defaultMethod) {
    if (method.id === methodId) return;
    let saved = preferences.current.get(method.id);
    if (!saved) {
      try {
        const entry = JSON.parse(
          sessionStorage.getItem("brew:" + method.id) ?? "null",
        );
        if (
          typeof entry?.ratio === "string" &&
          typeof entry.capacity === "string" &&
          Number(entry.ratio) >= 10 &&
          Number(entry.ratio) <= 20
        )
          saved = entry;
      } catch {
        // Use the published recipe if no saved settings can be read.
      }
    }
    const nextRatio = saved?.ratio ?? String(method.ratio);
    setCapacity(saved?.capacity ?? "");
    setMethodId(method.id);
    setRatio(nextRatio);
    const next = calculateBrew(input, Number(nextRatio));
    posthog.capture("calculator_method_selected", {
      locale: content.lang,
      method: method.id,
      ratio: Number(nextRatio),
      coffee_grams: next.valid ? Number(next.coffee) : 0,
      water_grams: next.valid ? Number(next.water) : 0,
    });
  }

  const handleCtaClick = () => {
    posthog.capture("calculator_app_cta_clicked", {
      locale: content.lang,
      method: activeMethod.id,
      ratio: validRatio ? Number(ratio) : 0,
      coffee_grams: valid ? Number(coffee) : 0,
      water_grams: valid ? Number(water) : 0,
    });
  };

  return (
    <section
      className="calculator bg-brand-sand border-3 border-ink shadow-hard p-4 sm:p-6"
      aria-label={content.hero.title}
    >
      <div className="bg-brand-white border-2 border-ink p-4 sm:p-5 space-y-4">
        <fieldset>
          <legend className="font-label-bold text-label-bold uppercase text-brand-roast mb-3">
            {content.calculator.methodLabel}
          </legend>
          <div className="grid grid-cols-3 border-2 border-ink">
            {content.methods.map((method) => {
              const isSelected = method.id === methodId;

              return (
                <button
                  className={`min-h-14 px-2 border-r-2 last:border-r-0 border-ink font-label-bold text-label-bold uppercase transition-colors focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand-origin ${
                    isSelected
                      ? "bg-brand-roast text-white"
                      : "bg-brand-ivory text-ink hover:bg-brand-sand"
                  }`}
                  key={method.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => selectMethod(method)}
                >
                  {method.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {(["coffee", "water"] as const).map((field) => {
            const error = amountError && input.field === field;
            const name =
              field === "coffee" ? labels.coffeeLabel : labels.waterLabel;
            return (
              <label key={field} className="space-y-2">
                <span className="font-label-bold text-label-bold text-ink">
                  {name}
                </span>
                <span className="flex border-2 border-ink bg-brand-ivory">
                  <input
                    type="number"
                    inputMode="decimal"
                    step="any"
                    min="0"
                    aria-label={name}
                    aria-invalid={error}
                    aria-describedby={error ? "amount-error" : undefined}
                    className="min-w-0 w-full border-0 bg-transparent px-4 py-2 font-h3 text-[30px] leading-none text-ink focus:ring-0"
                    value={field === "coffee" ? coffee : water}
                    onChange={(event) =>
                      setInput({ field, value: event.target.value })
                    }
                  />
                  <span className="border-l-2 border-ink px-4 py-2 font-h3 text-[28px] text-ink">
                    g
                  </span>
                </span>
                {error && (
                  <span
                    id="amount-error"
                    role="alert"
                    className="block text-red-700"
                  >
                    {labels.amountError}
                  </span>
                )}
              </label>
            );
          })}
        </div>

        <label className="block border-y-2 border-ink py-3 text-center">
          <span className="block font-label-bold text-label-bold uppercase text-brand-roast mb-2">
            {content.calculator.ratioLabel}
          </span>
          <span className="flex max-w-xs mx-auto border-2 border-ink bg-brand-ivory">
            <span className="px-4 py-2 font-h3 text-[30px] leading-none text-brand-origin">
              1:
            </span>
            <input
              aria-describedby={validRatio ? "ratio-hint" : "ratio-error"}
              aria-invalid={!validRatio}
              className="min-w-0 w-full border-0 bg-transparent px-2 py-2 font-h3 text-[30px] leading-none text-ink focus:ring-0"
              inputMode="decimal"
              min={10}
              max={20}
              onChange={(event) => setRatio(event.target.value)}
              step="any"
              type="number"
              value={
                ratio === String(activeMethod.ratio) ||
                (initial && ratio === String(initial.ratio))
                  ? ratioText(Number(ratio))
                  : ratio
              }
            />
          </span>
          <span
            id="ratio-hint"
            className="block mt-2 font-body-md text-sm text-ink"
          >
            {validRatio &&
              (en
                ? ratioText(Number(ratio)) + " g of water per gram of coffee. "
                : ratioText(Number(ratio)) + " g de agua por gramo de café. ")}
            {content.calculator.ratioHint}
          </span>
          {!validRatio ? (
            <span
              id="ratio-error"
              role="alert"
              className="block mt-2 font-body-md text-sm text-red-700"
            >
              {content.calculator.ratioError}
            </span>
          ) : null}
        </label>

        <button
          type="button"
          className="reset-ratio underline"
          onClick={() => setRatio(String(activeMethod.ratio))}
        >
          {en ? "Reset ratio to " : "Restablecer proporción a "}1:
          {ratioText(activeMethod.ratio)}
        </button>
        <div className="space-y-3">
          <span role="status" aria-atomic="true" className="sr-only">
            {announcement === summary ? announcement : ""}
          </span>
          {valid && (
            <>
              <h2 className="font-h3 text-h3 text-ink">{labels.resultTitle}</h2>
              <p className="font-body-lg text-body-lg text-ink">{summary}</p>
              <BatchSize
                en={en}
                plan={plan}
                value={capacity}
                onChange={setCapacity}
              />
              {plan.valid && (
                <>
                  <a
                    className="timed-link underline"
                    href={activeMethod.recipePath + "?" + query + "#steps"}
                  >
                    {en ? "View timed steps" : "Ver pasos con tiempos"}
                  </a>
                  <CopyRecipe
                    key={copiedRecipe}
                    summary={copiedRecipe}
                    en={content.lang === "en"}
                  />
                </>
              )}
            </>
          )}
          <a className="timed-link underline" href={en ? "/en/blog" : "/blog"}>
            {en ? "All recipes & guides" : "Todas las recetas y guías"}
          </a>
          <p className="font-body-md text-body-md leading-7 text-ink">
            {content.calculator.resultBody}
          </p>
          <a
            className="inline-block w-full bg-brand-roast text-white border-2 border-ink px-5 py-4 text-center font-label-bold text-label-bold uppercase shadow-hard active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all no-underline focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand-origin"
            href={content.lang === "en" ? "/en#download" : "/#download"}
            onClick={handleCtaClick}
          >
            {content.calculator.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
