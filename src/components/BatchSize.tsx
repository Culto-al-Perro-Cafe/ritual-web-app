import type { planFor } from "../pages/brewSteps";
type Props = {
  en: boolean;
  plan: ReturnType<typeof planFor>;
  value: string;
  onChange: (value: string) => void;
};
export default function BatchSize({ en, plan, value, onChange }: Props) {
  const invalid = !!value && Number(value) < 1;
  return (
    <div className="batch">
      <label>
        {en
          ? "How much water fits with the grounds in place?"
          : "¿Cuánta agua cabe con el café dentro?"}
        <span className="flex items-center gap-2">
          <input
            type="number"
            inputMode="decimal"
            min="1"
            step="any"
            placeholder={String(plan.base)}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-invalid={invalid}
          />{" "}
          g
        </span>
      </label>
      {invalid && (
        <p role="alert">
          {en
            ? "Enter at least 1 g or leave blank."
            : "Ingresa al menos 1 g o deja el campo vacío."}
        </p>
      )}
      <p>
        {en
          ? "Allow room for brewing. If blank, we use the recipe size"
          : "Deja espacio para preparar el café. Si no indicas una cantidad, usamos el tamaño de la receta"}{" "}
        ({plan.base} g).
      </p>
      <p role="status">
        {plan.count > 1
          ? en
            ? "Brew " +
              plan.count +
              " batches. For each, use about " +
              plan.coffee +
              " g coffee and " +
              plan.water +
              " g water. Restart the timer each time."
            : "Prepara " +
              plan.count +
              " tandas. En cada una usa aproximadamente " +
              plan.coffee +
              " g de café y " +
              plan.water +
              " g de agua. Reinicia el temporizador cada vez."
          : en
            ? "One batch"
            : "Una tanda"}
      </p>
    </div>
  );
}
