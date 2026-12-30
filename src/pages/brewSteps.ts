import { batchPlan } from "../lib/brew";
type Step = [time: string, totalWater: number, es: string, en: string];
type Brew = { method: string; coffee: number; steps: Step[] };

const v60: Brew = {
  method: "v60",
  coffee: 20,
  steps: [
    [
      "0:00–0:15",
      50,
      "Moja todo el café y espera hasta el segundo 40.",
      "Wet all the grounds and wait until 0:40.",
    ],
    [
      "0:40–1:10",
      160,
      "Vierte en círculos pequeños en el centro.",
      "Pour in small circles near the center.",
    ],
    [
      "1:20–1:50",
      240,
      "Continúa sin mojar las paredes del filtro.",
      "Continue pouring away from the filter walls.",
    ],
    [
      "2:00–2:25",
      320,
      "Termina de verter y gira suavemente la jarra.",
      "Finish pouring and gently swirl the server.",
    ],
    [
      "2:45–3:15",
      320,
      "Deja que termine de filtrar y sirve.",
      "Let the water finish draining and serve.",
    ],
  ],
};
const press: Brew = {
  method: "frenchPress",
  coffee: 30,
  steps: [
    [
      "0:00",
      450,
      "Moja todo el café. Tapa sin bajar el émbolo.",
      "Wet all the grounds. Put the lid on with the plunger up.",
    ],
    [
      "4:00",
      450,
      "Rompe la capa superior, retira la espuma y deja reposar.",
      "Break the crust, skim off the foam and let the coffee settle.",
    ],
    [
      "8:00–10:00",
      450,
      "Baja el émbolo hasta la superficie y sirve despacio.",
      "Lower the mesh just to the surface and pour slowly.",
    ],
  ],
};
const aeropress: Brew = {
  method: "aeropress",
  coffee: 15,
  steps: [
    [
      "0:00–0:20",
      230,
      "Vierte toda el agua y moja el café por completo.",
      "Pour all the water and wet every ground.",
    ],
    [
      "0:20–1:30",
      230,
      "Revuelve cinco veces, coloca el émbolo y espera.",
      "Stir five times, insert the plunger just enough to seal and wait.",
    ],
    [
      "1:30–2:00",
      230,
      "Revuelve de nuevo. Presiona hasta oír el silbido.",
      "Stir once more. Press gently until you hear a hiss.",
    ],
  ],
};

export const brewSteps: Partial<Record<string, Brew>> = {
  "/recetas/v60": v60,
  "/recipes/v60": v60,
  "/recetas/prensa-francesa": press,
  "/recipes/french-press": press,
  "/recetas/aeropress": aeropress,
  "/recipes/aeropress-recipe": aeropress,
};

export function planFor(
  path: string,
  coffee: string,
  water: string,
  capacity: string,
) {
  const steps = brewSteps[path]!.steps;
  const base = steps[steps.length - 1][1];
  const pourOver = brewSteps[path]!.method === "v60";
  const valid =
    capacity === "" ||
    (/^\d+(?:\.\d?)?$/.test(capacity) &&
      Number.isFinite(Number(capacity)) &&
      Number(capacity) >= 1);
  const limit = capacity ? Number(capacity) : pourOver ? Infinity : base;
  const plan = batchPlan(coffee, water, valid ? Math.max(1, limit) : 0);
  return {
    ...plan,
    base,
    pourOver,
    tooSmall: valid && !plan.count,
    valid: valid && plan.count > 0,
  };
}

export function calculatorHref(href: string, path: string, suffix: string) {
  if (
    href !== "/coffee-to-water-ratio-calculator" &&
    href !== "/calculadora-cafe-agua"
  )
    return href;
  const query = suffix.split("#")[0];
  if (query) return href + query;
  const recipe = brewSteps[path];
  if (!recipe) return href;
  return (
    href +
    "?" +
    new URLSearchParams({
      method: recipe.method,
      coffee: String(recipe.coffee),
      water: String(recipe.steps[recipe.steps.length - 1][1]),
    })
  );
}
