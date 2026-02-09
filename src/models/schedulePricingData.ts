import type { RouteInfo } from "./routeInfo";

export type SchedulePricingData = {
  id: string;
  expires: {
    date: string;
    timezone: string;
    timezone_type: number;
  };
  routes: RouteInfo[];
};
