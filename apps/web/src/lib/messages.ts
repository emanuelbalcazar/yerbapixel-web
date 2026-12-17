import es from "@/messages/es.json";

const catalogs = {
  es,
} as const;

export type Locale = keyof typeof catalogs;
export type Messages = typeof es;

export function getMessages(locale: Locale = "es"): Messages {
  return catalogs[locale];
}
