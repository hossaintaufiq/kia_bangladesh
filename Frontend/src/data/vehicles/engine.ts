import type { VehicleSpecs } from "./types.ts";

/** Fuel types named in a vehicle's powertrain lists, for example "Petrol · Diesel". */
export function engineTypes(specs: VehicleSpecs): string {
  const found = new Set<string>();
  for (const line of specs.trims.flatMap((t) => t.powertrain)) {
    if (/hybrid/i.test(line)) found.add("Hybrid");
    else if (/electric motor/i.test(line)) found.add("Electric");
    else if (/\bcng\b/i.test(line)) found.add("CNG");
    else if (/crdi|diesel|\bd\d\.\d/i.test(line)) found.add("Diesel");
    else if (/petrol|gdi|smartstream g|\bg\d\.\d/i.test(line)) found.add("Petrol");
  }
  return ["Petrol", "Diesel", "CNG", "Hybrid", "Electric"].filter((f) => found.has(f)).join(" · ");
}
