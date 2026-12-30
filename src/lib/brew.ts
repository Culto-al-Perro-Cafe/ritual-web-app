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
