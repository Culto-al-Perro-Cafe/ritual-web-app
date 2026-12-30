export type BrewInput = { field: "coffee" | "water"; value: string };

export function calculateBrew(input: BrewInput, ratio: number) {
  const grams = Number(input.value);
  const validRatio = Number.isFinite(ratio) && ratio >= 10 && ratio <= 20;
  const validAmount = Number.isFinite(grams) && grams > 0;
  const coffeeFirst = input.field === "coffee";
  const derived = coffeeFirst ? grams * ratio : grams / ratio;
  const valid =
    validRatio && validAmount && Number.isFinite(derived) && derived > 0;
  // Keep the user's exact value. Only format the computed field.
  const result = valid
    ? derived < 0.1
      ? String(Number(derived.toPrecision(2)))
      : derived.toFixed(1)
    : "";
  return {
    coffee: coffeeFirst ? input.value : result,
    water: coffeeFirst ? result : input.value,
    validRatio,
    amountError: !validAmount || (validRatio && !valid),
    valid,
  };
}

export function scalePour(pour: number, originalTotal: number, target: string) {
  if (pour === originalTotal) return target;
  const grams = (pour / originalTotal) * Number(target);
  return String(Number(grams < 1 ? grams.toPrecision(2) : grams.toFixed(1)));
}

export function parseBrewLink(search: string) {
  const params = new URLSearchParams(search);
  const method = params.get("method");
  const field = params.get("field") === "water" ? "water" : "coffee";
  const value = params.get(field) ?? "";
  const input: BrewInput = { field, value };
  const ratio =
    Number(params.get("ratio")) ||
    Number(params.get("water")) / Number(params.get("coffee"));
  const result = calculateBrew(input, ratio);
  if (!method || !result.valid || !/^\d*\.?\d+(e[+-]?\d+)?$/i.test(value))
    return null;
  const capacity = Number(params.get("capacity"));
  return {
    method,
    input,
    ratio,
    capacity:
      Number.isFinite(capacity) && capacity >= 1 ? String(capacity) : "",
    ...result,
  };
}

export const aeroRatio = 230 / 15;

export function batchPlan(coffee: string, water: string, capacity: number) {
  const count = Math.max(1, Math.ceil(Number(water) / capacity));
  // Round down so even a full batch never exceeds the stated limit.
  const portion = (amount: string) =>
    count === 1
      ? amount
      : String(Math.floor((Number(amount) / count) * 100) / 100);
  return { count, coffee: portion(coffee), water: portion(water) };
}
