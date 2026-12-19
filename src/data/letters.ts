import { SCENE_IMAGES } from './sceneImages';

export type CollectionScope =
  | 'all'
  | 'exchanges'
  | 'victorian-gilded'
  | 'medieval'
  | 'american-frontier'
  | 'clans-tudor'
  | 'portuguese-1765'
  | 'greek-eras'
  | 'diplomatic'
  | 'death-row'
  | 'black-heritage'
  | 'behind-bars'
  | 'indian-cinema'
  | 'japanese'
  | 'world';

export type EraFilter =
  | 'all'
  | 'exchanges'
  | 'victorian-gilded'
  | 'medieval'
  | 'american-frontier'
  | 'clans-tudor'
  | 'portuguese-1765'
  | 'greek-eras'
  | 'diplomatic'
  | 'death-row'
  | 'black-heritage'
  | 'behind-bars'
  | 'indian-cinema'
  | 'japanese'
  | '18th'
  | '19th'
  | '20th';

export type SceneAtmosphere =
  | 'candle-blossoms'
  | 'twilight-rain'
  | 'dawn-sunbeams'
  | 'cafe-rain'
  | 'conservatory-fireflies'
  | 'courtyard-petals';

export type MusicMood =
  | 'regency-nocturne'
  | 'viennese-adagio'
  | 'beethoven-sonata'
  | 'colonial-harpsichord'
  | 'prague-nocturne'
  | 'victorian-piano'
  | 'coyoacan-guitar'
  | 'iberian-guitar'
  | 'raga-yaman-bansuri'
  | 'bombay-waltz'
  | 'shimla-santoor'
  | 'punjab-sitar'
  | 'eighties-soul-rhodes'
  | 'chicago-jazz-ballad'
  | 'solitude-strings'
  | 'harmonica-solitude'
  | 'dawn-choir-humming'
  | 'chapel-choir-humming'
  | 'diplomatic-chamber'
  | 'lusitanian-baroque'
  | 'royal-trumpet'
  | 'aegean-bouzouki'
  | 'gilded-waltz'
  | 'medieval-lute'
  | 'frontier-ballad'
  | 'highland-nordic-air'
  | 'tudor-virginal';

export interface SceneBeat {
  threshold: number; // 0 to 100
  caption: string;
}

export interface InteractiveHotspot {
  id: string;
  xPercent: number;
  yPercent: number;
  label: string;
  effect: 'warmth' | 'weather' | 'shimmer';
}

export interface HistoricalLetter {
  id: string;
  collection: Exclude<CollectionScope, 'all' | 'exchanges'>;
  era: Exclude<EraFilter, 'all' | 'exchanges'>;
  eraLabel: string;
  year: string;
  dateWritten: string;
  location: string;
  author: string;
  recipient: string;
  title: string;
  salutation: string;
  body: string;
  closing: string;
  signature: string;
  provenance: string;
  archiveCode: string;
  threadId?: string;
  threadRole?: 'original' | 'reply';
  pairedLetterId?: string;
  postStatus?: 'sent' | 'never-sent';
  postStatusNote?: string;
  sceneImage: string;
  sceneAlt: string;
  atmosphere: SceneAtmosphere;
  musicMood: MusicMood;
  musicTitle: string;
  musicSubtitle: string;
  accentHex: string;
  lightSource: { x: number; y: number; color: string };
  beats: SceneBeat[];
  hotspots: InteractiveHotspot[];
}

export const HISTORICAL_LETTERS: HistoricalLetter[] = [
  {
    id: 'keats-fanny-1819',
    collection: 'world',
    era: '19th',
    eraLabel: '19th Century',
    year: '1819',
    dateWritten: 'July 25, 1819',
    location: 'Shanklin, Isle of Wight',
    author: 'John Keats',
    recipient: 'Fanny Brawne',
    title: 'Two Luxuries to Muse Upon',
    salutation: 'My dearest Girl,',
    body:
      "I have two luxuries to brood over in my walks, your loveliness and the hour of my death. O that I could have possession of them both in the same minute. I hate the world: it batters too much the wings of my self-will, and would I could take a sweet poison from your lips to send me out of it. From no others would I take it. I am indeed astonishd to find myself so careless of all charms but yours, remembering as I do the time when even a bit of ribband was a matter of interest with me.\nWhat softer words can I find for you after this, what it is I will not read. Nor will I say more here, but in a Postscript by returning to my own quiet room. I have been endeavouring to write this morning, yet every syllable wanders back from my papers toward the garden gate at Hampstead and the sound of your footstep upon the gravel.\nThe sea air here at Shanklin blows sharp and clear through the casement, and the cliffs stand bright against the channel light, yet all beauty seems borrowed and half-finished unless I imagine your eyes beside me to witness it. Friends speak wisely of patience and ambition as though the heart could be governed like a ledger, when in truth one steady thought of your hand outweighs every laurel crown in London.\nWrite to me often, my dearest Girl, even if your letter holds nothing grander than the color of the afternoon sky or the roses blooming beneath your window. Every folded sheet from your desk steadies my breath until evening, and I guard each line beside my pillow as the dearest treasure I possess.",
    closing: 'Ever yours,',
    signature: 'John Keats',
    provenance:
      'Public domain correspondence written in the summer of 1819 on the Isle of Wight, while John Keats longed for Fanny Brawne back in Hampstead.',
    archiveCode: 'MS. 1819.07.25',
    sceneImage: SCENE_IMAGES.keatsHampstead,
    sceneAlt:
      'Regency study window overlooking moonlit plum blossoms, with a glowing brass candle, inkwell, and parchment letter.',
    atmosphere: 'candle-blossoms',
    musicMood: 'regency-nocturne',
    musicTitle: 'Hampstead Nocturne in E-flat',
    musicSubtitle: 'Soft Fortepiano & Night Wind',
    accentHex: '#D97706',
    lightSource: { x: 0.65, y: 0.52, color: 'rgba(255, 194, 102, 0.42)' },
    beats: [
      { threshold: 0, caption: 'A single beeswax candle steadies against the midnight air.' },
      { threshold: 25, caption: 'Plum blossoms drift past the moonlit casement in Hampstead.' },
      { threshold: 50, caption: 'The inkwell gleams as the candle flame warms the mahogany desk.' },
      { threshold: 75, caption: 'Silver moonlight settles quietly across the windowpanes.' },
      { threshold: 100, caption: 'The letter is folded, sealed, and entrusted to the night post.' }
    ],
    hotspots: [
      { id: 'candle', xPercent: 65, yPercent: 52, label: 'Trim Candlelight', effect: 'warmth' },
      { id: 'window', xPercent: 36, yPercent: 34, label: 'Stir Night Breeze', effect: 'weather' },
      { id: 'desk', xPercent: 68, yPercent: 76, label: 'Gild Parchment', effect: 'shimmer' }
    ]
  },
  {
    id: 'eighties-brooklyn-1984',
    collection: 'black-heritage',
    era: 'black-heritage',
    eraLabel: '1980s Soul · Brooklyn',
    year: '1984',
    dateWritten: 'October 18, 1984',
    location: 'Stuyvesant Ave, Brooklyn',
    author: 'Marcus',
    recipient: 'Simone',
    title: 'Side A on Stuyvesant Ave',
    salutation: 'Dear Simone,',
    body:
      "I put your favorite slow record on Side A just as the streetlights clicked on down the brownstone block, and the amber leaves started blowing across the stairs like confetti. All week at work I kept thinking about the way you laugh when we share headphones on the train, leaning your head against my shoulder like the whole noisy city belonged to nobody but us.\nI made you a fresh cassette for your Sunday morning walk and left room on the table beside this letter for two mugs of peppermint tea. Even the kettle singing on the stove sounds patient tonight, as if the whole kitchen already knows your key will turn in the lock before the record reaches the last track.\nSometimes I catch myself smiling on the avenue just remembering how you always pause by Mrs. Holloway's stoop to admire the chrysanthemums, or how carefully you fold up the Sunday paper so we can argue gently over the arts section over pancakes. In a city that rushes people from Monday to Friday without ever letting them catch their breath, you make our little second-floor rooms feel like the safest harbor in Brooklyn.\nSo take your time getting home tonight, baby. Keep your coat buttoned tight against the October chill coming off the river; the fringed lamp is glowing by the window, the radiator is humming warm, and my heart is already waiting for you on the stairs.",
    closing: 'Always in your corner,',
    signature: 'Marcus',
    provenance:
      'An original 1980s African American romance vignette set among Brooklyn brownstones, vinyl records, and handwritten mixtape notes.',
    archiveCode: 'BH. 1984.10.18',
    threadId: 'exchange-brooklyn-1984',
    threadRole: 'original',
    pairedLetterId: 'eighties-brooklyn-reply-1984',
    postStatus: 'sent',
    postStatusNote: 'Left beside the newly labeled cassette tape',
    sceneImage: SCENE_IMAGES.eightiesBrownstone,
    sceneAlt:
      'Warm 1980s Brooklyn brownstone apartment window at autumn twilight, fringed brass lamp, vinyl records, and handwritten stationery.',
    atmosphere: 'candle-blossoms',
    musicMood: 'eighties-soul-rhodes',
    musicTitle: 'Brownstone Slow Jam · 1984',
    musicSubtitle: 'Warm Electric Rhodes & Autumn Breeze',
    accentHex: '#D97706',
    lightSource: { x: 0.77, y: 0.31, color: 'rgba(255, 195, 105, 0.44)' },
    beats: [
      { threshold: 0, caption: 'A fringed brass lamp warms the corner table as dusk settles.' },
      { threshold: 25, caption: 'Golden autumn leaves drift past the brownstone windows.' },
      { threshold: 50, caption: 'Streetlamps flicker to life all the way down Stuyvesant Avenue.' },
      { threshold: 75, caption: 'A slow soul record spins softly beside the cooling mug.' },
      { threshold: 100, caption: 'The letter is tucked beside a newly labeled cassette tape.' }
    ],
    hotspots: [
      { id: 'lamp', xPercent: 77, yPercent: 31, label: 'Warm Table Lamp', effect: 'warmth' },
      { id: 'leaves', xPercent: 39, yPercent: 28, label: 'Stir Autumn Leaves', effect: 'weather' },
      { id: 'vinyl', xPercent: 64, yPercent: 72, label: 'Catch Vinyl Sheen', effect: 'shimmer' }
    ]
  },
  {
    id: 'eighties-chicago-1987',
    collection: 'black-heritage',
    era: 'black-heritage',
    eraLabel: '1980s Parlor · South Side',
    year: '1987',
    dateWritten: 'November 4, 1987',
    location: 'Hyde Park, Chicago',
    author: 'Andre',
    recipient: 'Camille',
    title: 'Rain Beyond the Elevated Train',
    salutation: 'My sweet Camille,',
    body:
      "The November rain is tapping steadily against the bay windows while the late train rolls past the rooftops with all its yellow lights glowing through the mist. I just finished practicing my horn and set it back in its velvet case, yet the quiet room still feels tuned to the cadence of your voice.\nFolks around here talk like winter comes too fast off the lake, pulling the warmth straight out of the brickwork, but whenever I think of Sunday dinners at your mama's house and the way you hum in the kitchen while stirring the pot, every cold wind loses its edge.\nAfter the second set tonight, the guys wanted to linger over coffee on Forty-Seventh Street, yet all I wanted was to walk home under my umbrella, put on a quiet ballad, and tell you on real paper what words in a crowded hallway never give me space to say. Knowing you believe in every note I play gives my breath steadiness even on nights when the club is half empty.\nWrite me back whenever the night slows down and the house grows quiet. I keep every page you send folded neatly right inside my sheet music case so that wherever the road carries this band next spring, a piece of home travels beside my horn.",
    closing: 'With all the love I carry,',
    signature: 'Andre',
    provenance:
      'An original 1980s African American correspondence inspired by late-night South Side Chicago parlors, jazz brass, and rain-washed train windows.',
    archiveCode: 'BH. 1987.11.04',
    sceneImage: SCENE_IMAGES.eightiesJazzWindow,
    sceneAlt:
      '1980s South Side Chicago parlor looking out through rainy windows at a glowing elevated train, turntable, brass trumpet, and open letter.',
    atmosphere: 'cafe-rain',
    musicMood: 'chicago-jazz-ballad',
    musicTitle: 'South Side Brass Ballad',
    musicSubtitle: 'Muted Jazz Trumpet, Rhodes & Rain',
    accentHex: '#CA8A04',
    lightSource: { x: 0.94, y: 0.45, color: 'rgba(255, 195, 110, 0.4)' },
    beats: [
      { threshold: 0, caption: 'November rain streaks softly down the three-paned bay window.' },
      { threshold: 25, caption: 'Steam rises from the teacup beside the open lined notebook.' },
      { threshold: 50, caption: 'A late elevated train glides golden across the wet skyline.' },
      { threshold: 75, caption: 'Warm parlor lamps reflect across the polished walnut desk.' },
      { threshold: 100, caption: 'The finished letter rests quietly beside the brass horn.' }
    ],
    hotspots: [
      { id: 'parlorlamp', xPercent: 94, yPercent: 45, label: 'Warm Parlor Lamp', effect: 'warmth' },
      { id: 'elrain', xPercent: 52, yPercent: 42, label: 'Deepen City Rain', effect: 'weather' },
      { id: 'horn', xPercent: 25, yPercent: 78, label: 'Gild Brass Horn', effect: 'shimmer' }
    ]
  },
  {
    id: 'neighborhood-stoop-1992',
    collection: 'black-heritage',
    era: 'black-heritage',
    eraLabel: 'Neighborhood Soul · 1992',
    year: '1992',
    dateWritten: 'August 9, 1992',
    location: 'Lenox Block, Uptown',
    author: 'Malik',
    recipient: 'Nia',
    title: 'Sycamore Shade on the Stoop',
    salutation: 'Hey Nia,',
    body:
      "Even after the block settled down from the Sunday afternoon barbecue, I stayed out on the porch steps just to watch the sun drop behind the sycamore trees. Miss Evelyn waved from next door with a plate wrapped in foil, kids were still racing bikes past the fire hydrant, and somebody down the street had smooth basslines drifting out an open second-story window.\nEverybody on this block knows I have been walking different since the day you moved onto the avenue. Even the old heads playing checkers under the awning teased me yesterday because I nearly forgot my change at the corner store just waving across the street at you.\nYou bring a calm light to places that usually only know how to hustle, Nia, and around you I do not have to wear armor or pretend every day is easy. Watching you lean on the porch rail with your hair pinned up, talking to the little girls from down the hall about their schoolbooks, reminded me what real grace looks like in everyday clothes.\nI do not ever want to take a single ordinary afternoon with you for granted. Meet me out here tomorrow evening when the streetlights blink gold through the branches, and let us walk nowhere in particular with nowhere else we need to be.",
    closing: 'Yours for real,',
    signature: 'Malik',
    provenance:
      'An original Black neighborhood romance letter celebrating stoop culture, close-knit community warmth, and honest affection.',
    archiveCode: 'BH. 1992.08.09',
    sceneImage: SCENE_IMAGES.neighborhoodStoop,
    sceneAlt:
      'Golden-hour city neighborhood brick porch and brownstone stoop beneath sycamore trees, potted geraniums, rocking chair, and folded letter.',
    atmosphere: 'dawn-sunbeams',
    musicMood: 'eighties-soul-rhodes',
    musicTitle: 'Sunday Porch Rhodes',
    musicSubtitle: 'Warm Electric Keys & Summer Breeze',
    accentHex: '#B45309',
    lightSource: { x: 0.16, y: 0.34, color: 'rgba(255, 215, 140, 0.38)' },
    beats: [
      { threshold: 0, caption: 'Late-afternoon sunlight slants gold through the sycamore leaves.' },
      { threshold: 25, caption: 'Warm porch shadows stretch across the brick stoop and rocking chair.' },
      { threshold: 50, caption: 'Neighbors stroll slowly down the quiet flagstone sidewalk.' },
      { threshold: 75, caption: 'The parlor lamp inside begins to glow through the front glass.' },
      { threshold: 100, caption: 'Folded neatly on the round porch table before nightfall.' }
    ],
    hotspots: [
      { id: 'sunset', xPercent: 16, yPercent: 34, label: 'Deepen Golden Hour', effect: 'warmth' },
      { id: 'trees', xPercent: 45, yPercent: 22, label: 'Stir Sycamore Leaves', effect: 'weather' },
      { id: 'porch', xPercent: 62, yPercent: 78, label: 'Warm Porch Table', effect: 'shimmer' }
    ]
  },
  {
    id: 'neighborhood-corner-1998',
    collection: 'black-heritage',
    era: 'black-heritage',
    eraLabel: 'Neighborhood Soul · 1998',
    year: '1998',
    dateWritten: 'June 22, 1998',
    location: 'Cedar Park, Philadelphia',
    author: 'Darnell',
    recipient: 'Keisha',
    title: 'Gardenias on the Sill',
    salutation: 'To my Queen, Keisha,',
    body:
      "I picked up these white gardenias from the flower stand on the corner before the store closed, because the scent reminded me of how peaceful our little apartment feels after a long week of double shifts. I set them in a Mason jar right on the windowsill beside the amber lamp so the whole room greets you before you even unlace your shoes.\nLook out over the avenue right now and you can see folks heading home from the late shift, corner neon reflecting off the damp asphalt, and the whole neighborhood catching its breath at dusk. Even the buses sigh when they stop at the corner, as if Friday night finally gave everybody permission to rest.\nPeople write fancy poems in leather-bound books about castles and distant shores, yet I would rather fill up this ruled spiral notebook telling you how proud I am of the life we are building from scratch, brick by brick, right here on our own block. Every scrubbed pot, every saved receipt, every late-night laugh over leftovers is proof of what we carry together.\nRest your feet when you read this, Keisha. Dinner is staying warm in the oven, your favorite station is playing low in the front room, and tomorrow morning we do not have to set a single alarm.",
    closing: 'Holding you down always,',
    signature: 'Darnell',
    provenance:
      'An original Black cultural neighborhood love letter rooted in everyday devotion, pride, and late-evening city blocks.',
    archiveCode: 'BH. 1998.06.22',
    sceneImage: SCENE_IMAGES.neighborhoodCorner,
    sceneAlt:
      'Evening neighborhood apartment windowsill overlooking glowing corner streetlights, amber table lamp, white gardenias, and spiral notebook letter.',
    atmosphere: 'conservatory-fireflies',
    musicMood: 'eighties-soul-rhodes',
    musicTitle: 'Cedar Park Twilight',
    musicSubtitle: 'Soft Rhodes & Night Avenue',
    accentHex: '#B45309',
    lightSource: { x: 0.17, y: 0.52, color: 'rgba(255, 190, 95, 0.44)' },
    beats: [
      { threshold: 0, caption: 'An amber glass lamp lights the wooden sill above the corner block.' },
      { threshold: 25, caption: 'White gardenias freshen the warm air beside the open notebook.' },
      { threshold: 50, caption: 'Rowhouse windows glow softly along the darkening street.' },
      { threshold: 75, caption: 'Evening headlights trace quiet ribbons down the avenue.' },
      { threshold: 100, caption: 'Written straight from the heart across ruled notebook lines.' }
    ],
    hotspots: [
      { id: 'amberlamp', xPercent: 17, yPercent: 52, label: 'Brighten Glass Lamp', effect: 'warmth' },
      { id: 'street', xPercent: 58, yPercent: 48, label: 'Stir Evening Air', effect: 'weather' },
      { id: 'gardenias', xPercent: 82, yPercent: 55, label: 'Illuminate Gardenias', effect: 'shimmer' }
    ]
  },
  {
    id: 'behind-bars-1978',
    collection: 'behind-bars',
    era: 'behind-bars',
    eraLabel: 'Letters Behind Bars · 1978',
    year: '1978',
    dateWritten: 'October 29, 1978',
    location: 'North Wing, Quiet Night',
    author: 'Mateo',
    recipient: 'Elena',
    title: 'Moonlight Across the Iron',
    salutation: 'My dearest Elena,',
    body:
      "Lights went out down the corridor an hour ago, yet the full moon has climbed high enough to lay silver bars right across my wooden desk so I can finish this page to you. Everything in this wing grows hushed around midnight except the radiator pipes ticking softly and the distant hum of a train crossing the bridge two miles east.\nEvery time I read your last letter, I trace the crease of the envelope like it is a bridge back to our kitchen table. You wrote about our son learning to ride his bicycle without training wheels down the alley behind the bakery, and I sat on the edge of this bunk smiling for twenty straight minutes just picturing his scraped knees and proud grin.\nYou tell me to keep my head up and stay patient through the count of days, Elena, and I promise you that not one iron gate or concrete wall in this building can lock away the tenderness I keep for you both. Every morning at yard time I look toward the eastern fence where the sparrows gather and whisper a quiet prayer for your strength.\nHold onto my letters in that blue shoebox on the closet shelf until the morning I walk back through our own front door. Keep the porch light warm, kiss our boy's forehead before sleep, and trust that I am coming home whole.",
    closing: 'Counting every sunrise back to you,',
    signature: 'Mateo',
    provenance:
      'An original, deeply human letter written from confinement—honoring resilience, devotion, and hope across separation.',
    archiveCode: 'BB. 1978.10.29',
    sceneImage: SCENE_IMAGES.prisonMoonlight,
    sceneAlt:
      'Quiet stone cell interior at night with silver moonlight streaming through a high barred window onto a wooden desk, lined letter, and stamped envelope.',
    atmosphere: 'candle-blossoms',
    musicMood: 'harmonica-solitude',
    musicTitle: 'North Wing Harmonica Elegy',
    musicSubtitle: 'Solo Harmonica, Soft Guitar & Night Air',
    accentHex: '#64748B',
    lightSource: { x: 0.78, y: 0.14, color: 'rgba(205, 225, 255, 0.36)' },
    beats: [
      { threshold: 0, caption: 'Cool moonlight slants quietly through the high barred casement.' },
      { threshold: 25, caption: 'Shadows of iron soften across the worn wooden writing desk.' },
      { threshold: 50, caption: 'A sharpened pencil moves steadily across lined paper.' },
      { threshold: 75, caption: 'Silver beams settle upon the stamped and sealed envelope.' },
      { threshold: 100, caption: 'Ready for the morning mail call, carrying steady hope.' }
    ],
    hotspots: [
      { id: 'moon', xPercent: 78, yPercent: 14, label: 'Brighten Moonlight', effect: 'warmth' },
      { id: 'dust', xPercent: 48, yPercent: 46, label: 'Stir Still Air', effect: 'weather' },
      { id: 'envelope', xPercent: 52, yPercent: 72, label: 'Highlight Seal', effect: 'shimmer' }
    ]
  },
  {
    id: 'behind-bars-1864',
    collection: 'behind-bars',
    era: 'behind-bars',
    eraLabel: 'Letters Behind Bars · 1864',
    year: '1864',
    dateWritten: 'April 12, 1864',
    location: 'Stone Tower Casement',
    author: 'Thomas',
    recipient: 'Clara',
    title: 'Dawn Above the River Valley',
    salutation: 'My beloved Clara,',
    body:
      "At first light the valley mist lifts off the winding river far below this stone tower, and for a brief moment before the guard walks the hall with his lantern, I can almost imagine I am standing on the oak ridge behind our farm. The wild geese still fly northward along the bend just as they used to over our meadow pond in April.\nMy beeswax candle has burned nearly down to its brass dish, yet my hand is steady as I write to tell you that neither cold stone nor long months of waiting can dim what we share. Last night I dreamed so plainly of the cider press by the barn and the smell of woodsmoke rising from our chimney that I woke expecting to hear your footsteps on the floorboards.\nKeep the orchard watered if the spring turns dry, tell our daughters I carry their charcoal drawings folded gently inside my coat pocket near my heart, and remind young Samuel to mend the lower rail of the pasture fence before summer storms arrive.\nTrust that the same golden sun rising over this misty river shines straight upon your doorstep at home, Clara. No distance or iron bar can divide two souls bound in patience, and by God's mercy I shall sit beside our hearth again before the autumn apples turn red.",
    closing: 'Faithfully yours in every hour,',
    signature: 'Thomas',
    provenance:
      'An original 19th-century prisoner correspondence vignette evoking quiet fortitude, wartime separation, and enduring family devotion.',
    archiveCode: 'BB. 1864.04.12',
    sceneImage: SCENE_IMAGES.prisonFortress,
    sceneAlt:
      '19th-century stone tower barred window at dawn overlooking misty mountains and river valley, with brass candlestick, pewter inkpot, and parchment.',
    atmosphere: 'dawn-sunbeams',
    musicMood: 'solitude-strings',
    musicTitle: 'Valley Dawn Adagio',
    musicSubtitle: 'Warm Cello Drone & Morning Breeze',
    accentHex: '#B45309',
    lightSource: { x: 0.22, y: 0.42, color: 'rgba(255, 222, 168, 0.36)' },
    beats: [
      { threshold: 0, caption: 'First amber dawn breaks above the misty river valley.' },
      { threshold: 25, caption: 'A low beeswax candle flickers beside the leather journal.' },
      { threshold: 50, caption: 'Golden morning rays reach across the rough wooden table.' },
      { threshold: 75, caption: 'Valley fog parts gently beyond the iron-barred casement.' },
      { threshold: 100, caption: 'Sealed in crimson wax beneath the waking mountain sky.' }
    ],
    hotspots: [
      { id: 'candle', xPercent: 89, yPercent: 64, label: 'Trim Candle Flame', effect: 'warmth' },
      { id: 'valley', xPercent: 22, yPercent: 42, label: 'Lift Valley Mist', effect: 'weather' },
      { id: 'parchment', xPercent: 65, yPercent: 75, label: 'Gild Parchment', effect: 'shimmer' }
    ]
  },
  {
    id: 'cinema-mughal-1654',
    collection: 'indian-cinema',
    era: 'indian-cinema',
    eraLabel: 'Royal Court Era · Indian Heritage',
    year: '1654',
    dateWritten: 'Sharad Purnima, 1654',
    location: 'Agra, Banks of the Yamuna',
    author: 'Zafar',
    recipient: 'Noorjehan',
    title: 'Diyas Along the Yamuna',
    salutation: 'Mere Humnafas,',
    body:
      "Every evening as the Yamuna turns to liquid silver beneath the crescent moon, I light seven brass diyas along the carved marble jharokha so the river wind might carry their warmth toward your distant courtyard. Even the oldest poets of the city fall silent beside the fountains when your name rises like an unfinished ghazal on the night air.\nTell me, when the monsoon clouds gather in heavy indigo above the palace gardens and crimson rose petals drift across your embroidered veil, do you still keep the dried sprig of jasmine I pressed inside your volume of verse? I remember the way the brass lamps reflected in your eyes that evening in the pavilion when neither of us dared break the stillness.\nThe courtiers spend their hours chasing titles and whispers in the gilded halls, yet I would trade every marble arch in Agra for a single quiet hour sitting beside you on the garden steps listening to the distant sitar. Here on my desk, the scent of rose attar clings to the edge of this scroll as though memory itself refuses to fade.\nDistance is only a thin silk curtain woven of waiting hours, Noorjehan; behind it, every heartbeat still answers yours. Keep one lamp burning at your lattice until the autumn roads clear and my horse turns homeward along the river.",
    closing: 'Yours through every season,',
    signature: 'Zafar',
    provenance:
      'An original poetic vignette inspired by classical North Indian court literature and timeless heritage romances.',
    archiveCode: 'IND. 1654.10.14',
    sceneImage: SCENE_IMAGES.mughalCourtyard,
    sceneAlt:
      'Carved white marble Mughal jharokha balcony at twilight overlooking the Yamuna, glowing brass oil diyas, rose petals, and parchment scroll.',
    atmosphere: 'candle-blossoms',
    musicMood: 'raga-yaman-bansuri',
    musicTitle: 'Raga Yaman · Moonlit Jharokha',
    musicSubtitle: 'Bansuri Flute, Tanpura & Night Wind',
    accentHex: '#B45309',
    lightSource: { x: 0.62, y: 0.72, color: 'rgba(255, 190, 95, 0.45)' },
    beats: [
      { threshold: 0, caption: 'Brass oil diyas flicker softly along the marble balustrade.' },
      { threshold: 25, caption: 'Crimson rose petals drift over the embroidered divan.' },
      { threshold: 50, caption: 'Evening mist rises gently from the Yamuna gardens below.' },
      { threshold: 75, caption: 'A crescent moon illuminates the distant domes in silver.' },
      { threshold: 100, caption: 'The scroll is rolled in silk and scented with attar of rose.' }
    ],
    hotspots: [
      { id: 'diya', xPercent: 62, yPercent: 72, label: 'Brighten Brass Diyas', effect: 'warmth' },
      { id: 'river', xPercent: 22, yPercent: 34, label: 'Stir Yamuna Breeze', effect: 'weather' },
      { id: 'scroll', xPercent: 77, yPercent: 74, label: 'Scatter Rose Petals', effect: 'shimmer' }
    ]
  },
  {
    id: 'cinema-bombay-1956',
    collection: 'indian-cinema',
    era: 'indian-cinema',
    eraLabel: '1950s Golden Bombay',
    year: '1956',
    dateWritten: 'July 19, 1956',
    location: 'Marine Drive, Bombay',
    author: 'Devendra',
    recipient: 'Meenakshi',
    title: 'Monsoon Along the Promenade',
    salutation: 'My dearest Meenakshi,',
    body:
      "The July monsoon has turned the entire curve of the seafront promenade into a string of trembling amber reflections, and from this old veranda I can hear the Arabian Sea breathing against the dark stone seawall. Down below, black taxis splash through silver puddles while vendors huddle beneath striped awnings beside glowing tea stalls.\nYesterday we shared one black umbrella along this very pavement while the rain drenched our shoulders and an old gramophone played a wistful tune from an upstairs shuttered window. You laughed when the sea wind flipped the umbrella ribs upward, and for one breathless minute even the thunder seemed to pause just to listen.\nToday my porcelain cup of cardamom chai grows cold beside the brass horn of the record player as I write down everything I lost the courage to say between those sudden thunderclaps. Every song on the evening radio sounds incomplete when there is no second teacup resting opposite mine across the marble table.\nCome back to Bombay before the rains pass over the coast, Meenakshi, for even this restless seaside city feels half-asleep without the warmth of your laughter echoing down the veranda.",
    closing: 'Waiting by the sea,',
    signature: 'Devendra',
    provenance:
      'An original nostalgic vignette celebrating the golden-era monsoon romances of 1950s Bombay cinema, gramophone melodies, and seaside verandas.',
    archiveCode: 'IND. 1956.07.19',
    sceneImage: SCENE_IMAGES.bombayMonsoon,
    sceneAlt:
      '1950s Bombay Art Deco balcony during monsoon rain overlooking coastal streetlamps, Arabian Sea waves, a brass gramophone, and steaming chai.',
    atmosphere: 'cafe-rain',
    musicMood: 'bombay-waltz',
    musicTitle: 'Monsoon Promenade 1956',
    musicSubtitle: 'Indian Harmonium, Soft Tabla & Rain',
    accentHex: '#D97706',
    lightSource: { x: 0.79, y: 0.14, color: 'rgba(255, 200, 120, 0.4)' },
    beats: [
      { threshold: 0, caption: 'Warm monsoon rain sweeps across the curved seaside promenade.' },
      { threshold: 25, caption: 'Steam curls from a porcelain cup of masala chai beside the pen.' },
      { threshold: 50, caption: 'The brass gramophone catches the golden veranda ceiling lamp.' },
      { threshold: 75, caption: 'Two umbrellas pass slowly beneath the shimmering streetlamps.' },
      { threshold: 100, caption: 'Your letter waits tucked beside a cherished vinyl record.' }
    ],
    hotspots: [
      { id: 'lamp', xPercent: 79, yPercent: 14, label: 'Warm Veranda Lamp', effect: 'warmth' },
      { id: 'monsoon', xPercent: 28, yPercent: 36, label: 'Deepen Monsoon Rain', effect: 'weather' },
      { id: 'gramophone', xPercent: 83, yPercent: 62, label: 'Spin Gramophone Glow', effect: 'shimmer' }
    ]
  },
  {
    id: 'cinema-shimla-1974',
    collection: 'indian-cinema',
    era: 'indian-cinema',
    eraLabel: '1970s Hill Station',
    year: '1974',
    dateWritten: 'October 11, 1974',
    location: 'Summer Hill, Shimla',
    author: 'Kabir',
    recipient: 'Nandini',
    title: 'A Letter from the Mountain Train',
    salutation: 'Priya Nandini,',
    body:
      "As the evening hill train winds past the tall cedar ridges with its tiny golden windows glowing through the drifting mist, I always pause my pen on this wooden veranda to watch it disappear slowly around the bend. Its gentle whistle echoes twice across the gorge before the pine forest swallows the sound back into twilight.\nThe damp deodar needles smell of autumn rain and hearth woodsmoke, and every blue-bordered airmail envelope I send down the valley carries a quiet piece of these serene hills straight to your doorstep. Whenever clouds roll through the open doorway of this cottage, I wrap myself in the wool shawl you knitted last winter and read your previous letters beside the storm lantern.\nDo not worry about the steep miles between these quiet mountains and the warm plains below; distance cannot touch what took root on the afternoon we stood together on the timber platform and watched soft valley clouds drift right through the silent railway station.\nKeep this chitti tucked safely near your bedside lamp, Nandini, and look out toward the northern hills at dusk. When the cedar blossoms open in April, I will board that morning train descending from the summit and walk back into your courtyard before sunset.",
    closing: 'Forever yours,',
    signature: 'Kabir',
    provenance:
      'An original mountain-valley correspondence inspired by the nostalgic 1970s hill-station romances of Indian cinema.',
    archiveCode: 'IND. 1974.10.11',
    sceneImage: SCENE_IMAGES.shimlaMist,
    sceneAlt:
      '1970s Shimla cedar veranda at misty twilight with a warm hurricane lantern, airmail letter, and a glowing vintage mountain train.',
    atmosphere: 'twilight-rain',
    musicMood: 'shimla-santoor',
    musicTitle: 'Raga Pahadi · Cedar Valley',
    musicSubtitle: 'Kashmiri Santoor, Tanpura & Mist',
    accentHex: '#D97706',
    lightSource: { x: 0.71, y: 0.63, color: 'rgba(255, 195, 95, 0.44)' },
    beats: [
      { threshold: 0, caption: 'Blue cedar mist drifts across the quiet wooden veranda in Shimla.' },
      { threshold: 25, caption: 'A brass hurricane lantern warms the ink bottle and airmail sheets.' },
      { threshold: 50, caption: 'The mountain train glows amber as it curves along the deodar ridge.' },
      { threshold: 75, caption: 'Distant valley lights shimmer gently beneath the twilight clouds.' },
      { threshold: 100, caption: 'Stamped for the morning mail descending toward the plains.' }
    ],
    hotspots: [
      { id: 'lantern', xPercent: 71, yPercent: 63, label: 'Brighten Storm Lantern', effect: 'warmth' },
      { id: 'mist', xPercent: 45, yPercent: 32, label: 'Stir Mountain Rain', effect: 'weather' },
      { id: 'train', xPercent: 74, yPercent: 39, label: 'Follow Train Lights', effect: 'shimmer' }
    ]
  },
  {
    id: 'cinema-punjab-1995',
    collection: 'indian-cinema',
    era: 'indian-cinema',
    eraLabel: '1990s Evergreen Cinema',
    year: '1995',
    dateWritten: 'February 14, 1995',
    location: 'Countryside Haveli, Punjab',
    author: 'Rohan',
    recipient: 'Ananya',
    title: 'Golden Mustard Fields at Dawn',
    salutation: 'My dearest Ananya,',
    body:
      "At sunrise the endless yellow mustard fields stretch like a sunlit sea beyond the carved sandstone arches of our old haveli courtyard, swaying in the cool morning breeze as if waiting impatiently for the sound of your footsteps. Everywhere I look, bright orange marigolds spill from earthen pots along the steps while white pigeons wheel above the rooftops.\nMy grandmother came out to the veranda just now with warm brass tumblers of sweet milk and teased me because I have been sitting at this wooden desk since before the roosters called, crossing out lines and beginning again so every sentence rings honest. She says even the morning breeze knows who this letter is traveling to.\nPeople say a true promise spoken between two hearts needs no written witness, Ananya, yet I am setting every word down on paper so you can hold it close whenever the busy world tries to hurry us apart or cast doubt across our path. Every row of golden blooms outside these walls reminds me of the quiet joy shining in your eyes.\nMeet me at the turn of the footpath where the sarson blooms brightest beside the banyan tree, and we will walk home together slowly beneath the open morning sky.",
    closing: 'Always waiting for you,',
    signature: 'Rohan',
    provenance:
      'An original pastoral romance inspired by the beloved 1990s countryside cinema era celebrated across India.',
    archiveCode: 'IND. 1995.02.14',
    sceneImage: SCENE_IMAGES.punjabMustard,
    sceneAlt:
      'Sandstone haveli veranda in Punjab at golden dawn looking across blooming yellow mustard fields, marigolds, and a wooden writing desk.',
    atmosphere: 'courtyard-petals',
    musicMood: 'punjab-sitar',
    musicTitle: 'Raga Bhupali · Sarson Dawn',
    musicSubtitle: 'Plucked Sitar, Tabla & Morning Breeze',
    accentHex: '#CA8A04',
    lightSource: { x: 0.67, y: 0.35, color: 'rgba(255, 220, 130, 0.42)' },
    beats: [
      { threshold: 0, caption: 'First golden sunlight spills over the blooming mustard fields of Punjab.' },
      { threshold: 25, caption: 'Bright marigold petals drift past the carved sandstone pillars.' },
      { threshold: 50, caption: 'The oil lamp and feather quill catch the warm morning glow.' },
      { threshold: 75, caption: 'A gentle breeze ripples across the yellow horizon.' },
      { threshold: 100, caption: 'The letter rests beside fresh marigolds, ready to be delivered.' }
    ],
    hotspots: [
      { id: 'sunrise', xPercent: 67, yPercent: 35, label: 'Deepen Dawn Sun', effect: 'warmth' },
      { id: 'marigolds', xPercent: 89, yPercent: 68, label: 'Scatter Marigolds', effect: 'weather' },
      { id: 'desk', xPercent: 18, yPercent: 78, label: 'Gild Courtyard Desk', effect: 'shimmer' }
    ]
  },
  {
    id: 'beethoven-beloved-1812',
    collection: 'world',
    era: '19th',
    eraLabel: '19th Century',
    year: '1812',
    dateWritten: 'July 6, 1812',
    location: 'Teplitz, Bohemia',
    author: 'Ludwig van Beethoven',
    recipient: 'Beloved Friend',
    title: 'Ever Thine, Ever Mine',
    salutation: 'My angel, my all, my very self,',
    body:
      "My angel, my all, my very self - only a few words today, written swiftly with pencil before dawn while my heart overflows far beyond what ink can hold. Though still in bed, my thoughts go out to you, my Immortal Beloved, now and then joyfully, then sadly, waiting to learn whether or not fate will hear us. I can live only wholly with you or not at all; yes, I am resolved to wander so long away from you until I can fly to your arms and say that I am really at home with you.\nWhy this deep sorrow when necessity speaks? Can our love endure except by sacrifices, by not demanding everything from one another? Can you change the fact that you are not wholly mine, nor I wholly yours? Oh God, look out upon the quiet beauty of nature and compose your mind to what must be.\nLove demands everything and that very justly: thus it is to me with you, and to you with me. Only you forget so easily that I must live for me and for you; if we were wholly united you would feel the pain of it as little as I. My journey was fearful; I did not reach here until four o'clock yesterday morning, through forest paths torn by summer rain.\nBe calm, love me; today, yesterday, what tearful longings for you, my life, my all, farewell. Oh continue to love me, never misjudge the most faithful heart of your beloved. Even here in silent Teplitz, every beat of this restless music returns to you alone.",
    closing: 'Ever thine, ever mine, ever ours,',
    signature: 'L.',
    provenance:
      'A fresh public-domain rendering of Beethoven’s celebrated 1812 letter discovered in a private drawer in Vienna in 1827.',
    archiveCode: 'MS. 1812.07.06',
    postStatus: 'never-sent',
    postStatusNote: 'Discovered unsealed in a private drawer after his death in 1827',
    sceneImage: SCENE_IMAGES.beethovenTeplitz,
    sceneAlt:
      'Bohemian spa town avenue at twilight after summer rain, with glowing amber lanterns reflecting across wet cobblestones.',
    atmosphere: 'twilight-rain',
    musicMood: 'beethoven-sonata',
    musicTitle: 'Teplitz Classical Piano Sonata',
    musicSubtitle: 'Classical Grand Piano & Summer Rain',
    accentHex: '#E09F3E',
    lightSource: { x: 0.81, y: 0.49, color: 'rgba(255, 180, 90, 0.38)' },
    beats: [
      { threshold: 0, caption: 'Rain lingers over the cobblestones of Teplitz at dusk.' },
      { threshold: 25, caption: 'Carriage lanterns flicker along the colonnade.' },
      { threshold: 50, caption: 'Warm parlor light spills through tall arched windows.' },
      { threshold: 75, caption: 'Evening clouds part gently above the distant carriage road.' },
      { threshold: 100, caption: 'Three penciled pages rest quietly, never quite sent.' }
    ],
    hotspots: [
      { id: 'lantern', xPercent: 81, yPercent: 49, label: 'Brighten Streetlamps', effect: 'warmth' },
      { id: 'sky', xPercent: 48, yPercent: 22, label: 'Summon Summer Rain', effect: 'weather' },
      { id: 'cobble', xPercent: 52, yPercent: 82, label: 'Ripple Reflections', effect: 'shimmer' }
    ]
  },
  {
    id: 'adams-abigail-1776',
    collection: 'world',
    era: '18th',
    eraLabel: '18th Century',
    year: '1776',
    dateWritten: 'May 7, 1776',
    location: 'Braintree, Massachusetts',
    author: 'Abigail Adams',
    recipient: 'John Adams',
    title: 'The Tenderest Regards',
    salutation: 'Dearest Friend,',
    body:
      "How many are the solitary hours I spend, ruminating upon the past, and anticipating the future, whilst you overwhelmed with the cares of State, have but few moments you can devote to any individual. All domestic pleasures and enjoyments are absorbed in the great and important duty you owe your Country, for our Country is as it were a secondary God, and the First and greatest parent. It is to be preferred to Parents, Wives, Children, Friends, and all things, the Gods only excepted.\nYet if a woman does not hold the same sentiments, I must acknowledge it is hard to be so long separated from one who holds every tender avenue to my heart. Our little garden begins to put forth fresh green along the stone wall, and the orchard trees promise abundant blossom, though the quiet rooms at sunset remind me keenly how silent the hearth feels without your voice.\nOur children ask every morning when their father may ride back over the hill from Philadelphia, and I comfort them with stories of the great work you and your companions carry forward for generations yet unborn. Still, in the quiet stillness before daybreak, when the bay mist lifts and the ink stands fresh upon this oak desk, I allow myself the simple wish of a wife longing for her dearest companion.\nCome when duty permits, my beloved friend, and bring with you that gentle cheerfulness which turns every anxious care into peace, and makes our modest roof richer than any palace in Europe.",
    closing: 'Yours with the tenderest regards,',
    signature: 'Abigail Adams',
    provenance:
      'Public domain correspondence from the Braintree letters exchanged between Abigail and John Adams in May 1776.',
    archiveCode: 'MS. 1776.05.07',
    sceneImage: SCENE_IMAGES.adamsBraintree,
    sceneAlt:
      '18th-century New England colonial study at dawn, overlooking coastal hills with a feather quill on an oak writing desk.',
    atmosphere: 'dawn-sunbeams',
    musicMood: 'colonial-harpsichord',
    musicTitle: 'Braintree Dawn Prelude',
    musicSubtitle: 'Plucked Harpsichord & Hearth',
    accentHex: '#C88A36',
    lightSource: { x: 0.24, y: 0.42, color: 'rgba(255, 224, 165, 0.35)' },
    beats: [
      { threshold: 0, caption: 'First light breaks quietly over the coastal hills of Braintree.' },
      { threshold: 25, caption: 'Morning sunbeams drift across the worn oak writing desk.' },
      { threshold: 50, caption: 'Embers crackle softly beneath the iron hearth kettle.' },
      { threshold: 75, caption: 'Golden dust motes rise above the pewter inkstand.' },
      { threshold: 100, caption: 'The letter awaits the rider bound for Philadelphia.' }
    ],
    hotspots: [
      { id: 'hearth', xPercent: 90, yPercent: 68, label: 'Stoke Hearth Embers', effect: 'warmth' },
      { id: 'bay', xPercent: 21, yPercent: 43, label: 'Lift Morning Mist', effect: 'weather' },
      { id: 'quill', xPercent: 49, yPercent: 52, label: 'Catch Sunbeams', effect: 'shimmer' }
    ]
  },
  {
    id: 'prague-cafe-1920',
    collection: 'world',
    era: '20th',
    eraLabel: 'Early 20th Century',
    year: '1920',
    dateWritten: 'August 14, 1920',
    location: 'Old Town, Prague',
    author: 'Karel',
    recipient: 'Helena',
    title: 'An Open Window in the Rain',
    salutation: 'Dear Helena,',
    body:
      "It is strange how a single letter can quiet an entire evening of restless thought. Outside my tall window the rain moves steadily across the slate roofs of Old Town, and the streetlamps below turn every wet puddle along the square into a small mirror of trembling gold.\nYou ask what your presence means to me in this uncertain season: it is the quiet room where I no longer have to explain my silence or guard every sentence before speaking it aloud. Yesterday I walked past the stone bridge as evening mist drifted off the river, half believing I might glimpse your grey wool coat waiting beneath the archway.\nWhen I open your pages beside this marble table, the steep distance between our two cities narrows to the breadth of a teacup, with two porcelain saucers cooling slowly between us as we speak until midnight. Even the waiter at the corner desk knows by now not to clear away my inkstand until the chimes strike ten.\nWrite whatever enters your heart without weighing every comma, Helena. Tell me how the chestnut trees look along your street after dusk, and remember that here across the rain-washed roofs, someone keeps an unhurried lamp lit just for your reply.",
    closing: 'With all my heart,',
    signature: 'Karel',
    provenance:
      'An original early-20th-century epistolary vignette inspired by the quiet literary cafe culture of Central Europe.',
    archiveCode: 'ARC. 1920.08.14',
    sceneImage: SCENE_IMAGES.pragueCafe,
    sceneAlt:
      'Rain-streaked Prague cafe window at dusk overlooking misty cobblestone streets, gas lamps, a steaming teacup, and open pages.',
    atmosphere: 'cafe-rain',
    musicMood: 'prague-nocturne',
    musicTitle: 'Vltava Twilight Nocturne',
    musicSubtitle: 'Muted Felt Piano & Cafe Rain',
    accentHex: '#D49A45',
    lightSource: { x: 0.79, y: 0.36, color: 'rgba(255, 200, 120, 0.38)' },
    beats: [
      { threshold: 0, caption: 'Dusk rain traces thin silver threads down the cafe pane.' },
      { threshold: 25, caption: 'Steam curls softly from the porcelain cup on the marble table.' },
      { threshold: 50, caption: 'Gas streetlamps bloom amber through the Prague fog.' },
      { threshold: 75, caption: 'Footsteps fade along the wet cobblestones toward the square.' },
      { threshold: 100, caption: 'The ink dries cleanly beside a cooling cup of tea.' }
    ],
    hotspots: [
      { id: 'gaslamp', xPercent: 80, yPercent: 35, label: 'Warm Gaslight', effect: 'warmth' },
      { id: 'rainpane', xPercent: 36, yPercent: 45, label: 'Deepen Window Rain', effect: 'weather' },
      { id: 'teacup', xPercent: 52, yPercent: 76, label: 'Swirl Tea Steam', effect: 'shimmer' }
    ]
  },
  {
    id: 'browning-robert-1846',
    collection: 'world',
    era: '19th',
    eraLabel: '19th Century',
    year: '1846',
    dateWritten: 'January 15, 1846',
    location: 'Wimpole Street, London',
    author: 'Elizabeth Barrett Browning',
    recipient: 'Robert Browning',
    title: 'Jasmine Through the Glasshouse',
    salutation: 'My dearest Friend,',
    body:
      "When I tell you that your letters come to me like sudden sunlight through winter glass, you will smile at my plainness of speech, yet it is the simplest truth I know. All through these quiet months inside the Wimpole Street house, I had grown accustomed to measuring seasons only by the frost creeping along the panes and the slow turning of books beside my chair.\nEvery evening while twilight gathers among the conservatory ferns and white jasmine, I return to your pages as a weary traveler returns to a warm hearth after a long journey across open moorland. You write with such generous fire and clarity that even the dim January afternoon seems reluctant to darken while I read your hand.\nYou have given back to my quiet hours a music I scarcely hoped to hear again in this lifetime, teaching me that courage and tenderness may walk hand in hand without trembling before tomorrow. Sometimes I lay your open sheets beside the potted blooms just to wonder how two souls who spoke so long only through ink could recognize one another so completely.\nDo not doubt what you have awakened here, Robert. Whatever spring may ask of our patience, I meet it with steadier breath because your voice walks beside every thought I write.",
    closing: 'Ever and wholly yours,',
    signature: 'Elizabeth',
    provenance:
      'Inspired by the celebrated 1845-1846 public-domain correspondence of poets Elizabeth Barrett Browning and Robert Browning.',
    archiveCode: 'MS. 1846.01.15',
    sceneImage: SCENE_IMAGES.conservatoryJasmine,
    sceneAlt:
      'English glass conservatory at golden twilight filled with climbing white jasmine, ferns, an oil lamp, and writing stationery.',
    atmosphere: 'conservatory-fireflies',
    musicMood: 'victorian-piano',
    musicTitle: 'Conservatory Dusk Reverie',
    musicSubtitle: 'Classical Grand Piano & Garden Evening',
    accentHex: '#CA8A04',
    lightSource: { x: 0.5, y: 0.56, color: 'rgba(255, 210, 125, 0.42)' },
    beats: [
      { threshold: 0, caption: 'Twilight settles over the glasshouse and white jasmine vines.' },
      { threshold: 25, caption: 'A brass oil lamp casts amber warmth across the linen sheets.' },
      { threshold: 50, caption: 'Evening fireflies drift slowly among the conservatory ferns.' },
      { threshold: 75, caption: 'Blue English dusk deepens beyond the iron-framed glass.' },
      { threshold: 100, caption: 'Sealed beneath the scent of night-blooming jasmine.' }
    ],
    hotspots: [
      { id: 'oillamp', xPercent: 50, yPercent: 54, label: 'Turn Up Lamp Wick', effect: 'warmth' },
      { id: 'garden', xPercent: 78, yPercent: 42, label: 'Wake Fireflies', effect: 'weather' },
      { id: 'stationery', xPercent: 48, yPercent: 76, label: 'Illuminate Pages', effect: 'shimmer' }
    ]
  },
  {
    id: 'coyoacan-courtyard-1938',
    collection: 'world',
    era: '20th',
    eraLabel: 'Early 20th Century',
    year: '1938',
    dateWritten: 'July 18, 1938',
    location: 'Coyoacan, Mexico City',
    author: 'Lucia',
    recipient: 'Mateo',
    title: 'Sunlight on the Blue Wall',
    salutation: 'Mateo, my love,',
    body:
      "Here in the quiet blue courtyard, the afternoon sun moves slowly across the crimson bougainvillea spilling over the terracotta wall, and every bright petal drifting onto the flagstones reminds me of the courage it takes to love without fear. Around noon the doves settled along the eaves, cooing softly while I mixed fresh cobalt pigment by the doorway.\nOn the carved wooden table beside my brushes and open inkpot, the dappled shadows of the fig leaves dance across this rough cotton paper as I trace every curve of your name. Yesterday I sketched the way light catches your collar when you lean forward to examine an unfinished canvas, then folded the drawing safely inside my journal.\nDistance may stretch between our two studios for a season while commissions keep you away in the northern hills, Mateo, yet I never feel truly alone when morning breaks over these painted walls. I set two clay cups upon the table out of habit and laugh softly at myself before returning to work.\nWhenever your boots echo again on the gravel beyond this sunlit doorway, my heart will greet you with the same unhurried warmth as the afternoon light that never leaves our garden.",
    closing: 'Forever yours,',
    signature: 'Lucia',
    provenance:
      'An original 1930s epistolary vignette inspired by sunlit artist courtyards in Coyoacan, Mexico City.',
    archiveCode: 'ARC. 1938.07.18',
    sceneImage: SCENE_IMAGES.coyoacanCourtyard,
    sceneAlt:
      'Sunlit courtyard in Coyoacan with cobalt blue walls, crimson bougainvillea vines, and a carved wooden writing table.',
    atmosphere: 'courtyard-petals',
    musicMood: 'coyoacan-guitar',
    musicTitle: 'Coyoacan Courtyard Serenata',
    musicSubtitle: 'Spanish Classical Guitar & Warm Breeze',
    accentHex: '#B91C1C',
    lightSource: { x: 0.68, y: 0.55, color: 'rgba(255, 225, 160, 0.35)' },
    beats: [
      { threshold: 0, caption: 'Afternoon sunlight warms the cobalt walls of Coyoacan.' },
      { threshold: 25, caption: 'Crimson bougainvillea petals drift across the flagstones.' },
      { threshold: 50, caption: 'Dappled tree shadows sway softly over the carved wooden table.' },
      { threshold: 75, caption: 'Golden warmth gathers around the stoneware vase of blossoms.' },
      { threshold: 100, caption: 'A bright crimson petal rests beside the finished letter.' }
    ],
    hotspots: [
      { id: 'sunlight', xPercent: 62, yPercent: 52, label: 'Deepen Golden Sun', effect: 'warmth' },
      { id: 'vines', xPercent: 35, yPercent: 28, label: 'Scatter Petals', effect: 'weather' },
      { id: 'table', xPercent: 68, yPercent: 68, label: 'Stir Leaf Shadows', effect: 'shimmer' }
    ]
  },
  {
    id: 'diplomatic-embassy-1891',
    collection: 'diplomatic',
    era: 'diplomatic',
    eraLabel: 'Diplomatic Dispatch · 1891',
    year: '1891',
    dateWritten: 'December 12, 1891',
    location: 'Winter Legation, Vienna',
    author: 'Envoy Henri',
    recipient: 'Claire',
    title: 'Snowfall Over the Legation',
    salutation: 'My dearest Claire,',
    body:
      "All evening the ministers debated borders, tariffs, and polite clauses beneath the crystal chandeliers, yet the moment the heavy oak doors closed and the palace courtyard fell silent under fresh snow, my desk belonged solely to you. Even the stiffest envoy in Vienna seemed eager tonight to escape into his waiting carriage before the bells struck midnight.\nBehind the heavy crimson drapes of the legation study, the wrought-iron balcony railings are lined cleanly with frost and the streetlamps glow like amber beacons through drifting flurries. I poured a single glass of warm spiced wine and stood by the tall window watching an imaginary coach draw up along the empty lane below.\nI have just pressed the official legation seal upon the evening courier pouch for Paris, keeping this unsealed sheet beside my crackling hearth fire for a far warmer journey home to your hands. Across long tables of treaties and ink, statesmen pretend nations move by cold arithmetic alone, yet every wise compromise I sign owes something to the patience you taught me.\nNo parchment ever stamped in this capital carries half the quiet certainty I hold for the spring afternoon when we step through our own garden gate together again, Claire.",
    closing: 'With steadfast devotion,',
    signature: 'Henri',
    provenance:
      'An original late-19th-century diplomatic correspondence vignette set inside a winter European legation after evening state dispatches.',
    archiveCode: 'DIP. 1891.12.12',
    sceneImage: SCENE_IMAGES.diplomaticEmbassy,
    sceneAlt:
      'Late-19th-century European embassy study at night during gentle snowfall, velvet drapes, green banker lamp, wax-sealed diplomatic dispatch, and hearth fire.',
    atmosphere: 'candle-blossoms',
    musicMood: 'diplomatic-chamber',
    musicTitle: 'Legation Salon Nocturne',
    musicSubtitle: 'Chamber Strings & Hearth Warmth',
    accentHex: '#881D2B',
    lightSource: { x: 0.49, y: 0.56, color: 'rgba(255, 210, 130, 0.42)' },
    beats: [
      { threshold: 0, caption: 'Snow drifts silently past the tall arched embassy windows.' },
      { threshold: 25, caption: 'Hearth embers warm the walnut desk beside the green lamp.' },
      { threshold: 50, caption: 'Crimson sealing wax gleams beside the silver dispatch inkstand.' },
      { threshold: 75, caption: 'Courtyard gas lamps shimmer softly through the falling snow.' },
      { threshold: 100, caption: 'Folded in silk ribbon for the morning diplomatic pouch.' }
    ],
    hotspots: [
      { id: 'hearth', xPercent: 92, yPercent: 67, label: 'Stoke Embassy Hearth', effect: 'warmth' },
      { id: 'snow', xPercent: 20, yPercent: 32, label: 'Stir Winter Snowfall', effect: 'weather' },
      { id: 'seal', xPercent: 58, yPercent: 72, label: 'Gild Wax Seal', effect: 'shimmer' }
    ]
  },
  {
    id: 'diplomatic-consulate-1924',
    collection: 'diplomatic',
    era: 'diplomatic',
    eraLabel: 'Maritime Consulate · 1924',
    year: '1924',
    dateWritten: 'September 3, 1924',
    location: 'Coastal Consulate, Lisbon',
    author: 'Consul Arthur',
    recipient: 'Beatrice',
    title: 'Lanterns on the Harbor',
    salutation: 'Dearest Beatrice,',
    body:
      "From the stone veranda of the consulate I can count the riding lights of four ocean steamers anchored quietly in the bay while the distant headland lighthouse sweeps its calm gold arc across the dark Atlantic water. The harbor bells rang nine o'clock across the rooftops a moment ago, and the tide has begun turning gently beneath the quay.\nMy spectacles rest folded atop the thick ledger of maritime trade papers and customs manifests I finished an hour ago, because tonight the warm sea wind feels far too gentle for ink spent on anything except telling you how deeply I miss the cadence of your voice. Earlier this afternoon a mail packet from Bristol dropped anchor by the breakwater, though the clerk brought no blue envelope bearing your graceful script.\nEvery ship that clears the stone breakwater at sunrise carries official dispatches bound northward toward home, yet this single linen envelope sealed carefully beside my brass quill holds the only cargo that truly matters to me.\nKeep the roses clipped along the south terrace, Beatrice, and light a candle in the upstairs parlor when autumn storms begin; before the winter gales close the shipping lanes, my berth will be booked homeward to your side.",
    closing: 'Yours across every sea,',
    signature: 'Arthur',
    provenance:
      'An original 1920s diplomatic posting vignette written from an Atlantic coastal consulate overlooking harbor ships at twilight.',
    archiveCode: 'DIP. 1924.09.03',
    sceneImage: SCENE_IMAGES.diplomaticConsulate,
    sceneAlt:
      '1920s coastal consulate veranda at twilight overlooking harbor ships, lighthouse beam, hanging brass lantern, and wax-sealed letter.',
    atmosphere: 'conservatory-fireflies',
    musicMood: 'iberian-guitar',
    musicTitle: 'Lisbon Harbor Serenata',
    musicSubtitle: 'Spanish Guitar & Coastal Dusk',
    accentHex: '#B45309',
    lightSource: { x: 0.14, y: 0.25, color: 'rgba(255, 200, 115, 0.42)' },
    beats: [
      { threshold: 0, caption: 'A brass veranda lantern sways gently above the harbor balustrade.' },
      { threshold: 25, caption: 'The distant lighthouse sweeps golden light across calm swells.' },
      { threshold: 50, caption: 'Evening twilight settles indigo over anchored merchant ships.' },
      { threshold: 75, caption: 'Warm lantern glow catches the wax seal beside the leather ledger.' },
      { threshold: 100, caption: 'Entrusted to the dawn mail steamer bound across the sea.' }
    ],
    hotspots: [
      { id: 'lantern', xPercent: 14, yPercent: 25, label: 'Warm Brass Lantern', effect: 'warmth' },
      { id: 'harbor', xPercent: 84, yPercent: 32, label: 'Catch Lighthouse Beam', effect: 'weather' },
      { id: 'envelope', xPercent: 17, yPercent: 72, label: 'Gild Diplomatic Seal', effect: 'shimmer' }
    ]
  },
  {
    id: 'deathrow-sunrise-1962',
    collection: 'death-row',
    era: 'death-row',
    eraLabel: 'Death Row · Final Dawn · 1962',
    year: '1962',
    dateWritten: 'May 17, 1962',
    location: 'East Wing, Before Sunrise',
    author: 'Elias',
    recipient: 'Hannah',
    title: 'Before the First Dawn',
    salutation: 'My dearest Hannah,',
    body:
      "Pale rose light is beginning to touch the rough stone sill above my table, and I asked the captain of the night watch for one quiet hour before sunrise so my final words to you could be written without hurry or fear. Outside in the small courtyard, a single mockingbird has started singing before the rest of the world wakes.\nBeside this ruled sheet lies the white linen handkerchief you pressed into my palm years ago; holding it tonight brought back the clean smell of summer rain on our wooden front porch and the warm sound of your laughter drifting from the kitchen while dinner simmered. Every thread along its hem still feels like home against my fingers.\nPlease do not spend your remaining seasons looking backward in sorrow at the locked doors of this wing, Hannah. When the world asks heavy questions, remember only the ordinary Sundays we walked down to the creek together and talked about nothing at all until the fireflies came out.\nPlant tall blue irises along the timber fence this spring, forgive whoever cannot understand our story, and carry my deepest gratitude into every gentle morning that waits ahead for you.",
    closing: 'At peace and forever yours,',
    signature: 'Elias',
    provenance:
      'An original, solemn final-hour letter honoring human dignity, quiet forgiveness, and enduring love before dawn.',
    archiveCode: 'DR. 1962.05.17',
    sceneImage: SCENE_IMAGES.deathrowSunrise,
    sceneAlt:
      'Dim stone cell desk just before dawn with pale rose-amber sunrise light filtering through a high barred window onto a ruled letter and folded handkerchief.',
    atmosphere: 'dawn-sunbeams',
    musicMood: 'dawn-choir-humming',
    musicTitle: 'First Dawn Choral Hum',
    musicSubtitle: 'Choral Voices Humming & Morning Stillness',
    accentHex: '#9A3412',
    lightSource: { x: 0.22, y: 0.16, color: 'rgba(255, 210, 175, 0.36)' },
    beats: [
      { threshold: 0, caption: 'First rose-amber light touches the quiet stone sill before dawn.' },
      { threshold: 25, caption: 'Soft morning rays cross the folded linen keepsake handkerchief.' },
      { threshold: 50, caption: 'A worn wooden pencil moves calmly across the final ruled lines.' },
      { threshold: 75, caption: 'Warm daylight slowly fills the still corner of the room.' },
      { threshold: 100, caption: 'Left neatly upon the table with quiet peace and love.' }
    ],
    hotspots: [
      { id: 'sunrise', xPercent: 22, yPercent: 16, label: 'Soften Dawn Light', effect: 'warmth' },
      { id: 'air', xPercent: 45, yPercent: 34, label: 'Stir Morning Motes', effect: 'weather' },
      { id: 'keepsake', xPercent: 35, yPercent: 59, label: 'Illuminate Keepsake', effect: 'shimmer' }
    ]
  },
  {
    id: 'deathrow-midnight-1898',
    collection: 'death-row',
    era: 'death-row',
    eraLabel: 'Death Row · Final Night · 1898',
    year: '1898',
    dateWritten: 'November 8, 1898',
    location: 'North Stone Casement',
    author: 'Julian',
    recipient: 'Margaret',
    title: 'The Watch on the Table',
    salutation: 'Beloved Margaret,',
    body:
      "The courtyard outside my high barred window lies completely still beneath the clear autumn stars, and only the steady ticking of my grandfather's brass pocket watch keeps quiet company with the tallow candle beside my hand. Even the footsteps along the stone gallery have faded away until the first grey hint of morning.\nWhen the warden delivers these folded pages tomorrow afternoon, the pocket watch will come wrapped safely inside a clean linen cloth beside them - not to mark the long bitter hours we lost, Margaret, but to remind you of every honest evening we held together when time was generous and kind.\nYou asked me in your last visit never to let bitterness harden the heart you knew, and sitting here with ink upon my fingers, I can tell you truthfully that every sharp edge of anger has fallen silent. All that remains in this small circle of candlelight is gratitude for twenty years of your hand resting calmly in mine.\nIf sorrow visits your door in the cold winter months ahead, sit by the hearth and read these pages once more: I leave this world in quiet peace, holding only the grace of having loved you truly.",
    closing: 'Until we meet past every shore,',
    signature: 'Julian',
    provenance:
      'An original 19th-century final-night letter vignette reflecting calm grace, remembrance, and unshaken affection.',
    archiveCode: 'DR. 1898.11.08',
    sceneImage: SCENE_IMAGES.deathrowMidnight,
    sceneAlt:
      'Late-19th-century stone cell table at midnight lit by a single candle beside a brass pocket watch, linen letter paper, quill, and starry barred window.',
    atmosphere: 'candle-blossoms',
    musicMood: 'solitude-strings',
    musicTitle: 'Midnight Watch Adagio',
    musicSubtitle: 'Soft Cello & Quiet Night Air',
    accentHex: '#B45309',
    lightSource: { x: 0.59, y: 0.52, color: 'rgba(255, 195, 110, 0.44)' },
    beats: [
      { threshold: 0, caption: 'A single candle burns steady in its iron dish at midnight.' },
      { threshold: 25, caption: 'Warm candlelight gleams on the brass pocket watch beside the page.' },
      { threshold: 50, caption: 'Deep indigo stars shine quietly beyond the iron casement.' },
      { threshold: 75, caption: 'The feather quill finishes its final unhurried lines.' },
      { threshold: 100, caption: 'Resting peacefully beside the watch before morning.' }
    ],
    hotspots: [
      { id: 'candle', xPercent: 59, yPercent: 52, label: 'Trim Midnight Candle', effect: 'warmth' },
      { id: 'stars', xPercent: 18, yPercent: 24, label: 'Stir Night Breeze', effect: 'weather' },
      { id: 'watch', xPercent: 51, yPercent: 72, label: 'Gild Pocket Watch', effect: 'shimmer' }
    ]
  },
  {
    id: 'deathrow-woman-1944',
    collection: 'death-row',
    era: 'death-row',
    eraLabel: 'Death Row · Women’s Wing · 1944',
    year: '1944',
    dateWritten: 'October 17, 1944',
    location: 'Women’s Stone Wing, West Gallery',
    author: 'Eleanor Vance',
    recipient: 'Nathan',
    title: 'Silver Locket Before the Rain',
    salutation: 'My dearest Nathan,',
    body:
      "Autumn rain has been drumming steadily against the high iron bars since evening bell, and the matron left a single fresh candle beside my inkwell when the corridor lights went dark. Out beyond the wet slate rooftops of the yard, the wind smells sharply of wet pine needles and woodsmoke just like those late October nights in our little timber house above the creek.\nBeside my fountain pen rests my grandmother's silver oval locket, still tied with the pale blue silk ribbon you knotted around my wrist the summer we picked wild damson plums in the lower pasture. Please ask the warden's clerk to place it directly into your palm tomorrow rather than packing it inside an evidence box - inside the back clasp lies a tiny curl of hair from the evening before the trial, untouched by stone or sorrow.\nDo not torture yourself remembering the frightened witnesses who pointed down the courtroom aisle or the snowstorm that kept your train stranded two counties north until after verdict. You fought beside me with every penny and sleepless breath you owned, Nathan, and no twelve strangers in oak chairs could ever pronounce judgment upon the truth you know inside your chest.\nWear your heavy wool coat through November, plant new peony bulbs beside the porch step before frost locks the earth, and promise me you will never apologize for still laughing when good music plays on the evening radio. I walk toward morning with your name warm on my lips and not one ounce of fear.",
    closing: 'Held gently in every quiet hour,',
    signature: 'Eleanor',
    provenance:
      'An original 1944 final-night letter written by a woman imprisoned in the West Gallery, honoring courage, tenderness, and enduring grace.',
    archiveCode: 'DR. 1944.10.17',
    sceneImage: SCENE_IMAGES.deathrowWomanCell,
    sceneAlt:
      '1940s stone cell desk during twilight rain lit by a single beeswax candle beside a fountain pen, handwritten letter, and silver oval locket tied with a pale blue silk ribbon.',
    atmosphere: 'twilight-rain',
    musicMood: 'chapel-choir-humming',
    musicTitle: 'West Gallery Choral Vigil',
    musicSubtitle: 'Choral Voices Humming & Night Rain',
    accentHex: '#475569',
    lightSource: { x: 0.69, y: 0.42, color: 'rgba(255, 196, 110, 0.45)' },
    beats: [
      { threshold: 0, caption: 'A single beeswax candle warms the damp stone desk against evening rain.' },
      { threshold: 25, caption: 'Rain streaks steadily past the high arched iron-barred window.' },
      { threshold: 50, caption: 'Pale blue silk ribbon gleams softly beside the silver oval locket.' },
      { threshold: 75, caption: 'Fountain ink dries cleanly across the last cream linen sheet.' },
      { threshold: 100, caption: 'Left beside the silver keepsake before dawn bell.' }
    ],
    hotspots: [
      { id: 'candle', xPercent: 69, yPercent: 42, label: 'Trim Beeswax Candle', effect: 'warmth' },
      { id: 'rainwindow', xPercent: 25, yPercent: 24, label: 'Deepen Twilight Rain', effect: 'weather' },
      { id: 'locket', xPercent: 46, yPercent: 72, label: 'Gild Silver Locket', effect: 'shimmer' }
    ]
  },
  {
    id: 'deathrow-political-1973',
    collection: 'death-row',
    era: 'death-row',
    eraLabel: 'Death Row · Political Prisoner · 1973',
    year: '1973',
    dateWritten: 'September 28, 1973',
    location: 'Citadel Wing, Cell Fourteen',
    author: 'Rafael Mendoza',
    recipient: 'Lucia',
    title: 'The Carnation on the Concrete Sill',
    salutation: 'Companera, my dearest Lucia,',
    body:
      "Late afternoon sunlight has painted golden iron bars diagonally across my whitewashed wall, warm enough to dry the ink before my pen reaches the margin of this ruled notebook. When they brought me back from the courtyard tribunal an hour ago, the guard let me keep my wire-rimmed spectacles and the pressed crimson carnation you slipped silently into my coat pocket across the wooden railing.\nThey offered me one last printed parchment to sign at noon: three neat paragraphs naming the university printers, the night couriers, and the students who carried poetry pamphlets under crates of winter oranges. Seeing the blank line waiting for my signature, I thought only of your fierce dark eyes in the back row of that crowded lecture hall, and I laid the pen gently down across their oak table without speaking a single syllable.\nMen who command tanks and lock iron doors believe fear is the strongest currency in any republic, Lucia, yet sitting here beside a tin cup of cold tea I feel lighter than the generals pacing outside my door. They can sentence a mortal body before sunrise, but no firing squad has ever learned how to confiscate a clean conscience or erase a truth once spoken aloud in daylight.\nKeep teaching our afternoon classes when the square reopens, leave this red carnation pressed inside our worn book of verse, and kiss our daughter's brow every night with pride rather than sorrow. Tell her that her father kept faith with every word he ever printed.",
    closing: 'With unbreakable hope and all my love,',
    signature: 'Rafael',
    provenance:
      'An original 1973 political prisoner correspondence celebrating conscience, quiet defiance, and devotion to family and freedom.',
    archiveCode: 'DR. 1973.09.28',
    sceneImage: SCENE_IMAGES.deathrowPoliticalCell,
    sceneAlt:
      'Sunlit 1970s whitewashed political prison cell desk at golden late afternoon with warm barred light falling across a lined notebook, spectacles, tin cup, and crimson carnation.',
    atmosphere: 'dawn-sunbeams',
    musicMood: 'iberian-guitar',
    musicTitle: 'Cell Fourteen Guitar Elegy',
    musicSubtitle: 'Spanish Guitar & Late Afternoon Light',
    accentHex: '#9F1239',
    lightSource: { x: 0.78, y: 0.24, color: 'rgba(255, 208, 125, 0.42)' },
    beats: [
      { threshold: 0, caption: 'Warm afternoon sunlight slants through the barred casement.' },
      { threshold: 25, caption: 'A pressed crimson carnation glows beside the worn notebook.' },
      { threshold: 50, caption: 'Golden rays warm the tin cup and wire-rimmed spectacles.' },
      { threshold: 75, caption: 'Shadows lengthen peacefully across the whitewashed plaster wall.' },
      { threshold: 100, caption: 'Finished calmly with conscience clear before sundown.' }
    ],
    hotspots: [
      { id: 'sunlight', xPercent: 78, yPercent: 24, label: 'Warm Barred Sun', effect: 'warmth' },
      { id: 'motes', xPercent: 54, yPercent: 22, label: 'Stir Golden Dust', effect: 'weather' },
      { id: 'carnation', xPercent: 68, yPercent: 68, label: 'Illuminate Carnation', effect: 'shimmer' }
    ]
  },
  {
    id: 'deathrow-duke-1793',
    collection: 'death-row',
    era: 'death-row',
    eraLabel: 'Death Row · Noble Fortress · 1793',
    year: '1793',
    dateWritten: 'November 26, 1793',
    location: 'South Tower Fortress, Midnight',
    author: 'Henri, Duc de Montclair',
    recipient: 'Duchess Genevieve',
    title: 'Velvet Cloak and Crimson Seal',
    salutation: 'My beloved Genevieve, Duchess of my true heart,',
    body:
      "I have draped my crimson velvet cloak across the carved oak chair beside the dying hearth and set my silver candlestick square upon this tower table so my hand may trace one last unhurried page while the city spires sleep pale beneath the winter moon. Outside the leaded iron casement, the river mist rises silver over the bridges where our carriage once rolled homeward from the opera beneath falling snow.\nThree ministers of the new tribunal visited my cell at dusk bearing the forged dispatches stamped with a stolen wax die of my family crest - papers drafted in Vienna by the very cousin who toasted my health at your autumn birthday supper. They knew I had refused every royal intrigue for two quiet years to guard our estates and hospitals in Normandy, yet when envy demands a noble name before the morning crowd, truth is treated like an inconvenient ornament.\nDo not kneel before those men to beg a pardon bought with shame or false confession, Genevieve. Titles, coronets, and gilded carriages are only painted stage props that vanish when the curtain drops; the sole inheritance I treasure tonight is remembering how you laughed barefoot along the summer lime-tree avenue with lavender pinned in your hair.\nTake the children quietly across the mountain pass before sunrise using the southern post horses waiting at Uncle Gerard's mill, burn every old heraldic ledger that could place them in danger, and wear this gold signet ring not as mourning, my queen, but as proof that I loved you cleanly to my final breath.",
    closing: 'Your devoted servant past crown or scaffold,',
    signature: 'Henri',
    provenance:
      'An original late-18th-century aristocratic Death Row letter written from a stone tower fortress on the eve of execution.',
    archiveCode: 'DR. 1793.11.26',
    sceneImage: SCENE_IMAGES.deathrowDukeTower,
    sceneAlt:
      '18th-century stone tower chamber at midnight with silver candlestick illuminating a crimson velvet cloak, wax-sealed parchment, quill, signet ring, and moonlit leaded casement.',
    atmosphere: 'candle-blossoms',
    musicMood: 'royal-trumpet',
    musicTitle: 'Montclair Tower Brass Elegy',
    musicSubtitle: 'Classical Trumpet, Strings & Hearth',
    accentHex: '#881D2B',
    lightSource: { x: 0.74, y: 0.35, color: 'rgba(255, 195, 105, 0.46)' },
    beats: [
      { threshold: 0, caption: 'A silver candlestick burns steady beside the crimson velvet cloak.' },
      { threshold: 25, caption: 'Moonlight gleams over distant spires beyond the leaded casement.' },
      { threshold: 50, caption: 'Hearth embers warm the engraved gold family signet ring.' },
      { threshold: 75, caption: 'Crimson wax softens upon the gilt-edged farewell parchment.' },
      { threshold: 100, caption: 'Sealed with his crest before the final dawn bell.' }
    ],
    hotspots: [
      { id: 'candlestick', xPercent: 74, yPercent: 35, label: 'Trim Silver Candle', effect: 'warmth' },
      { id: 'casement', xPercent: 26, yPercent: 30, label: 'Stir Night Wind', effect: 'weather' },
      { id: 'signet', xPercent: 67, yPercent: 73, label: 'Gild Signet & Seal', effect: 'shimmer' }
    ]
  },
  {
    id: 'deathrow-sacrifice-1929',
    collection: 'death-row',
    era: 'death-row',
    eraLabel: 'Death Row · Silent Sacrifice · 1929',
    year: '1929',
    dateWritten: 'March 14, 1929',
    location: 'Brick Wing, Cell Nine',
    author: 'Arthur Bell',
    recipient: 'Evelyn Shaw',
    title: 'The Coat I Claimed at the Dock',
    salutation: 'Evelyn, my whole life’s clean grace,',
    body:
      "First pale blue light is breaking above the narrow brick yard beyond my barred window, while the corridor hurricane lantern outside Cell Nine still casts its warm amber glow across my wooden desk. Right beside my fountain pen sit my dented brass pocket lighter and your blue-and-gold silk scarf - the one you dropped near the iron gate on Pier Twelve the rainy November night everything changed.\nI asked the chaplain to lock this envelope inside his safe until the harbor ice melts and you are already far west in Oregon, because if he handed you these pages tonight I know your proud, fiercely honest heart would march straight into the governor's office before sunrise and undo every lie I swore in court to save you.\nListen carefully to me one last time, Evelyn: when the detective held up that heavy wool dock coat under the courtroom lamp and asked whose hand pulled the ledger from the burning warehouse safe and knocked his partner down the cellar stair, I claimed every charge without blinking because I saw your torn silk cuff button lying right inside the pocket. One of us was always going to walk out into fresh morning air; choosing that it be you took less courage than breathing.\nNever spend a single sunrise wondering whether I regretted standing in your place, my love. Keep this blue scarf around your throat against the Pacific wind, build the little bakery by the pier we sketched on napkins last summer, and let yourself live twice over in peace - knowing my last thought on earth is pure joy that you are free.",
    closing: 'Loving you beyond every sentence,',
    signature: 'Arthur',
    provenance:
      'An original 1929 final-dawn letter from a man on Death Row who took full criminal blame in court so the woman he loved could walk free.',
    archiveCode: 'DR. 1929.03.14',
    postStatus: 'never-sent',
    postStatusNote: 'Held in the chaplain’s safe until Evelyn reached Oregon free and clear',
    sceneImage: SCENE_IMAGES.deathrowSacrificeCell,
    sceneAlt:
      '1920s brick prison cell desk before dawn lit by a warm corridor lantern over a silk blue-and-gold scarf, brass pocket lighter, unposted cream envelope, and fountain pen.',
    atmosphere: 'dawn-sunbeams',
    musicMood: 'harmonica-solitude',
    musicTitle: 'Cell Nine Harmonica Elegy',
    musicSubtitle: 'Solo Harmonica, Acoustic Guitar & Dawn Air',
    accentHex: '#B45309',
    lightSource: { x: 0.27, y: 0.25, color: 'rgba(255, 190, 95, 0.45)' },
    beats: [
      { threshold: 0, caption: 'A corridor lantern warms the brick alcove before first daylight.' },
      { threshold: 25, caption: 'Blue morning light begins clearing above the quiet brick courtyard.' },
      { threshold: 50, caption: 'Her folded silk scarf and brass lighter catch the gentle lantern glow.' },
      { threshold: 75, caption: 'Ink settles across an envelope meant to stay sealed until she is safe.' },
      { threshold: 100, caption: 'Entrusted to the chaplain’s safe so her freedom stays untouched.' }
    ],
    hotspots: [
      { id: 'lantern', xPercent: 27, yPercent: 25, label: 'Warm Corridor Lantern', effect: 'warmth' },
      { id: 'dawnwindow', xPercent: 80, yPercent: 26, label: 'Brighten Dawn Sky', effect: 'weather' },
      { id: 'scarf', xPercent: 56, yPercent: 64, label: 'Highlight Silk Scarf', effect: 'shimmer' }
    ]
  },
  {
    id: 'portuguese-guardhouse-1765',
    collection: 'portuguese-1765',
    era: 'portuguese-1765',
    eraLabel: 'Portuguese Royal Guard · 1765',
    year: '1765',
    dateWritten: 'November 19, 1765',
    location: 'Palace Guardhouse, Lisbon',
    author: 'Captain Mateus of the Royal Guard',
    recipient: 'Her Highness Dona Beatriz',
    title: 'Oath Below the Guardhouse Lantern',
    salutation: 'Your Royal Highness, my forbidden Beatriz,',
    body:
      "I have unbuckled my saber beside this tallow candle while the midnight watch changes along the lower courtyard, knowing full well that if a single senior officer discovers my ink upon this parchment, I forfeit both my royal commission and my liberty before sunrise. Yet silence has grown heavier than steel armor across these long months of standing motionless beneath the torches.\nTonight as your gilded carriage crossed the damp azulejo terrace and you turned once toward the stone archway, I saw through the falling mist the same perilous spark that has kept me volunteering for night duty outside your wing through autumn rain and winter fog. Every courtier in Lisbon bowed smoothly to your title, yet none dared look long enough to notice the tremor in your gloved hand.\nThey taught us at the academy that honor lies in obedience and blind silence before the throne, Dona Beatriz, yet no royal decree can command a sentinel's pulse to grow cold when truth stands ten paces away. Even the Tagus River outside these bastions breaks against the sea wall when the tide rises.\nCommand me to vanish to the distant frontier garrisons at dawn and I shall ride before first bugle without protest; command me to stay, and I will guard your secret with my life.",
    closing: 'Sworn beyond rank or peril,',
    signature: 'Mateus',
    provenance:
      'An original 1765 dramatic historical romance set inside a Lisbon royal guardhouse, exploring forbidden devotion across courtly station.',
    archiveCode: 'PT. 1765.11.19',
    threadId: 'exchange-portuguese-1765',
    threadRole: 'original',
    pairedLetterId: 'portuguese-princess-reply-1765',
    postStatus: 'sent',
    postStatusNote: 'Smuggled beneath the midnight watch cloak',
    sceneImage: SCENE_IMAGES.portugueseGuardhouse1765,
    sceneAlt:
      '1765 Lisbon stone palace guardhouse at midnight with a Royal Guardsman sealing a letter by tallow candlelight overlooking the moonlit Tagus River.',
    atmosphere: 'candle-blossoms',
    musicMood: 'royal-trumpet',
    musicTitle: 'Guardhouse Fanfare & Nocturne · 1765',
    musicSubtitle: 'Solo Classical Trumpet, Strings & Night Wind',
    accentHex: '#9F1239',
    lightSource: { x: 0.4, y: 0.49, color: 'rgba(255, 192, 100, 0.46)' },
    beats: [
      { threshold: 0, caption: 'A single tallow candle flickers beside the captain’s steel hilt.' },
      { threshold: 25, caption: 'Moonlight breaks across the Tagus beyond the stone guardhouse arch.' },
      { threshold: 50, caption: 'Crimson wax softens over a confession that risks his royal post.' },
      { threshold: 75, caption: 'Footsteps of the night patrol echo faintly down the azulejo terrace.' },
      { threshold: 100, caption: 'Sealed in crimson wax before the changing of the watch.' }
    ],
    hotspots: [
      { id: 'candle', xPercent: 40, yPercent: 49, label: 'Trim Guard Candle', effect: 'warmth' },
      { id: 'tagus', xPercent: 26, yPercent: 28, label: 'Stir Tagus Breeze', effect: 'weather' },
      { id: 'waxseal', xPercent: 55, yPercent: 68, label: 'Gild Crimson Seal', effect: 'shimmer' }
    ]
  },
  {
    id: 'portuguese-queluz-1765',
    collection: 'portuguese-1765',
    era: 'portuguese-1765',
    eraLabel: 'Portuguese Royal Terrace · 1765',
    year: '1765',
    dateWritten: 'November 20, 1765',
    location: 'Queluz Palace Terrace, Portugal',
    author: 'Captain Mateus of the Royal Guard',
    recipient: 'Her Highness Dona Beatriz',
    title: 'Crimson Ribbon on the Marble Bench',
    salutation: 'Dona Beatriz, light of this quiet court,',
    body:
      "Before the royal ministers wake and the silver carriage wheels roll across the damp gravel drive toward Sintra, I slipped unseen through the white mist past the stone Neptune fountain to leave this reply tucked beneath the carved marble balustrade. The cypress hedges still glisten with night dew, and only the swans upon the mirror pond stirred as I passed.\nYou asked in your hurried note whether a plain soldier could ever endure the gilded whispers of a throne room without losing his soul, or whether duty must forever divide two people born on opposite steps of the palace stair. I tell you honestly, Beatriz, that I fear neither whispered scandal nor the king's displeasure half so much as a lifetime spent guarding empty corridors while you are sent across the sea.\nLook closely beside the brass terrace lantern before the morning gardeners sweep the walk. I have left nothing ostentatious there - only this sealed linen sheet weighted with a single sprig of orange blossom from the lower grove.\nIf you tie your crimson silk ribbon around the iron lantern tonight, I shall know the court has not claimed your heart, and I will wait beside the western cypress gate when the cathedral bells strike twelve - come crown, exile, or storm.",
    closing: 'Until the midnight bell,',
    signature: 'Mateus',
    provenance:
      'An original 1765 Portuguese court drama companion letter set on a misty Baroque palace terrace before dawn.',
    archiveCode: 'PT. 1765.11.20',
    sceneImage: SCENE_IMAGES.portugueseQueluz1765,
    sceneAlt:
      '1765 Portuguese Baroque royal palace terrace at misty dawn with carved marble balustrade, fountain, crimson ribbon, and wax-sealed letter beside a lantern.',
    atmosphere: 'dawn-sunbeams',
    musicMood: 'iberian-guitar',
    musicTitle: 'Queluz Fountain Serenata · 1765',
    musicSubtitle: 'Spanish Guitar & Morning Mist',
    accentHex: '#9F1239',
    lightSource: { x: 0.89, y: 0.72, color: 'rgba(255, 205, 115, 0.44)' },
    beats: [
      { threshold: 0, caption: 'Dawn mist drifts past the stone fountain and cypress trees.' },
      { threshold: 25, caption: 'A brass garden lantern warms the carved marble bench.' },
      { threshold: 50, caption: 'A crimson silk ribbon rests beside the hurried morning dispatch.' },
      { threshold: 75, caption: 'First sunlight touches the palace cornice above the courtyard.' },
      { threshold: 100, caption: 'Waiting silently by the balustrade for her answering sign.' }
    ],
    hotspots: [
      { id: 'lantern', xPercent: 89, yPercent: 72, label: 'Warm Terrace Lantern', effect: 'warmth' },
      { id: 'mist', xPercent: 78, yPercent: 28, label: 'Lift Palace Mist', effect: 'weather' },
      { id: 'ribbon', xPercent: 69, yPercent: 76, label: 'Catch Ribbon Sheen', effect: 'shimmer' }
    ]
  },
  {
    id: 'greek-antiquity-aegean',
    collection: 'greek-eras',
    era: 'greek-eras',
    eraLabel: 'Greek Classical Antiquity',
    year: '430 BCE',
    dateWritten: 'Late Summer',
    location: 'Aegean Cliffside Portico',
    author: 'Lykon',
    recipient: 'Penelope',
    title: 'Olive Leaves by the Aegean',
    salutation: 'To Penelope, steady star of my shore,',
    body:
      "The western sun is sinking slowly behind the distant islands, turning the wide Aegean into hammered bronze and gold while the evening salt wind cools these tall marble pillars. Down in the rocky cove, fishermen are drawing their timber skiffs onto the white pebbles before the night stars appear above the headland.\nBeside my clay terracotta oil lamp I have laid a freshly cut branch of wild mountain olive so its silver leaves may remind you of the sunlit hillside orchard where we first spoke without hurry while cicadas sang in the dry grass. Even the sea breeze passing through the portico carries the scent of wild thyme and warm limestone.\nOur triremes and merchant vessels below must weigh anchor before the morning star rises above the eastern horizon, yet no voyage across dark water can loosen the clear memory of your voice echoing softly beneath these arches. Every sailor aboard speaks of wind and currents; my own thoughts measure only the days until our prow turns homeward.\nKeep this papyrus scroll beside the hearth jar until my sail appears past the outer cape, Penelope, and know that across every league of open sea my compass points solely toward your shore.",
    closing: 'Until my sail returns,',
    signature: 'Lykon',
    provenance:
      'An original classical Greek epistolary vignette evoking ancient Aegean cliffside sanctuaries, oil lamps, and maritime longing.',
    archiveCode: 'GR. ANT. 01',
    sceneImage: SCENE_IMAGES.greekAntiquityAegean,
    sceneAlt:
      'Classical Greek marble cliffside portico at twilight overlooking the Aegean Sea, glowing terracotta oil lamp, papyrus scroll, and olive branches.',
    atmosphere: 'conservatory-fireflies',
    musicMood: 'aegean-bouzouki',
    musicTitle: 'Aegean Twilight Lyra',
    musicSubtitle: 'Plucked Modal Strings & Sea Breeze',
    accentHex: '#B45309',
    lightSource: { x: 0.25, y: 0.72, color: 'rgba(255, 195, 100, 0.44)' },
    beats: [
      { threshold: 0, caption: 'A clay oil lamp flickers along the sun-warmed marble ledge.' },
      { threshold: 25, caption: 'Golden twilight ripples gently across the calm Aegean waters.' },
      { threshold: 50, caption: 'Silver olive leaves sway softly beside the unrolled papyrus.' },
      { threshold: 75, caption: 'Distant islands darken into indigo against the horizon.' },
      { threshold: 100, caption: 'Rolled gently beside the olive bough for the morning messenger.' }
    ],
    hotspots: [
      { id: 'claylamp', xPercent: 25, yPercent: 72, label: 'Brighten Clay Lamp', effect: 'warmth' },
      { id: 'aegean', xPercent: 18, yPercent: 34, label: 'Stir Sea Breeze', effect: 'weather' },
      { id: 'scroll', xPercent: 40, yPercent: 78, label: 'Illuminate Papyrus', effect: 'shimmer' }
    ]
  },
  {
    id: 'greek-byzantine-cloister',
    collection: 'greek-eras',
    era: 'greek-eras',
    eraLabel: 'Byzantine Era · 11th Century',
    year: '1084',
    dateWritten: 'Autumn Equinox, 1084',
    location: 'Sea Cloister, Thessaloniki',
    author: 'Nikephoros',
    recipient: 'Eirene',
    title: 'Pomegranates and Golden Mist',
    salutation: 'My luminous Eirene,',
    body:
      "From this arched stone gallery the evening bells have just fallen quiet over the terracotta domes of the lower city, and soft golden haze wraps the anchored harbor ships in stillness. Along the outer walls, swallows wheel one final time above the sea before returning to their nests beneath the eaves.\nUpon my carved walnut table sit five dark crimson pomegranates from your father's orchard beyond the eastern gate, catching the warm amber flame of my brass glass lamp as I dip my reed pen into fresh ink. Breaking open one ripe fruit earlier, I smiled remembering how you always insisted on saving the sweetest ruby seeds for the children down the lane.\nScholars in the great libraries spend whole lifetimes debating the unseen geometry of heaven in thick gilded volumes, yet every time you step quietly into the courtyard at dusk with woven shawl and calm eyes, I feel the entire restless city grow gentle, ordered, and complete.\nWinter winds may soon sweep down from the northern hills across the gulf, Eirene, yet no frost can touch the warmth kept safe inside these pages written for your hand alone.",
    closing: 'Yours in quiet devotion,',
    signature: 'Nikephoros',
    provenance:
      'An original Byzantine-era Greek correspondence vignette inspired by medieval coastal cloisters, oil lamps, and gilded evening light.',
    archiveCode: 'GR. 1084.09.22',
    sceneImage: SCENE_IMAGES.greekByzantineCloister,
    sceneAlt:
      'Byzantine arched stone balcony overlooking terracotta domes and golden sea mist, with brass oil lamp, bowl of crimson pomegranates, quill, and parchment.',
    atmosphere: 'candle-blossoms',
    musicMood: 'chapel-choir-humming',
    musicTitle: 'Thessaloniki Cloister Choir',
    musicSubtitle: 'Choral Voices Humming & Evening Air',
    accentHex: '#9F1239',
    lightSource: { x: 0.14, y: 0.44, color: 'rgba(255, 200, 115, 0.45)' },
    beats: [
      { threshold: 0, caption: 'A brass glass-chimney lamp warms the carved wooden table.' },
      { threshold: 25, caption: 'Crimson pomegranates gleam softly beside the parchment sheet.' },
      { threshold: 50, caption: 'Golden evening mist drifts across the harbor domes below.' },
      { threshold: 75, caption: 'The woven tapestry stirs gently in the sea breeze.' },
      { threshold: 100, caption: 'Ink dries cleanly beneath the arched stone gallery.' }
    ],
    hotspots: [
      { id: 'oilamp', xPercent: 14, yPercent: 44, label: 'Warm Glass Lamp', effect: 'warmth' },
      { id: 'mist', xPercent: 52, yPercent: 28, label: 'Stir Harbor Mist', effect: 'weather' },
      { id: 'fruit', xPercent: 41, yPercent: 60, label: 'Gild Pomegranates', effect: 'shimmer' }
    ]
  },
  {
    id: 'greek-hydra-1826',
    collection: 'greek-eras',
    era: 'greek-eras',
    eraLabel: 'Greek Island Era · 1826',
    year: '1826',
    dateWritten: 'May 14, 1826',
    location: 'Hydra Harbor',
    author: 'Georgios',
    recipient: 'Eleni',
    title: 'Harbor Lanterns of Hydra',
    salutation: 'My beloved Eleni,',
    body:
      "Down in the steep crescent harbor of Hydra the tall wooden masts are already swaying gently against the rose-tinted twilight, and tomorrow before the roosters call over the stone rooftops, our swift brigantine sails eastward across the scattered archipelago. Lanterns are blinking awake one by one along the quay as sailors secure the coiled hemp lines for dawn.\nYet up here beneath the whitewashed stone arch and tangled bougainvillea vines, time slows to the warm, steady flicker of this brass hurricane lantern beside my inkstand. Even the sea wind climbing the steps pauses to stir the edges of this cotton sheet as though listening to every word.\nKeep the stone steps swept clean and the terracotta pots of red geraniums watered through the dry summer weeks until early autumn brings our familiar white sails curving round the headland once again. When the old bell tower chimes in the afternoon, know that I am looking westward across the waves toward this very veranda.\nEvery mile of salt sea I cross only ties my heart tighter to this stone house, Eleni, and to the quiet life waiting inside your embrace.",
    closing: 'Always returning to you,',
    signature: 'Georgios',
    provenance:
      'An original 19th-century Greek island mariner letter set on a stone veranda overlooking the dusk harbor of Hydra.',
    archiveCode: 'GR. 1826.05.14',
    sceneImage: SCENE_IMAGES.greekHydra1820s,
    sceneAlt:
      '1820s whitewashed stone veranda on Hydra Island at dusk overlooking harbor boats, warm lantern, brass inkstand, and folded cotton letter.',
    atmosphere: 'courtyard-petals',
    musicMood: 'aegean-bouzouki',
    musicTitle: 'Hydra Harbor Nocturne',
    musicSubtitle: 'Island Plucked Strings & Sea Wind',
    accentHex: '#B45309',
    lightSource: { x: 0.78, y: 0.65, color: 'rgba(255, 195, 100, 0.45)' },
    beats: [
      { threshold: 0, caption: 'A brass storm lantern warms the weathered timber table.' },
      { threshold: 25, caption: 'Pink blossoms sway above the whitewashed stone arch.' },
      { threshold: 50, caption: 'Lanterns along the crescent quay shimmer on calm harbor water.' },
      { threshold: 75, caption: 'Twilight settles indigo over the jagged island ridge.' },
      { threshold: 100, caption: 'Folded beside the brass inkstand before dawn sail.' }
    ],
    hotspots: [
      { id: 'lantern', xPercent: 78, yPercent: 65, label: 'Brighten Storm Lantern', effect: 'warmth' },
      { id: 'blossoms', xPercent: 45, yPercent: 20, label: 'Scatter Vines', effect: 'weather' },
      { id: 'harbor', xPercent: 32, yPercent: 52, label: 'Ripple Harbor Glow', effect: 'shimmer' }
    ]
  },
  {
    id: 'greek-plaka-1964',
    collection: 'greek-eras',
    era: 'greek-eras',
    eraLabel: 'Mid-20th Century · Athens',
    year: '1964',
    dateWritten: 'June 28, 1964',
    location: 'Plaka, Athens',
    author: 'Kostas',
    recipient: 'Sophia',
    title: 'Jasmine Above the Plaka',
    salutation: 'Agapi mou, Sophia,',
    body:
      "Up on this quiet stone terrace in Plaka, the warm June evening smells of sun-baked cobblestone, wild mountain oregano, and the small sprig of white night jasmine I picked beside the iron garden gate. Overhead, green grape leaves weave a cool canopy beneath the swaying amber pergola lantern.\nAcross the sea of terracotta rooftops, the ancient limestone crown of the hillside glows pale gold against the darkening indigo sky while soft bouzouki melodies and neighborly laughter drift gently upward from the narrow winding lane below. Someone two terraces down just opened wooden shutters to let the evening breeze sweep through their parlor.\nI ordered one small cup of strong black coffee and sat alone beneath the pergola just to write you what I could never fit into a hurried crackling telephone call from the post office square. Remembering how you leaned on this very marble rail last Sunday pointing out the first evening star above the pine trees makes this whole noisy city feel intimate.\nWherever the long summer takes us across the islands or back north, Sophia, Athens will always remain the quiet courtyard where we first held hands.",
    closing: 'With all my heart,',
    signature: 'Kostas',
    provenance:
      'An original 1960s Athenian correspondence vignette set on a vine-covered Plaka terrace at twilight.',
    archiveCode: 'GR. 1964.06.28',
    sceneImage: SCENE_IMAGES.greekPlaka1960s,
    sceneAlt:
      '1960s vine-covered Plaka Athens stone courtyard terrace at twilight under a pergola lantern, distant illuminated hillside, coffee cup, jasmine, and letter.',
    atmosphere: 'conservatory-fireflies',
    musicMood: 'aegean-bouzouki',
    musicTitle: 'Plaka Evening Serenade',
    musicSubtitle: 'Warm Bouzouki & Summer Night',
    accentHex: '#CA8A04',
    lightSource: { x: 0.61, y: 0.34, color: 'rgba(255, 200, 110, 0.44)' },
    beats: [
      { threshold: 0, caption: 'A hanging pergola lantern glows warmly beneath the grapevines.' },
      { threshold: 25, caption: 'Night jasmine perfumes the marble bistro table beside the coffee.' },
      { threshold: 50, caption: 'Golden lights illuminate the ancient hillside above the rooftops.' },
      { threshold: 75, caption: 'Evening fireflies drift past terracotta geranium pots.' },
      { threshold: 100, caption: 'Completed beside a sprig of white jasmine under the stars.' }
    ],
    hotspots: [
      { id: 'pergola', xPercent: 61, yPercent: 34, label: 'Warm Pergola Lantern', effect: 'warmth' },
      { id: 'vines', xPercent: 25, yPercent: 26, label: 'Wake Fireflies', effect: 'weather' },
      { id: 'jasmine', xPercent: 72, yPercent: 75, label: 'Gild Jasmine Sprig', effect: 'shimmer' }
    ]
  },
  {
    id: 'victorian-gilded-sconce-1891',
    collection: 'victorian-gilded',
    era: 'victorian-gilded',
    eraLabel: 'Victorian & Gilded Age · 1891',
    year: '1891',
    dateWritten: 'November 14, 1891',
    location: 'Murray Hill, New York',
    author: 'Clara Caldwell',
    recipient: 'Julian Ashford',
    title: 'The Electric Sconce & The Intercepted Wire',
    salutation: 'Julian,',
    body:
      "I turned on every newly wired brass sconce in the mahogany study tonight, though even Mr. Edison's steady electric glow feels colder than winter gaslight beside the pale blue telegraph slip resting on my blotter. Down on Fifth Avenue, black hansom cabs splash through November rain beneath the arc lamps while steam hisses softly through our gilded radiator pipes - all the modern comforts you boasted would build us an effortless empire together.\nWhen the messenger brought that afternoon wire from Grand Central Station, I expected your usual hurried note promising which express locomotive would carry you home before dinner. Instead, your own clerk sent the duplicate copy meant for Senator Whitman's lawyer: the merger contract already signed in Boston, exchanging our family's textile patent and our quiet spring wedding for a railroad seat and his daughter's dowry.\nWhat cuts deeper than the loss of our fortune is remembering how calmly you held my gloved hand beside the warm marble bathhouse fountain last Sunday, swearing that society gossip could never buy your loyalty. I walked straight into the glass conservatory afterward, listening to rain strike the iron roof, wondering how many months your tender speeches were rehearsed between ledger columns.\nMy trunk is packed for the six o'clock coastal train to Newport, and your diamond ring lies beside the blue telegraph ribbon on the desk. Live grandly beneath your bright electric chandeliers, Julian, for no gilded parlor in Manhattan will ever quiet the echo of the promise you sold tonight.",
    closing: 'With a broken heart and clear eyes,',
    signature: 'Clara',
    provenance:
      'An original Gilded Age romantic betrayal set amid New York electric townhouses, express railways, and society intrigue.',
    archiveCode: 'VG. 1891.11.14',
    threadId: 'exchange-gilded-1891',
    threadRole: 'original',
    pairedLetterId: 'victorian-gilded-reply-1891',
    postStatus: 'sent',
    postStatusNote: 'Left unsealed beside the ring before the Newport express',
    sceneImage: SCENE_IMAGES.victorianGildedStudy,
    sceneAlt:
      '1891 Gilded Age New York study at rainy twilight with glowing brass electric sconces, crystal desk lamp, radiator, glass conservatory, telegraph slip, and farewell letter.',
    atmosphere: 'cafe-rain',
    musicMood: 'gilded-waltz',
    musicTitle: 'Murray Hill Rain Waltz',
    musicSubtitle: 'Classical Parlor Piano & Street Rain',
    accentHex: '#881D2B',
    lightSource: { x: 0.44, y: 0.57, color: 'rgba(255, 195, 110, 0.46)' },
    beats: [
      { threshold: 0, caption: 'Warm electric sconces illuminate rain-streaked Fifth Avenue panes.' },
      { threshold: 25, caption: 'A pale blue telegraph slip rests starkly beside the crystal desk lamp.' },
      { threshold: 50, caption: 'Hansom carriages glide through wet amber reflections outside.' },
      { threshold: 75, caption: 'Steam warmth fills the quiet glass conservatory beside the parlor.' },
      { threshold: 100, caption: 'Left unsealed beside the ring before the morning express train.' }
    ],
    hotspots: [
      { id: 'lamp', xPercent: 44, yPercent: 57, label: 'Brighten Crystal Lamp', effect: 'warmth' },
      { id: 'rain', xPercent: 34, yPercent: 42, label: 'Deepen Fifth Ave Rain', effect: 'weather' },
      { id: 'wire', xPercent: 36, yPercent: 66, label: 'Reveal Telegraph Slip', effect: 'shimmer' }
    ]
  },
  {
    id: 'medieval-stone-keep-1342',
    collection: 'medieval',
    era: 'medieval',
    eraLabel: 'Medieval Chivalry · 1342',
    year: '1342',
    dateWritten: 'Eve of All Souls, 1342',
    location: 'Stonehaven Keep, Northern Marches',
    author: 'Sir Rowan of Blackthorn',
    recipient: 'Lady Isolde of Greywater',
    title: 'Ashes Beside the Watchfire',
    salutation: 'Lady Isolde, once my sworn star,',
    body:
      "I write with gauntlets unlaced beside five guttering tallow candles in the north keep, while cold mist climbs the pine ridges toward the torches of your father's battlements. My sword arm still aches from the border skirmish at Red Ford, yet the wound that bleeds deepest tonight was dealt neither by iron lance nor winter arrow.\nWhen my squire rode out of the abbey courtyard bearing the forged truce parchment sealed with your family's crest, I refused at first to believe a knight's oath could be traded so cheaply behind closed chapel doors. Three winters I carried your braided silk favor beneath my mail shirt, believing every rumour of my death at the river crossing was only malicious court chatter; tonight I learned my own sworn brother-in-arms whispered those lies into your ear so he might claim Greywater Keep and your hand before spring.\nDo not tell me that duty forced your quill to sign that betrothal while my banner still flew upon the king's ridge, Isolde. I stood before the hearth chest an hour ago holding the silver ring you pressed into my palm beneath the orchard wall, torn between casting it into the embers and riding straight through your castle gate at dawn to challenge him before every lord in the valley.\nIf a single ember of truth still breathes beneath your velvet cloak when you read these lines, light a single torch in the eastern bell tower before midnight. If the stone remains dark, I ride southward at first cockcrow, leaving chivalry and betrayal alike to the cold northern wind.",
    closing: 'Once faithful unto death,',
    signature: 'Rowan',
    provenance:
      'An original 14th-century chivalric letter exploring knightly honor, forged treason, and heartache across rival border keeps.',
    archiveCode: 'MED. 1342.11.01',
    threadId: 'exchange-medieval-1342',
    threadRole: 'original',
    pairedLetterId: 'medieval-reply-1342',
    postStatus: 'sent',
    postStatusNote: 'Carried by midnight rider to Greywater gate',
    sceneImage: SCENE_IMAGES.medievalStoneKeep,
    sceneAlt:
      '14th-century stone castle keep chamber at dusk with five tallow candles, steel gauntlet, crimson wax seal, and lancet window overlooking torchlit battlements.',
    atmosphere: 'candle-blossoms',
    musicMood: 'medieval-lute',
    musicTitle: 'Ballad of Stonehaven Keep',
    musicSubtitle: 'Plucked Lute & Hearth Embers',
    accentHex: '#9F1239',
    lightSource: { x: 0.17, y: 0.36, color: 'rgba(255, 185, 85, 0.48)' },
    beats: [
      { threshold: 0, caption: 'Five tallow candles flicker beside the knight’s steel gauntlet.' },
      { threshold: 25, caption: 'Distant battlements burn orange across the misty pine valley.' },
      { threshold: 50, caption: 'Crimson wax cools over bitter news of a forged border truce.' },
      { threshold: 75, caption: 'Pale crescent moonlight falls cold upon the stone lancet sill.' },
      { threshold: 100, caption: 'Entrusted to the midnight rider before dawn trumpets sound.' }
    ],
    hotspots: [
      { id: 'candelabra', xPercent: 17, yPercent: 36, label: 'Trim Tallow Candles', effect: 'warmth' },
      { id: 'battlements', xPercent: 79, yPercent: 38, label: 'Stir Valley Mist', effect: 'weather' },
      { id: 'waxseal', xPercent: 55, yPercent: 78, label: 'Catch Wax Seal', effect: 'shimmer' }
    ]
  },
  {
    id: 'american-frontier-crossing-1869',
    collection: 'american-frontier',
    era: 'american-frontier',
    eraLabel: 'American Frontier & Civil War · 1869',
    year: '1869',
    dateWritten: 'October 7, 1869',
    location: 'Red River Telegraph Station, Texas Territory',
    author: 'Caleb Vance',
    recipient: 'Sarah Boone',
    title: 'Lantern Over the Red River Crossing',
    salutation: 'Sarah,',
    body:
      "I sat down on the splintered timber porch of this frontier telegraph office as the western mesas burned deep copper and gold, setting my battered brass cavalry buckle beside the oil lantern just so my hands would remember what four years of war bought me. Far out across the sagebrush trail, dust still hangs where the evening stagecoach rattled north toward Abilene without stopping for mail.\nIt took me eight months of riding ragged cattle trails after Appomattox and two winters mending rail ties across Kansas just to save enough silver to buy back our homestead creek. Every night under open prairie stars I read your worn letters from Virginia until the creases tore through, trusting your promise that no dry season or carpetbagger sheriff could shake us apart.\nImagine my chest turning hollow as an empty canteen when the stage clerk here showed me the land deed sold clean to your cousin's timber company, and whispered that you wore white silk to his autumn wedding in St. Louis while telling the whole parish I perished beside the Chickamauga bridge. I do not blame a woman driven cornered by hunger and winter debts, Sarah - yet why could you not have written me one honest line across the wire instead of burying me alive in silence?\nTomorrow morning I saddle my bay gelding before sunrise and push west across the salt flats toward Santa Fe with nothing left in my saddlebag save your grandfather's silver watch and this final page. Keep the lantern lit in town if your heart still aches on windy nights; mine has ridden too far past betrayal to turn around.",
    closing: 'On the westward trail,',
    signature: 'Caleb',
    provenance:
      'An original post-Civil War and frontier western romance vignette blending homestead loss, telegraph towns, and bitter heartbreak.',
    archiveCode: 'US. 1869.10.07',
    sceneImage: SCENE_IMAGES.americanFrontierWest,
    sceneAlt:
      '1869 American frontier timber telegraph porch at sunset overlooking western mesas, glowing oil lantern, Civil War cavalry buckle, pocket watch, and letter.',
    atmosphere: 'dawn-sunbeams',
    musicMood: 'frontier-ballad',
    musicTitle: 'Red River Sunset Air',
    musicSubtitle: 'Trail Harmonica, Acoustic Guitar & Prairie Wind',
    accentHex: '#B45309',
    lightSource: { x: 0.29, y: 0.62, color: 'rgba(255, 192, 95, 0.45)' },
    beats: [
      { threshold: 0, caption: 'An oil hurricane lantern warms the weathered frontier porch desk.' },
      { threshold: 25, caption: 'Amber sunset deepens across distant red mesas and wagon trails.' },
      { threshold: 50, caption: 'Prairie wind stirs dust beside the brass cavalry buckle.' },
      { threshold: 75, caption: 'The open silver pocket watch gleams softly in fading twilight.' },
      { threshold: 100, caption: 'Folded beside the inkpot before the dawn saddle ride west.' }
    ],
    hotspots: [
      { id: 'lantern', xPercent: 29, yPercent: 62, label: 'Turn Up Oil Lantern', effect: 'warmth' },
      { id: 'plains', xPercent: 58, yPercent: 28, label: 'Stir Prairie Wind', effect: 'weather' },
      { id: 'watch', xPercent: 52, yPercent: 76, label: 'Gild Pocket Watch', effect: 'shimmer' }
    ]
  },
  {
    id: 'highlander-craigmore-1716',
    collection: 'clans-tudor',
    era: 'clans-tudor',
    eraLabel: 'Scottish Highlands · 1716',
    year: '1716',
    dateWritten: 'November 3, 1716',
    location: 'Craigmore Stone Croft, Loch Etive',
    author: 'Callum MacQuarrie',
    recipient: 'Mairi Campbell',
    title: 'Heather Mist at Craigmore',
    salutation: 'Mairi, dark thorn in my blood,',
    body:
      "The peat fire spits low embers across the stone hearth while freezing rain rattles the leaded panes above Loch Etive, and I have laid my basket-hilted claymore flat across our folded clan tartan so I might write without my hand shaking from wrath. On the rough oak planks beside my beeswax candle lies the sprig of purple heather you tucked inside my plaid the night we swore no clan feud could divide our shore.\nDo you know how many good men of my glen fell in the black heather pass above Glenorchy before sunrise? Not one redcoat soldier knew that sheep track through the fog until someone carried word straight from our midnight stone wall to your father's garrison captain. I watched my youngest cousin drop in the bracken calling your kinsman's name, and half my soul died beside him while I waited in vain for your warning beacon on the crag.\nYou sent a rider an hour too late, Mairi, clutching a desperate scrawl swearing your father forced the secret from your lips under threat of lock and key. Part of me aches to gather you onto my horse tonight and flee clear to the western isles where neither Campbell nor MacQuarrie banner flies; yet another colder voice hears the wind over those fresh graves and asks whether your love was ever sharp enough to defy your own blood.\nBy dawn the ships wait at Oban to carry remnants of our sept across the dark Atlantic. Meet me beneath the standing stone above the burn before the mist clears if you are willing to leave your father's name behind forever - or keep your silence, and let the sea wash both our vows away.",
    closing: 'Torn between clan and heart,',
    signature: 'Callum',
    provenance:
      'An original 1716 Scottish Highlands clan romance exploring divided loyalties, ambush betrayal, and desperate devotion.',
    archiveCode: 'CL. 1716.11.03',
    threadId: 'exchange-highlander-1716',
    threadRole: 'original',
    pairedLetterId: 'highlander-reply-1716',
    postStatus: 'sent',
    postStatusNote: 'Left beside the standing stone above the burn',
    sceneImage: SCENE_IMAGES.highlanderCottageMist,
    sceneAlt:
      '1716 Scottish Highlands stone croft window overlooking purple heather and misty loch, peat fire embers, clan tartan plaid, claymore hilt, heather sprig, and letter.',
    atmosphere: 'twilight-rain',
    musicMood: 'highland-nordic-air',
    musicTitle: 'Loch Etive Lament',
    musicSubtitle: 'Highland Flute Drone & Moorland Wind',
    accentHex: '#7C2D12',
    lightSource: { x: 0.54, y: 0.43, color: 'rgba(255, 195, 100, 0.46)' },
    beats: [
      { threshold: 0, caption: 'A single beeswax candle steadies against the damp Highland draft.' },
      { threshold: 25, caption: 'Purple heather mist sweeps off dark silver Loch Etive.' },
      { threshold: 50, caption: 'Peat embers glow orange beside the folded heirloom tartan.' },
      { threshold: 75, caption: 'Rain intensifies against the leaded timber casement.' },
      { threshold: 100, caption: 'Sealed over fresh heather before the dawn march to Oban.' }
    ],
    hotspots: [
      { id: 'candle', xPercent: 54, yPercent: 43, label: 'Trim Croft Candle', effect: 'warmth' },
      { id: 'loch', xPercent: 24, yPercent: 34, label: 'Stir Highland Mist', effect: 'weather' },
      { id: 'heather', xPercent: 46, yPercent: 80, label: 'Illuminate Heather', effect: 'shimmer' }
    ]
  },
  {
    id: 'viking-fjord-994',
    collection: 'clans-tudor',
    era: 'clans-tudor',
    eraLabel: 'Viking Age · 994',
    year: '994',
    dateWritten: 'First Frost, 994',
    location: 'Hardanger Fjord Longhouse, Norway',
    author: 'Astrid Sigurdsdottir',
    recipient: 'Halvar Eriksson',
    title: 'Frost on the Dragon Prow',
    salutation: 'Halvar, oar-breaker of my heart,',
    body:
      "Icicles hang like drawn teeth along the timber lintel of the longhouse door tonight while the northern lights shimmer pale green above the black fjord where our last dragon-prow longship rocks against the tide. Every warrior in the hall sleeps wrapped in sheepskins around the dying hearth pit, yet I sit awake beside this stone whale-oil lamp tracing the silver dragon arm ring you forged for my wrist.\nThree winter moons passed without word after your sails vanished past the Orkney reefs, while Jarl Torstein stood smiling beside my father's ale benches claiming your keel shattered on the northern rocks and no survivor breathed to tell the tale. Only tonight, when a drunken helmsman stumbled into our yard with frostbitten hands and confessed for a horn of silver, did I learn the bitter truth.\nTorstein bribed your own steersman to cut your anchor rope in the fog off Jutland, leaving your crew stranded unarmed on a hostile shore so I would bow my head and accept his ring before Yule. My own kinsmen sat at the long table nodding while they traded your honor like winter pelts, believing a woman's sorrow softens swiftly once the ice closes the sea.\nThey forgot I carry iron in my marrow too, Halvar. I have hidden dried meat, two fur cloaks, and your father's carved runes inside the skiff moored beneath the boathouse cliffs; before Torstein's guards wake at frostbreak, we row out past the headland toward open water - and heaven pity any traitor whose keel crosses our wake.",
    closing: 'Through ice, betrayal, and storm,',
    signature: 'Astrid',
    provenance:
      'An original late-10th-century Norse vignette blending fjord atmosphere, betrayed vows, and fierce devotion.',
    archiveCode: 'VK. 0994.11.18',
    sceneImage: SCENE_IMAGES.vikingFjordLonghouse,
    sceneAlt:
      'Timber Viking longhouse interior with frost on open doorway overlooking icy Norwegian fjord and moored dragon-prow longship under aurora, stone lamp, silver arm ring, and scroll.',
    atmosphere: 'candle-blossoms',
    musicMood: 'highland-nordic-air',
    musicTitle: 'Hardanger Winter Air',
    musicSubtitle: 'Northern Whistle, Drone & Fjord Wind',
    accentHex: '#0F766E',
    lightSource: { x: 0.6, y: 0.52, color: 'rgba(255, 190, 95, 0.45)' },
    beats: [
      { threshold: 0, caption: 'A stone whale-oil lamp flickers beside the silver dragon arm ring.' },
      { threshold: 25, caption: 'Cold aurora light ripples above the dragon-prow longship in the fjord.' },
      { threshold: 50, caption: 'Hearth smoke curls gently across carved timber runes and shields.' },
      { threshold: 75, caption: 'Winter sea mist thickens along the frost-rimmed doorway.' },
      { threshold: 100, caption: 'Rolled tight beside the arm ring before frostbreak escape.' }
    ],
    hotspots: [
      { id: 'oillamp', xPercent: 60, yPercent: 52, label: 'Brighten Stone Lamp', effect: 'warmth' },
      { id: 'fjord', xPercent: 28, yPercent: 38, label: 'Stir Fjord Mist', effect: 'weather' },
      { id: 'armring', xPercent: 52, yPercent: 80, label: 'Gild Silver Ring', effect: 'shimmer' }
    ]
  },
  {
    id: 'tudor-whitehall-1546',
    collection: 'clans-tudor',
    era: 'clans-tudor',
    eraLabel: 'Tudor Court Intrigue · 1546',
    year: '1546',
    dateWritten: 'January 22, 1546',
    location: 'Whitehall River Gallery, London',
    author: 'Lady Anne Seymour',
    recipient: 'Lord Thomas Wyatt-Vane',
    title: 'Crimson Velvet in the Tudor Gallery',
    salutation: 'Thomas - if you still dare claim that name,',
    body:
      "Midnight fog drifts thick off the River Thames against the diamond-leaded panes of the upper oak gallery, and the watchman's boots have passed down the corridor twice since I lit these three brass tapers. Behind me rests my lute unstrung beside the wainscot, and across the carved chair hangs the crimson velvet cloak you praised only three nights ago while whispering poetry beside the garden sundial.\nTwo hours past, the Queen's gentlewoman slipped a folded warrant beneath my door before the Privy Council guards could seal the river stair. Every word of the ciphered letters I wrote you from Windsor - every unguarded jest against the Chancellor and every trembling confession of our secret marriage pledge - lies copied in your own secretary's neat hand on the Council table tonight.\nTell me honestly before the Tower barge touches the watergate at dawn: was a barony in Kent and three thousand acres of abbey timber truly worth trading the only soul in this venomous court who ever looked at you without counting your coat of arms? You kissed my palm beneath the gallery sconces on Tuesday while your signet ring was already sealing my ruin downstairs.\nI burn no tears upon this linen for the Tower damp cannot frighten a woman who survived your deceit, Thomas. Take my gold signet back beside this half-melted stick of crimson wax, wear your velvet proudly before the King tomorrow, and pray you never catch sight of the river fog when conscience finally knocks upon your chamber door.",
    closing: 'Unbroken and no longer yours,',
    signature: 'Anne',
    provenance:
      'An original 1546 Tudor court drama of secret ciphers, Privy Council betrayal, and fierce farewell.',
    archiveCode: 'TD. 1546.01.22',
    sceneImage: SCENE_IMAGES.tudorCourtGallery,
    sceneAlt:
      '1546 Tudor oak-paneled gallery overlooking foggy River Thames, crimson velvet cloak, lute, glowing brass candelabra, gold signet ring, and wax-sealed letter.',
    atmosphere: 'candle-blossoms',
    musicMood: 'tudor-virginal',
    musicTitle: 'Whitehall Midnight Galliard',
    musicSubtitle: 'Tudor Harpsichord & Thames Hearth',
    accentHex: '#9F1239',
    lightSource: { x: 0.9, y: 0.42, color: 'rgba(255, 195, 100, 0.46)' },
    beats: [
      { threshold: 0, caption: 'Three brass tapers flicker along the dark Tudor oak wainscot.' },
      { threshold: 25, caption: 'Moonlit river fog gathers outside the leaded diamond panes.' },
      { threshold: 50, caption: 'Crimson sealing wax gleams beside the discarded gold signet ring.' },
      { threshold: 75, caption: 'Shadows lengthen down the quiet gallery toward the river stair.' },
      { threshold: 100, caption: 'Left upon the walnut desk before the dawn watergate bells.' }
    ],
    hotspots: [
      { id: 'tapers', xPercent: 90, yPercent: 42, label: 'Trim Candelabra', effect: 'warmth' },
      { id: 'thames', xPercent: 21, yPercent: 34, label: 'Stir Thames Fog', effect: 'weather' },
      { id: 'signet', xPercent: 86, yPercent: 78, label: 'Gild Signet Ring', effect: 'shimmer' }
    ]
  },
  {
    id: 'portuguese-princess-reply-1765',
    collection: 'portuguese-1765',
    era: 'portuguese-1765',
    eraLabel: 'Royal Reply · Never Sent · 1765',
    year: '1765',
    dateWritten: 'November 21, 1765',
    location: 'Queluz Royal Bedchamber, Portugal',
    author: 'Her Highness Dona Beatriz',
    recipient: 'Captain Mateus of the Royal Guard',
    title: 'The Unsent Ribbon of Queluz',
    salutation: 'Mateus, bravest soul within these walls,',
    body:
      "Ten minutes before the cathedral bells struck midnight, my ladies locked the tall cedar shutters from the outer corridor, and when I peered through the narrow louver above the marble fountain, I saw four musketeers in the Prime Minister's grey livery standing motionless beneath the cypress gate. Someone on the carriage stairs noticed my gloved hand linger when you opened the coach door, and they laid a snare in the dark hoping to catch us together.\nEvery bone in my chest ached to slip down the back staircase and tie my crimson ribbon round the iron lantern just as you asked, Mateus, yet I stood frozen beside this silver candelabra watching the frost brighten on the fountain rim because I knew the first flash of scarlet silk would seal your arrest before morning.\nSo I swallowed my cry behind the heavy brocade curtain and wrote these trembling pages here at my rosewood dressing table, knowing even as the quill scratches that no trusted page can cross the courtyard tonight without placing a blade at your throat. By sunrise I shall summon my uncle's carriage for the frontier convent at Evora and let all Lisbon whisper that I grew cold and proud overnight.\nForgive the cruel silence that spares your breathing, my forbidden captain; hide nothing for my sake, ride wherever open horizons still welcome honest men, and remember this unposted letter waits forever beneath my crimson ribbon.",
    closing: 'Guarding your life with my silence,',
    signature: 'Beatriz',
    provenance:
      'Original dramatic reply to Captain Mateus, locked away inside Her Highness Dona Beatriz’s dressing chest and stamped NEVER SENT to save his life.',
    archiveCode: 'PT. 1765.11.21',
    threadId: 'exchange-portuguese-1765',
    threadRole: 'reply',
    pairedLetterId: 'portuguese-guardhouse-1765',
    postStatus: 'never-sent',
    postStatusNote: 'Hidden beneath crimson ribbon to spare Mateus the firing squad',
    sceneImage: SCENE_IMAGES.replyPortugueseBedchamber1765,
    sceneAlt:
      'Candlelit 1765 Lisbon palace bedchamber at night looking out to moonlit Queluz fountain, silver candelabra, rosewood dressing table, crimson ribbon, and unsent parchment letter.',
    atmosphere: 'candle-blossoms',
    musicMood: 'lusitanian-baroque',
    musicTitle: 'Queluz Midnight Lament · 1765',
    musicSubtitle: 'Quiet Baroque Strings & Candlelight',
    accentHex: '#9F1239',
    lightSource: { x: 0.44, y: 0.46, color: 'rgba(255, 195, 105, 0.46)' },
    beats: [
      { threshold: 0, caption: 'Five silver tapers tremble beside the shuttered balcony doors.' },
      { threshold: 25, caption: 'Moonlight falls silent over the empty Queluz courtyard fountain.' },
      { threshold: 50, caption: 'Her crimson silk ribbon rests unmoved atop the folded sheet.' },
      { threshold: 75, caption: 'The palace watch passes far below the cedar shutters.' },
      { threshold: 100, caption: 'Stamped NEVER SENT and locked inside the velvet dressing chest.' }
    ],
    hotspots: [
      { id: 'candelabra', xPercent: 44, yPercent: 46, label: 'Trim Silver Tapers', effect: 'warmth' },
      { id: 'balcony', xPercent: 16, yPercent: 32, label: 'Stir Moonlit Breeze', effect: 'weather' },
      { id: 'ribbon', xPercent: 56, yPercent: 68, label: 'Gild Crimson Ribbon', effect: 'shimmer' }
    ]
  },
  {
    id: 'victorian-gilded-reply-1891',
    collection: 'victorian-gilded',
    era: 'victorian-gilded',
    eraLabel: 'Gilded Reply · Never Sent · 1891',
    year: '1891',
    dateWritten: 'November 15, 1891',
    location: 'Fifth Avenue Study, Midnight',
    author: 'Julian Ashford',
    recipient: 'Clara Caldwell',
    title: 'The Unposted Ledger Confession',
    salutation: 'Clara, who deserves far cleaner truth,',
    body:
      "I returned from the Boston evening train an hour ago to find every brass sconce dark save this single desk lamp, your diamond ring gleaming faintly beside the pale blue wire, and the heavy mahogany doorway silent as an empty vault. Even the steam radiator along the wall has cooled down to iron ticking while sleet brushes against the Fifth Avenue glass.\nWhat my frantic clerk wired ahead from Grand Central was only half the bargain inked in Whitman's library, Clara, and every bitter word you wrote tonight is earned if you see only the surface of that contract. Three days past, the Senator unlocked his iron safe and laid four defaulted railroad notes bearing your late father's genuine signature beside an arrest warrant drafted by the federal marshal for your mother's winter house.\nHe offered one merciless exchange before morning bell: my family's textile patent and an immediate quiet dissolution of our April banns, or seeing your father's name dragged through every Sunday broadsheet in Manhattan by dawn. I signed away our fortune and listened to his laughter without speaking a syllable, knowing if I confessed one line to your proud heart you would tear the agreement open and stand trial beside me rather than bend.\nNow your Newport trunk is already aboard the coastal express, and though my fingers shake to stamp your address on this unsealed envelope, I lock these pages inside my ledger tonight so your spirit walks onward unbroken and free.",
    closing: 'Taking the ruin quietly in your stead,',
    signature: 'Julian',
    provenance:
      'Original Gilded Age reply discovered locked inside Julian Ashford’s mahogany ledger after the house sale—stamped NEVER SENT so Clara could walk away unburdened.',
    archiveCode: 'VG. 1891.11.15',
    threadId: 'exchange-gilded-1891',
    threadRole: 'reply',
    pairedLetterId: 'victorian-gilded-sconce-1891',
    postStatus: 'never-sent',
    postStatusNote: 'Locked inside his Fifth Avenue ledger desk, never posted to Newport',
    sceneImage: SCENE_IMAGES.replyGildedLedger1891,
    sceneAlt:
      'Quiet 1891 Fifth Avenue mahogany study at midnight lit by a green-shaded brass electric lamp over an unsealed letter, folded railroad bonds, and cold hearth.',
    atmosphere: 'twilight-rain',
    musicMood: 'gilded-waltz',
    musicTitle: 'Fifth Avenue Nocturne · 1891',
    musicSubtitle: 'Classical Parlor Piano & Midnight Rain',
    accentHex: '#1E3A5F',
    lightSource: { x: 0.31, y: 0.42, color: 'rgba(255, 200, 120, 0.44)' },
    beats: [
      { threshold: 0, caption: 'A single green-shaded brass lamp lights the midnight mahogany desk.' },
      { threshold: 25, caption: 'Folded railroad bonds lie starkly beside the unsealed cream envelope.' },
      { threshold: 50, caption: 'Rain streaks slowly down the dark Fifth Avenue study window.' },
      { threshold: 75, caption: 'Cold ashes settle inside the silent black marble hearth.' },
      { threshold: 100, caption: 'Stamped NEVER SENT and locked behind glass-fronted ledgers.' }
    ],
    hotspots: [
      { id: 'greenlamp', xPercent: 31, yPercent: 42, label: 'Warm Desk Lamp', effect: 'warmth' },
      { id: 'windowrain', xPercent: 14, yPercent: 32, label: 'Deepen Night Rain', effect: 'weather' },
      { id: 'bonds', xPercent: 38, yPercent: 72, label: 'Illuminate Bond Papers', effect: 'shimmer' }
    ]
  },
  {
    id: 'medieval-reply-1342',
    collection: 'medieval',
    era: 'medieval',
    eraLabel: 'Medieval Reply · Never Sent · 1342',
    year: '1342',
    dateWritten: 'All Souls Dawn, 1342',
    location: 'Greywater Chapel Alcove',
    author: 'Lady Isolde of Greywater',
    recipient: 'Sir Rowan of Blackthorn',
    title: 'Locked Behind the Bell Tower',
    salutation: 'Rowan, sole lord of my unbroken oath,',
    body:
      "They barred the heavy oak chapel door from the courtyard an hour before midnight and quenched the iron wall torch outside this slit window just as I reached the lower bell-tower steps with oil and flint hidden inside my sleeve. From the narrow stone ledge I watched your dark cloak wait motionless below the misty pine ridge until the third frost bell rang.\nYou never rode into treason of your own making, my knight, and neither did my willing hand ink that forged betrothal your squire carried from the abbey gate. When my father's sworn clerk brought the crimson signet ring here yesterday evening to seal my compliance before winter council, I drew the velvet curtain aside and cast his treacherous band straight down into the deep stone well behind the cloister.\nFor that defiance they have posted halberds along the upper stair until the bishop's caravan arrives from York at noon, leaving me only this single guttering tallow candle, an illuminated vellum missal, and this unposted sheet hidden beneath its sewn red lining. My tears soak cleanly through the lower margin even as I pray some faithful falconer finds my words before your troop crosses the southern ford.\nRide south beyond reach of my father's lances before morning mist rises, Rowan; though stone locks me apart and this reply never clears the watchgate, no priest in Christendom can wed a soul already sworn beside yours.",
    closing: 'Captive yet unyielding,',
    signature: 'Isolde',
    provenance:
      'Original 14th-century reply written behind bolted chapel doors and stitched inside Lady Isolde’s crimson prayer book—confiscated and stamped NEVER SENT.',
    archiveCode: 'MED. 1342.11.02',
    threadId: 'exchange-medieval-1342',
    threadRole: 'reply',
    pairedLetterId: 'medieval-stone-keep-1342',
    postStatus: 'never-sent',
    postStatusNote: 'Sewn inside her velvet prayer book; intercepted before dawn',
    sceneImage: SCENE_IMAGES.replyMedievalChapel1342,
    sceneAlt:
      '14th-century stone chapel alcove at cold midnight with extinguished wall torch by iron-barred slit window, flickering tallow candle, velvet prayer book, folded vellum letter, and silver ring.',
    atmosphere: 'candle-blossoms',
    musicMood: 'chapel-choir-humming',
    musicTitle: 'Greywater Chapel Choir Vigil',
    musicSubtitle: 'Choral Voices Humming & Stone Silence',
    accentHex: '#7C2D12',
    lightSource: { x: 0.78, y: 0.34, color: 'rgba(255, 190, 95, 0.46)' },
    beats: [
      { threshold: 0, caption: 'One tallow candle flickers beside the crimson velvet missal.' },
      { threshold: 25, caption: 'Blue midnight mist presses cold against the iron-barred window.' },
      { threshold: 50, caption: 'The sealed vellum note slips quietly beneath the prayer book binding.' },
      { threshold: 75, caption: 'The extinguished wall sconce marks the bell tower’s silence.' },
      { threshold: 100, caption: 'Stamped NEVER SENT as southern hooves fade past the ford.' }
    ],
    hotspots: [
      { id: 'tallow', xPercent: 78, yPercent: 34, label: 'Trim Chapel Candle', effect: 'warmth' },
      { id: 'mist', xPercent: 34, yPercent: 42, label: 'Stir Midnight Mist', effect: 'weather' },
      { id: 'missal', xPercent: 65, yPercent: 74, label: 'Gild Vellum Seal', effect: 'shimmer' }
    ]
  },
  {
    id: 'highlander-reply-1716',
    collection: 'clans-tudor',
    era: 'clans-tudor',
    eraLabel: 'Highland Reply · Delivered · 1716',
    year: '1716',
    dateWritten: 'November 4, 1716',
    location: 'Craigmore Stable Loft, Before Dawn',
    author: 'Mairi Campbell',
    recipient: 'Callum MacQuarrie',
    title: 'Hoofbeats Before the Standing Stone',
    salutation: 'Callum, who knows every truth in my marrow,',
    body:
      "My black mare stands bridled beside the open stable door in the grey wet heather while this hanging storm lantern swings slowly over my oak saddle chest, and I write standing up with cold mud on my hems before waking the yard grooms. Thank heaven your letter reached the crooked rowan tree before midnight, for half the valley whispers that you already lay wounded or dead beyond the eastern ridge.\nHear me cleanly before you judge another heart in sorrow, Callum: my lips never spoke a single hill path to any garrison captain, nor did my hand open that cedar box beneath the eaves. My own seventeen-year-old brother Gavin took the drawn sheep track from my chamber at dusk, believing my father meant only to detain you until peace; when he saw dragoons load ball and bayonet at Glenorchy bridge, the boy rode clear across the bog without cloak to light your warning beacon and fell beneath a sentry's musket before reaching the crag.\nI buried his small silver bonnet pin in the peat beside the doorstep an hour ago and kissed my mother's sleeping forehead without waking a single Campbell watchman along the loch. Let my father keep every stone tower and rented acre in Argyll; I would rather wash salt decks aboard an exile brig beside you than warm my fingers over blood-bought embers.\nLook southward down the ridge as grey fog parts around the standing stone, my love: keep this soaked letter against your plaid, because my horse is already climbing the burn behind it and nothing on earth turns me back from Oban.",
    closing: 'Leaving blood and name behind for you,',
    signature: 'Mairi',
    provenance:
      'Original 1716 Highland reply carried down through dawn mist to the standing stone above Loch Etive before sailing west from Oban.',
    archiveCode: 'CL. 1716.11.04',
    threadId: 'exchange-highlander-1716',
    threadRole: 'reply',
    pairedLetterId: 'highlander-craigmore-1716',
    postStatus: 'sent',
    postStatusNote: 'Delivered beside the standing stone before the dawn ride to Oban',
    sceneImage: SCENE_IMAGES.replyHighlanderStable1716,
    sceneAlt:
      '1716 Scottish Highlands timber and stone stable loft before misty blue dawn with hanging brass lantern, wool tartan cloak, saddled dark horse outside, and sealed reply letter.',
    atmosphere: 'twilight-rain',
    musicMood: 'highland-nordic-air',
    musicTitle: 'Oban Dawn Departure',
    musicSubtitle: 'Warm Highland Whistle & Morning Rain',
    accentHex: '#14532D',
    lightSource: { x: 0.37, y: 0.34, color: 'rgba(255, 198, 108, 0.46)' },
    beats: [
      { threshold: 0, caption: 'A brass storm lantern warms the rough oak saddle chest.' },
      { threshold: 25, caption: 'Wet heather mist rolls across the moor beyond the barn door.' },
      { threshold: 50, caption: 'The saddled black mare waits patiently for the steep ridge climb.' },
      { threshold: 75, caption: 'Tartan wool folds beside the hurried wax-sealed confession.' },
      { threshold: 100, caption: 'Tucked inside her riding cloak as hoofbeats clear the gate.' }
    ],
    hotspots: [
      { id: 'barnlantern', xPercent: 37, yPercent: 34, label: 'Brighten Storm Lantern', effect: 'warmth' },
      { id: 'moor', xPercent: 58, yPercent: 32, label: 'Stir Heather Mist', effect: 'weather' },
      { id: 'chest', xPercent: 26, yPercent: 74, label: 'Gild Wax Seal', effect: 'shimmer' }
    ]
  },
  {
    id: 'eighties-brooklyn-reply-1984',
    collection: 'black-heritage',
    era: 'black-heritage',
    eraLabel: '1980s Reply · Brooklyn · 1984',
    year: '1984',
    dateWritten: 'October 19, 1984',
    location: 'Kitchen Table, 1:15 AM · Brooklyn',
    author: 'Simone',
    recipient: 'Marcus',
    title: 'Side B From the Kitchen Table',
    salutation: 'Hey Marcus, look on the counter,',
    body:
      "You fell asleep on the front sofa with your wool jacket still halfway over your knees before the late news finished, so I crept into the kitchen, turned your cassette tape cleanly over to Side B, and poured fresh water over two peppermint bags while autumn rain tapped the back windowpane. The overhead brass lamp makes the whole oak table look like a warm little island floating over Stuyvesant Avenue.\nI read your Side A note three straight times sitting right here in my robe, Marcus, and I had to blink hard twice before I could trust my ballpoint pen on these blue notebook lines. For two years after leaving Atlanta I kept half my winter coats still packed in boxes by the closet door, half-convinced that good things in my life always came with a quiet expiration date stamped underneath.\nThen tonight I walked up our brownstone steps frozen to the bone from working late in Manhattan, heard that bassline drifting through our transom, and smelled peppermint tea waiting before I even reached for my keys. When I saw how carefully you wiped the water ring off Mrs. Holloway's banister on your way upstairs just so she would not slip in the morning, every wall left inside me gave way cleanly.\nKeep Side B playing softly when your alarm rings at seven, baby, and reach inside your coat pocket before heading down to the A train: I wrote back with both feet planted finally right here beside you.",
    closing: 'Home for keeps, right on our stairs,',
    signature: 'Simone',
    provenance:
      'Original 1984 Brooklyn reply written at 1:15 AM beside steaming peppermint tea and a dual-deck cassette player.',
    archiveCode: 'BH. 1984.10.19',
    threadId: 'exchange-brooklyn-1984',
    threadRole: 'reply',
    pairedLetterId: 'eighties-brooklyn-1984',
    postStatus: 'sent',
    postStatusNote: 'Tucked into Marcus’s wool coat pocket before the 7 AM train',
    sceneImage: SCENE_IMAGES.replyBrooklynKitchen1984,
    sceneAlt:
      'Warm 1984 Brooklyn brownstone kitchen at 1:15 AM under brass pendant lamp with two steaming peppermint tea mugs, dual-deck cassette player, open notebook reply, and rain-streaked window.',
    atmosphere: 'cafe-rain',
    musicMood: 'eighties-soul-rhodes',
    musicTitle: 'Side B Kitchen Rhodes · 1984',
    musicSubtitle: 'Midnight Electric Piano & Rainy Window',
    accentHex: '#9A3412',
    lightSource: { x: 0.62, y: 0.27, color: 'rgba(255, 195, 100, 0.44)' },
    beats: [
      { threshold: 0, caption: 'An amber pendant lamp warms the quiet brownstone kitchen at 1:15 AM.' },
      { threshold: 25, caption: 'Steaming peppermint tea curls beside the open composition book.' },
      { threshold: 50, caption: 'Side B turns slowly inside the brushed aluminum cassette deck.' },
      { threshold: 75, caption: 'October rain reflects warm golden lamp glow along the dark glass.' },
      { threshold: 100, caption: 'Folded neatly from the spiral notebook for his morning coat pocket.' }
    ],
    hotspots: [
      { id: 'pendant', xPercent: 62, yPercent: 27, label: 'Warm Pendant Lamp', effect: 'warmth' },
      { id: 'kitchenrain', xPercent: 22, yPercent: 32, label: 'Deepen Window Rain', effect: 'weather' },
      { id: 'cassette', xPercent: 78, yPercent: 76, label: 'Catch Tape Sheen', effect: 'shimmer' }
    ]
  },
  {
    id: 'japanese-kyoto-1887',
    collection: 'japanese',
    era: 'japanese',
    eraLabel: 'Meiji Kyoto · 1887',
    year: '1887',
    dateWritten: 'August 16, 1887',
    location: 'Kiyamachi Cedar Veranda, Kyoto',
    author: 'Haruki Tachibana',
    recipient: 'Chiyo',
    title: 'Lanterns Over the Kamo River',
    salutation: 'Chiyo, who kept the river wind waiting,',
    body:
      "Evening paper lanterns have begun floating down the dark curve of the Kamo River below this cedar veranda, each tiny flame trembling across the current like a whispered vow returning home for Obon. Overhead, our wooden eaves sway gently beside glowing chouchin lanterns while the scent of damp bamboo, summer moss, and green Uji tea rises quietly beside my inkstone and celadon cup.\nThree long autumns have turned since I boarded the western packet steamer to apprentice with modern movable-type printers and bookbinders in Tokyo, carrying the pressed crimson maple leaf you slipped inside my pocket at Sanjo Bridge. When letters between us grew scarce after the second winter, I thought only that your father's failing health kept your hands occupied inside the tea shop from sunrise until bell curfew.\nOnly yesterday morning, stepping off the night carriage along Kawaramachi, did I learn from old Master Hasegawa why three of your parcels vanished unopened—and why a cruel rumour reached your street claiming I had wed a Yokohama silk broker's daughter in the capital. My former workshop partner confessed on his sickbed that he burned our letters out of envy so I might stay in Tokyo and inherit his pressroom alone.\nI have not unpacked my trunk nor drunk a drop since hearing the truth, Chiyo, because every stone along this veranda still remembers the evening you promised to wait past three harvests if I kept my craft honest. Look inside the folded washi sleeve beside this red maple leaf: I brought back the blue-and-white Kyoto comb you gave me three summers ago, and I will stand beside the stone lantern at Nanzen-ji bridge tomorrow before first light, praying you have not closed your door against my footsteps.",
    closing: 'Faithful across every mile and silent season,',
    signature: 'Haruki',
    provenance:
      'An original Meiji-era Kyoto romance set along a lantern-lit Kamo River veranda during the August Obon river festival.',
    archiveCode: 'JP. 1887.08.16',
    sceneImage: SCENE_IMAGES.japaneseKyotoRiver,
    sceneAlt:
      '1880s Meiji-era Kyoto wooden tea veranda at twilight overlooking floating paper lanterns on the Kamo River, glowing chouchin lanterns, celadon tea cup, brush, inkstone, washi letter, and pressed red maple leaf.',
    atmosphere: 'candle-blossoms',
    musicMood: 'shimla-santoor',
    musicTitle: 'Kamogawa Lantern Nocturne',
    musicSubtitle: 'Plucked Koto-Zither Strings & River Breeze',
    accentHex: '#9F1239',
    lightSource: { x: 0.57, y: 0.16, color: 'rgba(255, 185, 85, 0.45)' },
    beats: [
      { threshold: 0, caption: 'Warm paper lanterns sway along the cedar veranda above Kamo River.' },
      { threshold: 25, caption: 'Glowing river lanterns drift downstream across the twilight current.' },
      { threshold: 50, caption: 'Sumi ink glistens softly beside the pressed crimson maple leaf.' },
      { threshold: 75, caption: 'Mountain mist settles indigo above the northern Kyoto hills.' },
      { threshold: 100, caption: 'Folded gently into washi paper before the dawn walk to Nanzen-ji.' }
    ],
    hotspots: [
      { id: 'chouchin', xPercent: 57, yPercent: 16, label: 'Warm Paper Lantern', effect: 'warmth' },
      { id: 'river', xPercent: 78, yPercent: 52, label: 'Stir River Breeze', effect: 'weather' },
      { id: 'maple', xPercent: 54, yPercent: 74, label: 'Highlight Maple Leaf', effect: 'shimmer' }
    ]
  },
  {
    id: 'japanese-kamakura-1925',
    collection: 'japanese',
    era: 'japanese',
    eraLabel: 'Taisho Seaside · Kamakura · 1925',
    year: '1925',
    dateWritten: 'February 11, 1925',
    location: 'Yuigahama Timber Study, Kamakura',
    author: 'Setsuko Hasegawa',
    recipient: 'Kenji',
    title: 'The Last Train From Kamakura',
    salutation: 'Kenji, to whom I finally owe clean truth,',
    body:
      "Fine coastal snow has begun drifting silently past the open engawa doors onto our garden camellias, turning the dark pine boughs white above Sagami Bay while the charcoal brazier beside my knee ticks with quiet warmth. Across the curve of the dark shoreline, the warm yellow windows of the last evening coastal train have just glided past the headland toward the harbor station before vanishing behind the pines.\nOn this low cedar writing table rests the charcoal-grey wool scarf you left draped across the railway bench in Shimbashi the morning we parted in bitter silence—mended carefully now along the torn fringe with crimson silk thread so the cold northern sea winds off Hakodate will never find a gap. Whenever I trace the weave with my fingers, I hear the rain drumming on the iron station roof and remember how hard I forced my voice to sound indifferent as your departure bell rang.\nYou believed I refused your hand because I doubted your quiet engineer's future or resented the long winter months ahead in Hokkaido, Kenji, yet the honest truth stayed locked behind my teeth until my lungs healed enough to speak without fear. Two days before your north-bound orders arrived, the hospital physician had warned me that my fever might demand a full year beside the salt air in Kamakura, and I chose to bruise your pride at the platform rather than chain your youth to a sickroom window.\nNow the February sea wind feels gentle again against my shoulders, the camellias are opening white beneath fresh snow, and the doctor signed my full recovery note this very afternoon. If your heart has room left for a woman too stubborn to ask for patience when winter struck hardest, step off the midnight coastal train beside Yuigahama crossing whenever spring clears the northern pass—my desk lamp stays lit by the open pines.",
    closing: 'Waiting beside the snowy pines,',
    signature: 'Setsuko',
    provenance:
      'An original 1925 Taisho-era Kamakura correspondence set beside snowy engawa shoji doors, charcoal hibachi warmth, and coastal railway lights.',
    archiveCode: 'JP. 1925.02.11',
    sceneImage: SCENE_IMAGES.japaneseKamakuraSnow,
    sceneAlt:
      '1920s Taisho-era Kamakura timber study at snowy twilight with amber brass desk lamp, glowing charcoal hibachi, fountain pen, letter, mended wool scarf, and open shoji doors overlooking snowy pines and passing coastal train.',
    atmosphere: 'candle-blossoms',
    musicMood: 'beethoven-sonata',
    musicTitle: 'Yuigahama Winter Sonata · 1925',
    musicSubtitle: 'Classical Grand Piano & Coastal Snow',
    accentHex: '#1E3A5F',
    lightSource: { x: 0.62, y: 0.58, color: 'rgba(255, 196, 110, 0.46)' },
    beats: [
      { threshold: 0, caption: 'An amber brass lamp warms the quiet cedar study beside the hibachi.' },
      { threshold: 25, caption: 'Soft snowflakes settle across white camellias and coastal pine boughs.' },
      { threshold: 50, caption: 'Warm lights of the evening coastal train trace the distant snowy bay.' },
      { threshold: 75, caption: 'Crimson mending thread catches the lamplight along his wool scarf.' },
      { threshold: 100, caption: 'Left beside the inkwell as winter begins softening toward spring.' }
    ],
    hotspots: [
      { id: 'desklamp', xPercent: 62, yPercent: 58, label: 'Warm Desk Lamp', effect: 'warmth' },
      { id: 'snowbay', xPercent: 34, yPercent: 48, label: 'Stir Coastal Snow', effect: 'weather' },
      { id: 'scarf', xPercent: 42, yPercent: 79, label: 'Highlight Mended Scarf', effect: 'shimmer' }
    ]
  }
];
