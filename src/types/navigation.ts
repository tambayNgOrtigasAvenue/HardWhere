export type DomainRouteId = "hardware" | "infrastructure";

export interface DomainNavItem {
  id: DomainRouteId;
  href: string;
  label: string;
  shortLabel: string;
}

export const DOMAIN_NAV_ITEMS: DomainNavItem[] = [
  {
    id: "hardware",
    href: "/",
    label: "Computer Hardware",
    shortLabel: "Hardware",
  },
  {
    id: "infrastructure",
    href: "/infrastructure",
    label: "IT & Network Infrastructure",
    shortLabel: "IT Infra",
  },
];
