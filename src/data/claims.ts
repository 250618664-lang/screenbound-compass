// Screenbound Compass — minimal claims registry
// Only source-log-backed claims used by pages.
// Does NOT contain raw research notes or full evidence.

// ─── Identity ───────────────────────────────────────────────────────────────
export const GAME_IDENTITY = {
  name: 'Screenbound',
  publisher: 'Crescent Moon Games',
  developer: 'Those Dang Games',
  source: 'source-log: screenbound-steam-store',
  steamUrl: 'https://store.steampowered.com/app/2805070/Screenbound/',
} as const;

// ─── Core Mechanic ─────────────────────────────────────────────────────────
export const CORE_MECHANIC = {
  description: 'Screenbound combines a 3D first-person world with a linked 2D handheld game world called the Qboy. Movement and puzzle solving are connected between both worlds.',
  qboyName: 'Qboy',
  source: 'source-log: screenbound-mechanic-001, screenbound-mechanic-002, screenbound-mechanic-003',
  confidence: 'confirmed' as const,
} as const;

// ─── Demo Status ───────────────────────────────────────────────────────────
export const DEMO_STATUS = {
  hasDemo: true as const,
  demoPage: 'https://store.steampowered.com/app/4796120/Screenbound_Demo/',
  demoReleased: '2025-06-05',
  source: 'source-log: screenbound-demo-001, screenbound-demo-003',
  downloadCountNote: 'source-log: screenbound-demo-002 — 21,000+ downloads reported in official Steam Community post',
  confidence: 'confirmed' as const,
} as const;

// ─── Release / Platform Status ─────────────────────────────────────────────
export const RELEASE_STATUS = {
  // September 10, 2026 from press (Gematsu, Engadget); recheck official stores before treating as final
  pressReleaseDate: '2026-09-10',
  pressSource: 'source-log: screenbound-gematsu-2026-06',
  platforms: ['Steam', 'Xbox', 'PlayStation', 'Nintendo Switch'] as const,
  platformSource: 'source-log: screenbound-platform-001',
  confidence: 'needs_official_confirmation' as const,
  note: 'Date and platform confirmation requires same-day re-check against official store pages.',
} as const;

// ─── Content Scope (what official sources describe) ─────────────────────────
export const CONTENT_SCOPE = {
  officialFeatures: ['environmental puzzles', 'platforming', 'enemies', 'tools or skills', 'secrets'],
  source: 'source-log: screenbound-content-001',
} as const;

// ─── Page Verification Status ───────────────────────────────────────────────
export const PAGE_STATUS = {
  'screenbound-demo-guide': {
    verificationStatus: 'official-confirmed',
    gameVersion: 'pre-release demo',
    requiresPlaytest: false,
    claimIds: ['screenbound-identity-001', 'screenbound-mechanic-001', 'screenbound-mechanic-002', 'screenbound-demo-001'],
    sourceIds: ['screenbound-steam-store', 'screenbound-official-site', 'screenbound-steam-demo'],
  },
  'screenbound-controls-qboy-setup': {
    verificationStatus: 'source-backed-not-tested',
    gameVersion: 'pre-release demo',
    requiresPlaytest: true,
    claimIds: ['screenbound-mechanic-001', 'screenbound-mechanic-002', 'screenbound-mechanic-003'],
    sourceIds: ['screenbound-official-site', 'screenbound-steam-store'],
    note: 'Specific key bindings and Qboy interaction steps require hands-on demo testing.',
  },
  'screenbound-beginner-tips': {
    verificationStatus: 'limited-official-plus-unverified',
    gameVersion: 'pre-release demo',
    requiresPlaytest: true,
    claimIds: ['screenbound-mechanic-001', 'screenbound-mechanic-003', 'screenbound-content-001'],
    sourceIds: ['screenbound-official-site', 'screenbound-steam-store', 'screenbound-gamesradar-preview'],
    note: 'Tips based on official mechanics and player-pain leads. Specific tips require hands-on testing.',
  },
  'screenbound-release-date-platforms': {
    verificationStatus: 'status-page',
    gameVersion: 'pre-release',
    requiresPlaytest: false,
    claimIds: ['screenbound-release-001', 'screenbound-platform-001'],
    sourceIds: ['screenbound-gematsu-2026-06', 'screenbound-xbox-store', 'screenbound-playstation-store'],
    note: 'Release date from press. Must re-check official stores before treating as final fact.',
  },
} as const;