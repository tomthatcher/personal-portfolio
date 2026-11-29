// Each project runs on its own metro line. Colours come from the index palette
// and are shared by the projects map and each project's page accent.
export interface ProjectLine {
  key: string;
  slug: string | null; // page slug, null when no page exists yet
  digit: string;
  greek: string;
  label: string;
  lineName: string;
  color: string;
}

export const LINES = {
  sydney: { key: 'sydney', slug: 'sydney-routing', digit: '1', greek: 'α', label: 'syd_routing', lineName: 'cyan line', color: '#00A3E0' },
  looper: { key: 'looper', slug: 'looper', digit: '2', greek: 'γ', label: 'infinite_loop', lineName: 'red line', color: '#E31837' },
  magpie: { key: 'magpie', slug: 'biomap', digit: '3', greek: 'δ', label: 'audio_census', lineName: 'green line', color: '#009B3A' },
  vision: { key: 'vision', slug: null, digit: '4', greek: 'ε', label: 'spatial_vision', lineName: 'yellow line', color: '#FFD100' },
  custom: { key: 'custom', slug: 'image-point-engine', digit: '5', greek: 'β', label: 'virtual_stratum', lineName: 'orange line', color: '#FF6200' },
} satisfies Record<string, ProjectLine>;

export type LineKey = keyof typeof LINES;
