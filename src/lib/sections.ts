import site from '../data/site.json';

export type Section = keyof typeof site.sections;
export const sections = site.sections;
export const isOn = (name: Section): boolean => Boolean(sections[name]);
