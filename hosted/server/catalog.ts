import * as bookings from "../apps/seatline-booking/domain";
import * as routes from "../apps/wayline-dispatch/domain";
import * as ledger from "../apps/clearsheet-reconcile/domain";
import * as telemetry from "../apps/frostline-monitor/domain";
import * as roster from "../apps/shiftweave-roster/domain";
import * as flags from "../apps/switchyard-flags/domain";
import * as inventory from "../apps/lotwise-inventory/domain";
import * as palettes from "../apps/inkpair-studio/domain";
import * as election from "../apps/floorvote-ranked/domain";
import * as plan from "../apps/tracepath-planner/domain";
export const catalog = {
  bookings,
  routes,
  ledger,
  telemetry,
  roster,
  flags,
  inventory,
  palettes,
  election,
  plan,
};
