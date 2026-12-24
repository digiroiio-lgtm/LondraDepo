import type { EnPage } from "../en/types";
import { itServicesA } from "./services-a";
import { itServicesB } from "./services-b";

export const itServices: EnPage[] = [...itServicesA, ...itServicesB];
