import { seltos } from "./seltos.ts";
import { sonet } from "./sonet.ts";
import { sportage } from "./sportage.ts";
import { sorento } from "./sorento.ts";
import { carens } from "./carens.ts";
import { carensClavis } from "./carens-clavis.ts";
import { cerato } from "./cerato.ts";
import { pv5 } from "./pv5.ts";
import type { Vehicle } from "./types.ts";

/** Order here is the order shown in menus and on the vehicles list. */
export const VEHICLES: readonly Vehicle[] = [
  seltos,
  sonet,
  sportage,
  sorento,
  carens,
  carensClavis,
  cerato,
  pv5,
];

export const getVehicle = (slug: string) => VEHICLES.find((v) => v.slug === slug);
