const ZONES: [RegExp, string][] = [
  [/^Europe\/London$/, 'GB'],
  [/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|Regina|St_Johns|Montreal)$/, 'CA'],
  [/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Detroit|Indiana\/.*|Kentucky\/.*|Boise|Anchorage)$/, 'US'],
  [/^Asia\/Dubai$/, 'AE'],
  [/^Australia\//, 'AU'],
  [/^Asia\/(Kuala_Lumpur|Kuching)$/, 'MY'],
  [/^Asia\/Riyadh$/, 'SA'],
  [/^Asia\/Karachi$/, 'PK'],
]

/** Uses the device's time zone, which needs no permission and no lookup service. */
export function guessCountry() {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
  return ZONES.find(([pattern]) => pattern.test(zone))?.[1]
}
