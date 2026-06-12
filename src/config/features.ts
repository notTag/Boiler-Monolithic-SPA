/**
 * Typed feature flags. Flip a flag here and consume it in views/components
 * via `features.<name>`. Keep this the single source of truth for toggles.
 */
export interface Features {
  /** Show the theme toggle button in the app header. */
  themeToggle: boolean
  /** Render the demo counter card on the home view. */
  demoCounter: boolean
  /** Reveal experimental, in-progress UI. */
  experimental: boolean
}

export const features: Features = {
  themeToggle: true,
  demoCounter: true,
  experimental: false,
}

export function isEnabled(flag: keyof Features): boolean {
  return features[flag]
}
