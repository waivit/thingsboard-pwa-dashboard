// Stroke icons used by the bottom nav and the push prompt (24×24, currentColor).
const WAVE_HIGH =
  'M2 16.5c1.7 0 1.7-1.2 3.3-1.2s1.7 1.2 3.4 1.2 1.6-1.2 3.3-1.2 1.7 1.2 3.3 1.2 1.7-1.2 3.4-1.2 1.6 1.2 3.3 1.2'
const WAVE_LOW =
  'M2 20.5c1.7 0 1.7-1.2 3.3-1.2s1.7 1.2 3.4 1.2 1.6-1.2 3.3-1.2 1.7 1.2 3.3 1.2 1.7-1.2 3.4-1.2 1.6 1.2 3.3 1.2'

export const ICON_PATHS = {
  // Swimmer: head and a stroking arm above two waves.
  pool: `M18.5 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0M4 13.5 9.2 9.3a1.6 1.6 0 0 1 2 0l3.3 2.7${WAVE_HIGH}${WAVE_LOW}`,
  // Basketball, for the indoor sports hall.
  gym: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3 12h18M12 3v18M5.6 5.7c2.5 2.5 2.5 10.1 0 12.6M18.4 5.7c-2.5 2.5-2.5 10.1 0 12.6',
  // Stadium floodlight: a lamp panel on a pole, beams fanning out to the right.
  light:
    'M4 2.5h6a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1M7 9.5V21M4 21h6M13.5 4.5l7.5 1.5M13.5 7l6.5 4.5M13 9.5l4 6',
  bell: 'M6 8a6 6 0 0 1 12 0c0 5 1.2 7.2 2.6 8.5a.5.5 0 0 1-.4.9H3.8a.5.5 0 0 1-.4-.9C4.8 15.2 6 13 6 8M10 21a2 2 0 0 0 4 0',
  bellOff: 'M6 8a6 6 0 0 1 9.5-4.9M18 8c0 7 3 9 3 9H9M6 8c0 3.5-.8 5.8-1.7 7.2M10 21a2 2 0 0 0 4 0M3 3l18 18',
  // Usage report: a bar chart on axes.
  report: 'M3 3v16a2 2 0 0 0 2 2h16M8 17v-5M13 17V8M18 17v-3',
  // Gear.
  settings:
    'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  install: 'M8 2h8a2.5 2.5 0 0 1 2.5 2.5v15A2.5 2.5 0 0 1 16 22H8a2.5 2.5 0 0 1-2.5-2.5v-15A2.5 2.5 0 0 1 8 2M12 7v7M9 11l3 3 3-3M10.5 18.5h3',
} as const

export type IconName = keyof typeof ICON_PATHS

// Optional fills drawn with the stroke, for two-tone icons: `soft` is a light tint of
// the icon colour behind the outline, `solid` is full colour on top of it.
const ICON_FILLS: Partial<Record<IconName, { soft?: string; solid?: string }>> = {
  pool: { soft: `${WAVE_HIGH}V22H2z` },
  gym: { soft: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0' },
  light: {
    soft: 'M11 3.5 22 5.5 17.5 17 11 9.5z',
    solid:
      'M6.6 5a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0M9.6 5a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0M6.6 7.5a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0M9.6 7.5a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0',
  },
}

export function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  const fills = ICON_FILLS[name]
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {fills?.soft && <path d={fills.soft} fill="currentColor" fillOpacity={0.2} stroke="none" />}
      <path d={ICON_PATHS[name]} />
      {fills?.solid && <path d={fills.solid} fill="currentColor" stroke="none" />}
    </svg>
  )
}
