import { portionSummary } from "../lib/brew";
import type { planFor } from "../pages/brewSteps";

type Props = {
  en: boolean;
  plan: ReturnType<typeof planFor>;
  value: string;
  onChange: (value: string) => void;
};

export default function BatchSize({ en, plan, value, onChange }: Props) {
  const { pourOver, base, valid, count, groups } = plan;
  return (
    <div className="batch">
      <details
        key={pourOver ? "pour" : "immersion"}
        open={!!value || count > 1 || !valid}
      >
        <summary>
          {en ? "Adjust batch size" : "Ajustar tamaño de tanda"}
        </summary>
        <label>
          {pourOver
            ? en
              ? "Maximum water per brew"
              : "Agua máxima por preparación"
            : en
              ? "Usable water capacity with coffee in place"
              : "Agua que cabe con el café dentro"}
          <span className="flex items-center gap-2">
            <input
              type="text"
              inputMode="decimal"
              placeholder={
                pourOver ? (en ? "Optional" : "Opcional") : String(base)
              }
              value={value}
              onChange={(e) => onChange(e.target.value.replace(",", "."))}
              aria-invalid={!valid}
              aria-describedby={valid ? "batch-help" : "batch-error batch-help"}
            />{" "}
            g
          </span>
        </label>
        {!valid && (
          <p id="batch-error" role="alert">
            {plan.tooSmall
              ? en
                ? "Increase the batch size to use at least 0.1 g of coffee per brew."
                : "Aumenta el tamaño para usar al menos 0.1 g de café por tanda."
              : en
                ? "Enter at least 1 g with up to one decimal place, or clear the field."
                : "Ingresa al menos 1 g con un decimal como máximo o borra el valor."}
          </p>
        )}
        <p id="batch-help">
          {pourOver
            ? en
              ? "Water drains as you pour. Leave blank for one brew or set a smaller amount to split it."
              : "El agua se filtra mientras viertes. Deja el campo vacío para una sola preparación o indica una cantidad menor para dividirla."
            : (en
                ? "Allow room for brewing. If blank, we split larger amounts using the recipe size"
                : "Deja espacio para preparar el café. Si no indicas una cantidad, dividimos el agua según la receta") +
              " (" +
              base +
              " g)."}
        </p>
      </details>
      <div role="status">
        {valid && count > 1 ? (
          <>
            <p>
              {en
                ? "Brew " + count + " batches. Restart the timer for each."
                : "Prepara " +
                  count +
                  " tandas. Reinicia el temporizador en cada una."}
            </p>
            {groups.map((group) => (
              <p key={group.from}>{portionSummary(group, en)}</p>
            ))}
          </>
        ) : valid && value ? (
          <p>{en ? "One batch" : "Una tanda"}</p>
        ) : null}
      </div>
    </div>
  );
}
