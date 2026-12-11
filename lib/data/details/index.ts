import type { ServiceDetail } from "../types";
import { details as restorativeImplants } from "./restorative-implants";
import { details as cosmetic } from "./cosmetic";

export const serviceDetails: Record<string, ServiceDetail> = {
  ...restorativeImplants,
  ...cosmetic,
};

export const getServiceDetail = (slug: string): ServiceDetail | undefined => serviceDetails[slug];
