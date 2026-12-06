import { categoryLabel } from "@/lib/categories";
import { HOSPITALS } from "@/lib/hospitals";
import { formatINR } from "@/lib/money";
import { plural } from "@/lib/planner";
import type { PlannerEstimate } from "@/lib/types";

export default function EstimateCard({
  estimate,
}: {
  estimate: PlannerEstimate;
}) {
  const hospital = HOSPITALS.find((item) => item.id === estimate.hospital);

  return (
    <div className="rounded-3xl bg-primary p-5 text-on-primary shadow-sm sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-on-primary/90">
        Estimated total
      </p>
      <p className="mt-1 font-display text-4xl font-semibold tracking-tight">
        {estimate.total !== null
          ? formatINR(estimate.total)
          : "No priced lines"}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-on-primary/90">
        {estimate.nights} {plural(estimate.nights, "night")} ·{" "}
        {estimate.people} {plural(estimate.people, "person", "people")}
        {hospital ? ` · ${hospital.name}` : ""}
      </p>

      <ul className="mt-5 space-y-3 border-t border-white/25 pt-4">
        {estimate.lines.map((line) => (
          <li key={line.category} className="text-sm">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-semibold">
                {categoryLabel(line.category)}
              </span>
              <span className="font-semibold">
                {line.total !== null ? formatINR(line.total) : "Not priced"}
              </span>
            </div>
            <p className="mt-0.5 text-on-primary/95">
              {line.listing.name}
              {line.listing.isSample && (
                <span className="ml-1 text-xs text-on-primary/85">(demo)</span>
              )}
            </p>
            {line.rate !== null && (
              <p className="text-xs text-on-primary/85">
                {formatINR(line.rate)} × {line.quantity}{" "}
                {plural(line.quantity, line.rateUnit)}
              </p>
            )}
          </li>
        ))}
      </ul>

      {estimate.unpricedLineCount > 0 && (
        <p className="mt-4 rounded-xl bg-black/15 p-3 text-xs leading-relaxed text-on-primary">
          {estimate.unpricedLineCount}{" "}
          {plural(estimate.unpricedLineCount, "line")} not included because no
          rate was listed.
        </p>
      )}

      <div className="mt-4 border-t border-white/25 pt-3 text-xs leading-relaxed text-on-primary/90">
        <p>{estimate.notes[0]}</p>
        {estimate.notes.length > 1 && (
          <ul className="mt-2 space-y-1">
            {estimate.notes.slice(1).map((note) => (
              <li key={note}>• {note}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
