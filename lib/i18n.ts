export type Language = "fr" | "en";

export const LANGUAGE_COOKIE = "lab-station-lang";

export function getLanguage(cookieStore: { get(name: string): { value: string } | undefined }): Language {
  const value = cookieStore.get(LANGUAGE_COOKIE)?.value;
  return value === "en" ? "en" : "fr";
}
