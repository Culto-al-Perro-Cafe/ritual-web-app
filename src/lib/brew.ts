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

export type Portion = {
  from: number;
  to: number;
  coffee: string;
  water: string;
};

// Divide in tenths of a gram. The last batches get the spare tenths.
// Group identical portions so even very large requests take constant space.
export function batchPlan(coffee: string, water: string, capacity: number) {
  const limit = Math.floor(capacity * 10);
  const total = Math.ceil(Number(water) * 10);
  const excess = total / 10 - Number(water);
  const dose = Math.round(Number(coffee) * 10);
  const count = Math.max(1, Math.ceil(total / limit));
  const groups: Portion[] = [];
  if (
    limit < 10 ||
    !Number.isSafeInteger(total) ||
    !Number.isSafeInteger(dose) ||
    !Number.isSafeInteger(count) ||
    (count > 1 && dose < count)
  )
    return { count: 0, groups };
  const split = (units: number) => count - (units % count);
  const ends = [
    ...new Set([
      split(total),
      split(dose),
      count,
      ...(count > 1 && excess > 0 ? [count - 1] : []),
    ]),
  ].sort((a, b) => a - b);
  const amount = (units: number, end: number) =>
    String((Math.floor(units / count) + Number(end > split(units))) / 10);
  let from = 1;
  for (const to of ends) {
    groups.push({
      from,
      to,
      coffee: count === 1 ? coffee : amount(dose, to),
      water:
        count === 1
          ? water
          : to === count && excess > 0
            ? String(Number((Number(amount(total, to)) - excess).toFixed(8)))
            : amount(total, to),
    });
    from = to + 1;
  }
  return { count, groups };
}

export function portionLabel(group: Portion, en: boolean) {
  const { from, to } = group;
  return from === to
    ? (en ? "Batch " : "Tanda ") + from
    : (en ? "Batches " : "Tandas ") + from + "–" + to;
}

export function portionSummary(group: Portion, en: boolean) {
  return (
    portionLabel(group, en) +
    " · " +
    group.coffee +
    (en ? " g coffee + " : " g de café + ") +
    group.water +
    (en ? " g water" : " g de agua")
  );
}
