import type { TimeInfo } from "../models/timeInfo";

export function CleanDate(scheduleDate: TimeInfo): string {
  console.log(scheduleDate);
  if (scheduleDate === null || scheduleDate === undefined) {
    return "";
  }
  const dateOnSchedule = new Date(scheduleDate.date);
  const options = {
    timeZone: scheduleDate.timezone,
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };
  const fromattedDate = Intl.DateTimeFormat("en", options).format(
    dateOnSchedule,
  );

  return fromattedDate;
}
