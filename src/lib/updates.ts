import updates from '../data/updates.json';

export interface Update { date: string; text: string; link?: string }

/** All updates, newest first. Dates are YYYY, YYYY-MM or YYYY-MM-DD, so string order is date order. */
export const allUpdates = (): Update[] =>
  [...(updates as Update[])].sort((a, b) => b.date.localeCompare(a.date));
