// Screenbound Compass — site registry
// Minimal registry for page运行 and validator needs only.
// Does NOT contain research notes, screenshots, or full source-log.

export const SITE = {
  title: 'Screenbound Compass',
  description: 'Unofficial Screenbound helper. Demo guide, controls Q&A, beginner tips, and release status — source-backed only, not hands-on tested.',
  mode: 'fast-test',
  theme: 'screenbound-tech',
  ads: false,
  analytics: false,
  gameName: 'Screenbound',
  platform: 'PC / Console',
  publisher: 'Crescent Moon Games',
  developer: 'Those Dang Games',
  gameId: '2805070',
  // Evidence pack retrieval dates
  lastChecked: '2026-07-01',
  gameVersion: 'pre-release demo',
  demoReleaseDate: '2025-06-05',
  officialUrl: 'https://screenboundgame.com/',
  steamUrl: 'https://store.steampowered.com/app/2805070/Screenbound/',
  steamDemoUrl: 'https://store.steampowered.com/app/4796120/Screenbound_Demo/',
  // Pages in this build
  pages: [
    { url: '/',                          title: 'Home',                            label: 'Task Hub' },
    { url: '/screenbound-demo-guide/',   title: 'Demo Guide',                      label: 'Demo Hub' },
    { url: '/screenbound-controls-qboy-setup/', title: 'Controls & Qboy Setup', label: 'Controls' },
    { url: '/screenbound-beginner-tips/', title: 'Beginner Tips',                  label: 'Tips' },
    { url: '/screenbound-release-date-platforms/', title: 'Release & Platforms', label: 'Status' },
    { url: '/about/',                    title: 'About',                           label: 'Policy' },
    { url: '/sources/',                  title: 'Sources',                         label: 'Trust Info' },
    { url: '/editorial/',                title: 'Editorial Policy',                label: 'Standards' },
    { url: '/contact/',                  title: 'Contact',                         label: 'Corrections' },
    { url: '/privacy/',                  title: 'Privacy',                         label: 'Privacy' },
  ] as const,
} as const;

export const NAV = [
  { url: '/',                                      label: 'Home' },
  { url: '/screenbound-demo-guide/',               label: 'Demo Guide' },
  { url: '/screenbound-controls-qboy-setup/',      label: 'Controls' },
  { url: '/screenbound-beginner-tips/',            label: 'Beginner Tips' },
  { url: '/screenbound-release-date-platforms/',   label: 'Release' },
  { url: '/sources/',                              label: 'Sources' },
] as const;