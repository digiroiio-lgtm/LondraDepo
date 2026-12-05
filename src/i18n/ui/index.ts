import type { Locale } from "@/lib/locales";
import type { UiStrings } from "./types";
import { en } from "./en";
import { pl } from "./pl";
import { de } from "./de";
import { fr } from "./fr";
import { it } from "./it";
import { tr } from "./tr";

export type { UiStrings };

/** Interface texts per language. Record<Locale, …> makes a missing language a build error. */
export const UI: Record<Locale, UiStrings> = { tr, en, pl, de, fr, it };
