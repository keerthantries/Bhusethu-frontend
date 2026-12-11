import { useState } from "react";

const MIN_LAKHS = 20;
const MAX_LAKHS = 500;
const STEP_LAKHS = 10;

const QUICK_PICKS = [
  { label: "₹50 L", lakhs: 50 },
  { label: "₹1 Cr", lakhs: 100 },
  { label: "₹2 Cr", lakhs: 200 },
  { label: "₹3 Cr", lakhs: 300 },
];

export function formatLakhs(lakhs) {
  if (lakhs >= MAX_LAKHS) return "₹5 Cr+";
  if (lakhs >= 100) {
    const cr = (lakhs / 100).toFixed(1).replace(/\.0$/, "");
    return `₹${cr} Cr`;
  }
  return `₹${lakhs} L`;
}

export default function ExpectedPricePicker({ name, required = false }) {
  const [lakhs, setLakhs] = useState(80);
  const [notSure, setNotSure] = useState(false);

  const displayValue = notSure ? "Not sure yet" : formatLakhs(lakhs);
  const pct = ((lakhs - MIN_LAKHS) / (MAX_LAKHS - MIN_LAKHS)) * 100;

  const stepBy = (delta) => {
    setNotSure(false);
    setLakhs((prev) => Math.min(MAX_LAKHS, Math.max(MIN_LAKHS, prev + delta)));
  };

  return (
    <div className="price-picker modal__full" role="group" aria-labelledby="price-picker-label">
      <div className="price-picker__head">
        <div className="price-picker__title">
          <span id="price-picker-label" className="price-picker__label">
            {name}
            {required ? " *" : ""}
          </span>
          <span className="price-picker__hint">Adjust in ₹10 L steps</span>
        </div>
        <output className={`price-picker__value ${notSure ? "is-muted" : ""}`}>
          {displayValue}
        </output>
      </div>

      <input type="hidden" name={name} value={displayValue} />

      <div className="price-picker__slider-row">
        <button
          type="button"
          className="price-picker__step"
          onClick={() => stepBy(-STEP_LAKHS)}
          disabled={!notSure && lakhs <= MIN_LAKHS}
          aria-label="Decrease expected price by 10 lakhs"
        >
          −
        </button>

        <input
          type="range"
          className="price-picker__range"
          min={MIN_LAKHS}
          max={MAX_LAKHS}
          step={STEP_LAKHS}
          value={lakhs}
          style={{ "--pct": `${notSure ? 0 : pct}%` }}
          aria-label={`${name} in 10 lakh steps`}
          onChange={(e) => {
            setNotSure(false);
            setLakhs(Number(e.target.value));
          }}
        />

        <button
          type="button"
          className="price-picker__step"
          onClick={() => stepBy(STEP_LAKHS)}
          disabled={!notSure && lakhs >= MAX_LAKHS}
          aria-label="Increase expected price by 10 lakhs"
        >
          +
        </button>
      </div>

      <div className="price-picker__chips">
        {QUICK_PICKS.map((pick) => (
          <button
            key={pick.lakhs}
            type="button"
            className={`price-picker__chip ${!notSure && lakhs === pick.lakhs ? "is-on" : ""}`}
            onClick={() => {
              setNotSure(false);
              setLakhs(pick.lakhs);
            }}
          >
            {pick.label}
          </button>
        ))}
        <button
          type="button"
          className={`price-picker__chip price-picker__chip--muted ${notSure ? "is-on" : ""}`}
          onClick={() => setNotSure((prev) => !prev)}
        >
          Not sure yet
        </button>
      </div>
    </div>
  );
}
