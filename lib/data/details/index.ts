import type { ServiceDetail } from "../types";
import { details as restorativeImplants } from "./restorative-implants";
import { details as cosmetic } from "./cosmetic";
import { details as technology } from "./technology";
import { details as restorative } from "./restorative";
import { details as general } from "./general";

export const serviceDetails: Record<string, ServiceDetail> = {
  ...restorativeImplants,
  ...cosmetic,
  ...technology,
  ...restorative,
  ...general,
};

export const getServiceDetail = (slug: string): ServiceDetail | undefined => serviceDetails[slug];
