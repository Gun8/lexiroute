export function createWordSenseLookupKey(
  normalizedText: string,
  senseKey: string,
): string {
  return `${normalizedText}:${senseKey}`;
}
