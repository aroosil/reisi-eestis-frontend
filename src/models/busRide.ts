import type { BusCompany } from "./busCompany";
import type { TimeInfo } from "./timeInfo";

export type BusRide = {
  id: string;
  price: number;
  start: TimeInfo;
  end: TimeInfo;
  company: BusCompany;
};
