import type { BusRide } from "./busRide";
import type { BusStop } from "./busStop";

export type RouteInfo = {
  id: string;
  distance: number;
  from: BusStop;
  to: BusStop;
  schedule: BusRide[];
};
