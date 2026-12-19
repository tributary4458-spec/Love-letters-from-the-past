export type SkinPreference =
  | 'writer'
  | 'notebook'
  | 'indian-heritage'
  | 'regal'
  | 'wartorn'
  | 'letterhead';

export type ResolvedSkin =
  | 'notebook'
  | 'indian-heritage'
  | 'regal'
  | 'wartorn'
  | 'letterhead';

export interface WriterPalette {
  primary: string;
  secondary: string;
  floral: string;
  stampText: string;
}

export interface SkinTheme {
  id: ResolvedSkin;
  name: string;
  subtitle: string;
  pageBgClass: string;
  sheetClass: string;
  innerFrameClass: string;
  headerBorderClass: string;
  titleClass: string;
  typedInkClass: string;
  untypedInkClass: string;
  caretClass: string;
  accentTextClass: string;
  accentBgClass: string;
  footerBgClass: string;
}

export const SKIN_OPTIONS: { id: SkinPreference; label: string }[] = [
  { id: 'writer', label: "Writer's Choice" },
  { id: 'notebook', label: 'Ruled Notebook' },
  { id: 'indian-heritage', label: 'Indian Heritage' },
  { id: 'regal', label: 'Regal Parchment' },
  { id: 'wartorn', label: 'Wartorn Letter' },
  { id: 'letterhead', label: 'Floral Letterhead' }
];

export const WRITER_DEFAULT_SKINS: Record<string, ResolvedSkin> = {
  'keats-fanny-1819': 'regal',
  'eighties-brooklyn-1984': 'letterhead',
  'eighties-chicago-1987': 'notebook',
  'neighborhood-stoop-1992': 'notebook',
  'neighborhood-corner-1998': 'notebook',
  'behind-bars-1978': 'notebook',
  'behind-bars-1864': 'wartorn',
  'beethoven-beloved-1812': 'wartorn',
  'adams-abigail-1776': 'wartorn',
  'prague-cafe-1920': 'regal',
  'browning-robert-1846': 'letterhead',
  'coyoacan-courtyard-1938': 'letterhead',
  'cinema-mughal-1654': 'indian-heritage',
  'cinema-bombay-1956': 'regal',
  'cinema-shimla-1974': 'wartorn',
  'cinema-punjab-1995': 'indian-heritage',
  'diplomatic-embassy-1891': 'regal',
  'diplomatic-consulate-1924': 'regal',
  'deathrow-sunrise-1962': 'notebook',
  'deathrow-midnight-1898': 'wartorn',
  'deathrow-woman-1944': 'letterhead',
  'deathrow-political-1973': 'notebook',
  'deathrow-duke-1793': 'regal',
  'deathrow-sacrifice-1929': 'wartorn',
  'portuguese-guardhouse-1765': 'regal',
  'portuguese-queluz-1765': 'regal',
  'greek-antiquity-aegean': 'wartorn',
  'greek-byzantine-cloister': 'regal',
  'greek-hydra-1826': 'letterhead',
  'greek-plaka-1964': 'notebook',
  'victorian-gilded-sconce-1891': 'letterhead',
  'medieval-stone-keep-1342': 'regal',
  'american-frontier-crossing-1869': 'wartorn',
  'highlander-craigmore-1716': 'wartorn',
  'viking-fjord-994': 'wartorn',
  'tudor-whitehall-1546': 'regal',
  'portuguese-princess-reply-1765': 'regal',
  'victorian-gilded-reply-1891': 'letterhead',
  'medieval-reply-1342': 'wartorn',
  'highlander-reply-1716': 'wartorn',
  'eighties-brooklyn-reply-1984': 'notebook',
  'japanese-kyoto-1887': 'letterhead',
  'japanese-kamakura-1925': 'notebook'
};

export const WRITER_PALETTES: Record<string, WriterPalette> = {
  'keats-fanny-1819': {
    primary: '#7C2D12',
    secondary: '#B45309',
    floral: '#BE185D',
    stampText: 'HAMPSTEAD · 1819'
  },
  'eighties-brooklyn-1984': {
    primary: '#7C2D12',
    secondary: '#D97706',
    floral: '#B45309',
    stampText: 'BROOKLYN · 1984'
  },
  'eighties-chicago-1987': {
    primary: '#1E3A5F',
    secondary: '#B45309',
    floral: '#0369A1',
    stampText: 'CHICAGO · 1987'
  },
  'neighborhood-stoop-1992': {
    primary: '#9A3412',
    secondary: '#CA8A04',
    floral: '#D97706',
    stampText: 'UPTOWN · 1992'
  },
  'neighborhood-corner-1998': {
    primary: '#15803D',
    secondary: '#B45309',
    floral: '#0F766E',
    stampText: 'CEDAR PARK · 1998'
  },
  'behind-bars-1978': {
    primary: '#334155',
    secondary: '#475569',
    floral: '#64748B',
    stampText: 'NORTH WING · 1978'
  },
  'behind-bars-1864': {
    primary: '#475569',
    secondary: '#78350F',
    floral: '#9A3412',
    stampText: 'VALLEY TOWER · 1864'
  },
  'beethoven-beloved-1812': {
    primary: '#5C4033',
    secondary: '#92400E',
    floral: '#A16207',
    stampText: 'TEPLITZ POST · 1812'
  },
  'adams-abigail-1776': {
    primary: '#1E3A5F',
    secondary: '#78350F',
    floral: '#9A3412',
    stampText: 'BRAINTREE · 1776'
  },
  'prague-cafe-1920': {
    primary: '#334155',
    secondary: '#9A3412',
    floral: '#B45309',
    stampText: 'PRAGUE · 1920'
  },
  'browning-robert-1846': {
    primary: '#365314',
    secondary: '#B45309',
    floral: '#65A30D',
    stampText: 'LONDON · 1846'
  },
  'coyoacan-courtyard-1938': {
    primary: '#1D4ED8',
    secondary: '#BE123C',
    floral: '#E11D48',
    stampText: 'COYOACAN · 1938'
  },
  'cinema-mughal-1654': {
    primary: '#9F1239',
    secondary: '#D97706',
    floral: '#BE123C',
    stampText: 'AGRA · 1654'
  },
  'cinema-bombay-1956': {
    primary: '#78350F',
    secondary: '#B45309',
    floral: '#C2410C',
    stampText: 'BOMBAY · 1956'
  },
  'cinema-shimla-1974': {
    primary: '#1E3A5F',
    secondary: '#9A3412',
    floral: '#B45309',
    stampText: 'SHIMLA POST · 1974'
  },
  'cinema-punjab-1995': {
    primary: '#B45309',
    secondary: '#BE123C',
    floral: '#EA580C',
    stampText: 'PUNJAB · 1995'
  },
  'diplomatic-embassy-1891': {
    primary: '#881D2B',
    secondary: '#B45309',
    floral: '#9F1239',
    stampText: 'VIENNA LEGATION · 1891'
  },
  'diplomatic-consulate-1924': {
    primary: '#1E3A5F',
    secondary: '#B45309',
    floral: '#0F766E',
    stampText: 'LISBON CONSULATE · 1924'
  },
  'deathrow-sunrise-1962': {
    primary: '#475569',
    secondary: '#9A3412',
    floral: '#64748B',
    stampText: 'EAST WING · 1962'
  },
  'deathrow-midnight-1898': {
    primary: '#5C4033',
    secondary: '#92400E',
    floral: '#78350F',
    stampText: 'NORTH CASEMENT · 1898'
  },
  'deathrow-woman-1944': {
    primary: '#334155',
    secondary: '#1D4ED8',
    floral: '#64748B',
    stampText: 'WEST GALLERY · 1944'
  },
  'deathrow-political-1973': {
    primary: '#9F1239',
    secondary: '#B45309',
    floral: '#BE123C',
    stampText: 'CELL FOURTEEN · 1973'
  },
  'deathrow-duke-1793': {
    primary: '#881D2B',
    secondary: '#CA8A04',
    floral: '#9F1239',
    stampText: 'MONTCLAIR TOWER · 1793'
  },
  'deathrow-sacrifice-1929': {
    primary: '#7C2D12',
    secondary: '#1E3A8A',
    floral: '#B45309',
    stampText: 'CELL NINE · 1929'
  },
  'portuguese-guardhouse-1765': {
    primary: '#881D2B',
    secondary: '#B45309',
    floral: '#9F1239',
    stampText: 'LISBON GUARD · 1765'
  },
  'portuguese-queluz-1765': {
    primary: '#9F1239',
    secondary: '#CA8A04',
    floral: '#BE123C',
    stampText: 'QUELUZ COURT · 1765'
  },
  'greek-antiquity-aegean': {
    primary: '#1E3A8A',
    secondary: '#B45309',
    floral: '#0284C7',
    stampText: 'AEGEAN · ANTIQUITY'
  },
  'greek-byzantine-cloister': {
    primary: '#9F1239',
    secondary: '#D97706',
    floral: '#B45309',
    stampText: 'THESSALONIKI · 1084'
  },
  'greek-hydra-1826': {
    primary: '#0F766E',
    secondary: '#BE123C',
    floral: '#E11D48',
    stampText: 'HYDRA HARBOR · 1826'
  },
  'greek-plaka-1964': {
    primary: '#1D4ED8',
    secondary: '#15803D',
    floral: '#0284C7',
    stampText: 'PLAKA ATHENS · 1964'
  },
  'victorian-gilded-sconce-1891': {
    primary: '#881D2B',
    secondary: '#CA8A04',
    floral: '#BE123C',
    stampText: 'MURRAY HILL · 1891'
  },
  'medieval-stone-keep-1342': {
    primary: '#9F1239',
    secondary: '#B45309',
    floral: '#7C2D12',
    stampText: 'STONEHAVEN · 1342'
  },
  'american-frontier-crossing-1869': {
    primary: '#9A3412',
    secondary: '#B45309',
    floral: '#C2410C',
    stampText: 'RED RIVER · 1869'
  },
  'highlander-craigmore-1716': {
    primary: '#14532D',
    secondary: '#9F1239',
    floral: '#6D28D9',
    stampText: 'LOCH ETIVE · 1716'
  },
  'viking-fjord-994': {
    primary: '#0F766E',
    secondary: '#475569',
    floral: '#0369A1',
    stampText: 'HARDANGER · 994'
  },
  'tudor-whitehall-1546': {
    primary: '#881D2B',
    secondary: '#CA8A04',
    floral: '#9F1239',
    stampText: 'WHITEHALL · 1546'
  },
  'portuguese-princess-reply-1765': {
    primary: '#9F1239',
    secondary: '#CA8A04',
    floral: '#BE123C',
    stampText: 'QUELUZ CHAMBER · UNSENT'
  },
  'victorian-gilded-reply-1891': {
    primary: '#1E3A5F',
    secondary: '#B45309',
    floral: '#881D2B',
    stampText: 'FIFTH AVE · UNSENT'
  },
  'medieval-reply-1342': {
    primary: '#7C2D12',
    secondary: '#475569',
    floral: '#9F1239',
    stampText: 'GREYWATER CHAPEL · UNSENT'
  },
  'highlander-reply-1716': {
    primary: '#14532D',
    secondary: '#9F1239',
    floral: '#B45309',
    stampText: 'CRAIGMORE STABLE · 1716'
  },
  'eighties-brooklyn-reply-1984': {
    primary: '#9A3412',
    secondary: '#D97706',
    floral: '#B45309',
    stampText: 'STUYVESANT AVE · 1984'
  },
  'japanese-kyoto-1887': {
    primary: '#9F1239',
    secondary: '#B45309',
    floral: '#BE123C',
    stampText: 'KYOTO · 1887'
  },
  'japanese-kamakura-1925': {
    primary: '#1E3A5F',
    secondary: '#9F1239',
    floral: '#0F766E',
    stampText: 'KAMAKURA · 1925'
  }
};

export const SKIN_THEMES: Record<ResolvedSkin, SkinTheme> = {
  notebook: {
    id: 'notebook',
    name: 'Ruled Notebook',
    subtitle: 'Handwritten ruled lines, margin rule & quiet intimacy',
    pageBgClass: 'bg-[#F6F5F1] dark:bg-[#121213]',
    sheetClass:
      'bg-[#FFFDF8] dark:bg-[#19191B] border-[#D7D4CC] dark:border-[#2E2F34] shadow-[0_12px_32px_-16px_rgba(20,25,35,0.16)]',
    innerFrameClass: 'border border-[#E5E2D9] dark:border-[#2C2D32]',
    headerBorderClass: 'border-[#E6E2D8] dark:border-[#2B2C31]',
    titleClass: 'text-[#18191C] dark:text-[#ECEEF2]',
    typedInkClass: 'text-[#1A202C] dark:text-[#EAECEF]',
    untypedInkClass: 'text-[#A8A9AE] dark:text-[#5B5D65]',
    caretClass: 'bg-[#1E40AF] dark:bg-[#60A5FA]',
    accentTextClass: 'text-[#1E40AF] dark:text-[#60A5FA]',
    accentBgClass: 'bg-[#1E3A8A] hover:bg-[#172E6E] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]',
    footerBgClass: 'bg-[#F3F1EA]/80 dark:bg-[#141517]'
  },
  regal: {
    id: 'regal',
    name: 'Regal Parchment',
    subtitle: 'Gilded vellum & sovereign serif framing',
    pageBgClass: 'bg-[#F8F3E8] dark:bg-[#13100E]',
    sheetClass:
      'bg-[#FDF8EC] dark:bg-[#1B1713] border-[#D8C496] dark:border-[#4A3D28] shadow-[0_12px_36px_-18px_rgba(120,85,25,0.22)]',
    innerFrameClass: 'border border-[#DEC99A]/80 dark:border-[#4F4028]/70',
    headerBorderClass: 'border-[#E6D6B3] dark:border-[#3A3022]',
    titleClass: 'text-[#2C1E11] dark:text-[#F4E7CF]',
    typedInkClass: 'text-[#23180E] dark:text-[#F7ECD7]',
    untypedInkClass: 'text-[#B5A386] dark:text-[#665947]',
    caretClass: 'bg-[#9A6B16] dark:bg-[#E0B354]',
    accentTextClass: 'text-[#8C5E14] dark:text-[#E0B354]',
    accentBgClass: 'bg-[#8C5E14] hover:bg-[#734C0E] dark:bg-[#B07A22] dark:hover:bg-[#96651A]',
    footerBgClass: 'bg-[#F5ECD7]/75 dark:bg-[#15120E]'
  },
  wartorn: {
    id: 'wartorn',
    name: 'Wartorn Letter',
    subtitle: 'Folded field linen, weathered creases & postmarks',
    pageBgClass: 'bg-[#EFE9DF] dark:bg-[#121110]',
    sheetClass:
      'bg-[#EFE5D1] dark:bg-[#1D1916] border-[#C6B69A] dark:border-[#3F362C] shadow-[0_10px_28px_-16px_rgba(45,35,20,0.28)]',
    innerFrameClass: 'border border-dashed border-[#B7A384]/65 dark:border-[#4A3F33]/65',
    headerBorderClass: 'border-[#D5C5AA] dark:border-[#362E26]',
    titleClass: 'text-[#272018] dark:text-[#E9DFCE]',
    typedInkClass: 'text-[#1F1912] dark:text-[#ECE2D0]',
    untypedInkClass: 'text-[#A6967D] dark:text-[#655B4E]',
    caretClass: 'bg-[#7C2D12] dark:bg-[#D97706]',
    accentTextClass: 'text-[#7C2D12] dark:text-[#E59856]',
    accentBgClass: 'bg-[#7C2D12] hover:bg-[#63230D] dark:bg-[#9A3412] dark:hover:bg-[#7C2D12]',
    footerBgClass: 'bg-[#E6DAC2]/80 dark:bg-[#161311]'
  },
  letterhead: {
    id: 'letterhead',
    name: 'Floral Letterhead',
    subtitle: 'Colorful botanical crest tailored to the writer',
    pageBgClass: 'bg-[#FAF8F4] dark:bg-[#121214]',
    sheetClass:
      'bg-[#FFFDF9] dark:bg-[#18171A] border-[#E0D6CB] dark:border-[#302D35] shadow-[0_12px_36px_-18px_rgba(30,25,45,0.14)]',
    innerFrameClass: 'border border-[#E9DFD3] dark:border-[#33303A]',
    headerBorderClass: 'border-[#ECE2D6] dark:border-[#2C2932]',
    titleClass: 'text-[#1C1917] dark:text-[#F2ECE6]',
    typedInkClass: 'text-[#1C1917] dark:text-[#F3ECE6]',
    untypedInkClass: 'text-[#B4A99E] dark:text-[#5F5864]',
    caretClass: 'bg-[#9F1239] dark:bg-[#FB7185]',
    accentTextClass: 'text-[#9F1239] dark:text-[#FB7185]',
    accentBgClass: 'bg-[#9F1239] hover:bg-[#831030] dark:bg-[#BE123C] dark:hover:bg-[#9F1239]',
    footerBgClass: 'bg-[#F7F2EB]/75 dark:bg-[#141316]'
  },
  'indian-heritage': {
    id: 'indian-heritage',
    name: 'Indian Heritage',
    subtitle: 'Saffron gold, crimson & carved arch filigree',
    pageBgClass: 'bg-[#FBF5EA] dark:bg-[#15100E]',
    sheetClass:
      'bg-[#FFF9ED] dark:bg-[#1E1614] border-[#DFB97A] dark:border-[#593E25] shadow-[0_14px_40px_-16px_rgba(160,65,20,0.22)]',
    innerFrameClass: 'border-2 border-[#E2BA78]/65 dark:border-[#5D4227]/70',
    headerBorderClass: 'border-[#EBD3A7] dark:border-[#422F22]',
    titleClass: 'text-[#3A1412] dark:text-[#F8E7CD]',
    typedInkClass: 'text-[#2B1310] dark:text-[#F7EAD5]',
    untypedInkClass: 'text-[#BC9F84] dark:text-[#735B4C]',
    caretClass: 'bg-[#B91C1C] dark:bg-[#F59E0B]',
    accentTextClass: 'text-[#9F1239] dark:text-[#FBBF24]',
    accentBgClass: 'bg-[#9F1239] hover:bg-[#831030] dark:bg-[#B91C1C] dark:hover:bg-[#991B1B]',
    footerBgClass: 'bg-[#F7EAD3]/75 dark:bg-[#17110F]'
  }
};

export function resolveSkinForLetter(
  preference: SkinPreference,
  letterId: string
): ResolvedSkin {
  if (preference === 'writer') {
    return WRITER_DEFAULT_SKINS[letterId] ?? 'regal';
  }
  return preference;
}
