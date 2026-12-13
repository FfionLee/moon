/* ==========================================================================
   SELENE — Lunar Science Data & Knowledge Base
   ========================================================================== */

const LUNAR_LAYERS = {
  crust: {
    name: 'Crust',
    depth: '34 – 43 km average thickness',
    status: 'fact',
    statusLabel: 'Established Fact',
    description:
      'Composed primarily of oxygen, silicon, magnesium, iron, calcium, and aluminum—especially light-colored plagioclase feldspar (anorthosite) in the highlands and darker basalt in the maria. NASA\'s GRAIL gravity mission revealed the crust is significantly thinner than once thought and noticeably thicker on the far side than on the near side.'
  },
  mantle: {
    name: 'Mantle',
    depth: '~40 km down to ~1,350 km',
    status: 'fact',
    statusLabel: 'Established Fact',
    description:
      'Making up most of the Moon\'s volume, the rigid rocky mantle is rich in dense silicate minerals like olivine and pyroxene. Ancient deep melting in the upper mantle produced the basaltic lavas that flooded the lunar maria billions of years ago.'
  },
  melt: {
    name: 'Partial Melt Boundary Layer',
    depth: '~1,250 – 1,400 km depth',
    status: 'theory',
    statusLabel: 'Scientific Theory',
    description:
      'Reanalysis of Apollo seismic data and tidal dissipation measurements suggests a ~150 km thick partially molten zone wrapping the outer core. Its exact composition and melt fraction remain active areas of lunar geophysics research.'
  },
  'outer-core': {
    name: 'Fluid Outer Core',
    depth: 'Radius ~330 km',
    status: 'fact',
    statusLabel: 'Established Fact',
    description:
      'Seismic reflections from Apollo-era seismometers and lunar laser ranging show a small, iron-rich liquid outer core. Unlike Earth\'s massive core, the Moon\'s entire metallic core accounts for less than ~2% of its total mass.'
  },
  'inner-core': {
    name: 'Solid Inner Core',
    depth: 'Radius ~240 – 258 km',
    status: 'theory',
    statusLabel: 'Scientific Theory',
    description:
      'A 2023 geophysical modeling study combining Apollo seismic data, GRAIL gravity, and laser ranging strongly supports a solid, iron-density inner core (~258 km radius). Direct future seismometers on the lunar surface (such as Farside Seismic Suite) will test this model further.'
  }
};

const LUNAR_PHASES = [
  {
    name: 'New Moon',
    illumination: '0%',
    angle: 0,
    geometry: 'The Moon lies roughly between Earth and the Sun, so its sunlit hemisphere faces away from us.',
    viewing: 'Not visible in the night sky (except during a solar eclipse when alignment is exact).'
  },
  {
    name: 'Waxing Crescent',
    illumination: '15%',
    angle: 45,
    geometry: 'As the Moon moves eastward in its orbit, a thin sunlit sliver appears on the right side (Northern Hemisphere).',
    viewing: 'Best seen low in the western sky shortly after sunset; often shows soft "Earthshine" on the dark portion.'
  },
  {
    name: 'First Quarter',
    illumination: '50%',
    angle: 90,
    geometry: 'The Moon is one-quarter of the way through its cycle, forming a 90° angle with Earth and the Sun.',
    viewing: 'Rises around noon and is high in the sky at sunset—ideal for viewing crater shadows along the terminator.'
  },
  {
    name: 'Waxing Gibbous',
    illumination: '82%',
    angle: 135,
    geometry: 'More than half of the near side is illuminated and growing brighter each night toward Full Moon.',
    viewing: 'Visible in the eastern sky by late afternoon and throughout most of the night.'
  },
  {
    name: 'Full Moon',
    illumination: '100%',
    angle: 180,
    geometry: 'Earth lies between the Sun and the Moon, allowing us to see the entire sunlit hemisphere.',
    viewing: 'Rises around sunset and sets around sunrise. Because sunlight hits head-on, craters cast minimal shadows.'
  },
  {
    name: 'Waning Gibbous',
    illumination: '82%',
    angle: 225,
    geometry: 'After Full Moon, the illuminated fraction decreases ("wanes") night by night.',
    viewing: 'Rises after sunset and remains visible into the early morning sky.'
  },
  {
    name: 'Third (Last) Quarter',
    illumination: '50%',
    angle: 270,
    geometry: 'Three-quarters through the synodic month, the opposite half of the Moon is illuminated compared to First Quarter.',
    viewing: 'Rises around midnight and is prominent in the morning daylight sky.'
  },
  {
    name: 'Waning Crescent',
    illumination: '15%',
    angle: 315,
    geometry: 'Only a slender crescent remains illuminated before the Moon returns to New Moon.',
    viewing: 'Best spotted low in the eastern sky just before dawn.'
  }
];

const LUNAR_MISSIONS = [
  {
    name: 'Luna 2 & 3',
    year: '1959',
    agency: 'USSR',
    type: 'robotic',
    headline: 'First spacecraft to reach the Moon & photograph the far side.',
    details: 'Luna 2 impacted near Mare Imbrium, and weeks later Luna 3 captured the first-ever images of the hidden far side, revealing far fewer dark lava plains than on the near side.'
  },
  {
    name: 'Luna 9',
    year: '1966',
    agency: 'USSR',
    type: 'robotic',
    headline: 'First survivable soft landing on the Moon.',
    details: 'Landed in Oceanus Procellarum, sent back the first surface panoramas, and proved lunar dust could support a spacecraft.'
  },
  {
    name: 'Apollo 8',
    year: '1968',
    agency: 'NASA',
    type: 'crewed',
    headline: 'First humans to orbit the Moon and capture "Earthrise."',
    details: 'Frank Borman, Jim Lovell, and Bill Anders orbited the Moon 10 times, validating deep-space navigation for human landings.'
  },
  {
    name: 'Apollo 11',
    year: '1969',
    agency: 'NASA',
    type: 'crewed',
    headline: 'First human footsteps on another world.',
    details: 'Neil Armstrong and Buzz Aldrin landed in the Sea of Tranquility while Michael Collins orbited above, returning 21.5 kg of lunar rocks.'
  },
  {
    name: 'Lunokhod 1',
    year: '1970',
    agency: 'USSR',
    type: 'robotic',
    headline: 'First robotic rover on another world.',
    details: 'Operated for 10 months across 10.5 km of Mare Imbrium and carried a laser retroreflector still used today.'
  },
  {
    name: 'Apollo 17',
    year: '1972',
    agency: 'NASA',
    type: 'crewed',
    headline: 'Final Apollo landing—with the first scientist-astronaut.',
    details: 'Geologist Harrison Schmitt and Eugene Cernan collected 110.5 kg of samples, bringing Apollo\'s total to 382 kg.'
  },
  {
    name: 'Chandrayaan-1',
    year: '2008',
    agency: 'ISRO',
    type: 'robotic',
    headline: 'Helped discover widespread water molecules on the Moon.',
    details: 'India\'s first lunar orbiter carried NASA\'s M3 spectrometer, overturning the long-held idea of a completely bone-dry Moon.'
  },
  {
    name: 'LRO',
    year: '2009–Now',
    agency: 'NASA',
    type: 'robotic',
    headline: 'Mapped the Moon in ultra-high resolution.',
    details: 'The Lunar Reconnaissance Orbiter created the most detailed global topographic and temperature map of any world besides Earth.'
  },
  {
    name: 'Chang\'e 4',
    year: '2019',
    agency: 'CNSA',
    type: 'robotic',
    headline: 'First soft landing on the Moon\'s far side.',
    details: 'Landed in Von Kármán crater with the Yutu-2 rover, relaying data through the Queqiao satellite.'
  },
  {
    name: 'Chandrayaan-3',
    year: '2023',
    agency: 'ISRO',
    type: 'robotic',
    headline: 'First soft landing near the lunar South Pole.',
    details: 'The Vikram lander and Pragyan rover touched down at 69.3°S, measuring regolith heat flow and detecting sulfur in situ.'
  },
  {
    name: 'SLIM',
    year: '2024',
    agency: 'JAXA',
    type: 'robotic',
    headline: 'Demonstrated ~55-meter "pinpoint" landing accuracy.',
    details: 'Japan\'s Smart Lander for Investigating Moon used vision-based navigation and survived multiple freezing lunar nights.'
  },
  {
    name: 'Chang\'e 6',
    year: '2024',
    agency: 'CNSA',
    type: 'robotic',
    headline: 'Returned the first-ever samples from the lunar far side.',
    details: 'Brought 1,935 grams of rock and soil from Apollo Basin back to Earth to help explain why the two sides of the Moon differ.'
  },
  {
    name: 'Artemis Program',
    year: '2022–Now',
    agency: 'NASA',
    type: 'crewed',
    headline: 'International effort returning humans to the lunar South Pole.',
    details: 'Led by NASA with ESA, JAXA, and CSA; Artemis I flew Orion around the Moon in 2022 to prepare for crewed missions.'
  }
];

const TIMELINE_EVENTS = [
  {
    year: '~4.51 Ga',
    shortTitle: 'Origin of the Moon',
    category: 'Science',
    status: 'theory',
    title: 'Giant Impact Forms the Moon (~4.51 Billion Years Ago)',
    description:
      'According to the leading Giant-Impact Hypothesis, a Mars-sized protoplanet (Theia) struck the early Earth, throwing molten debris into orbit that rapidly accreted into the Moon. Radiometric dating of lunar zircons anchors this event to ~4.51 billion years ago.'
  },
  {
    year: '1609',
    shortTitle: 'Galileo\'s Telescope',
    category: 'Science',
    status: 'fact',
    title: 'Galileo Observes Lunar Mountains & Craters',
    description:
      'Galileo Galilei turned his telescope toward the Moon and sketched its rough, cratered terrain—overturning the ancient belief that celestial bodies were perfectly smooth spheres.'
  },
  {
    year: '1959',
    shortTitle: 'Luna 2 & 3',
    category: 'Robotic',
    status: 'fact',
    title: 'First Impact & First View of the Far Side',
    description:
      'The Soviet Union\'s Luna 2 became the first spacecraft to reach the Moon, and Luna 3 captured the first images of the hidden far side.'
  },
  {
    year: '1966',
    shortTitle: 'Luna 9 Soft Landing',
    category: 'Robotic',
    status: 'fact',
    title: 'First Survivable Soft Landing',
    description:
      'Luna 9 landed safely on the lunar surface and beamed back the first ground-level panoramas, proving spacecraft could land without sinking into deep dust.'
  },
  {
    year: '1968',
    shortTitle: 'Apollo 8 Earthrise',
    category: 'Crewed',
    status: 'fact',
    title: 'First Humans Orbit the Moon',
    description:
      'Apollo 8 carried three astronauts into lunar orbit, capturing the iconic "Earthrise" photograph that transformed humanity\'s view of our home planet.'
  },
  {
    year: '1969',
    shortTitle: 'Apollo 11 Landing',
    category: 'Crewed',
    status: 'fact',
    title: 'First Human Footsteps on the Moon',
    description:
      'On July 20, 1969, Neil Armstrong and Buzz Aldrin landed in the Sea of Tranquility, returning the first lunar rocks for laboratory analysis.'
  },
  {
    year: '1972',
    shortTitle: 'Apollo 17 Finale',
    category: 'Crewed',
    status: 'fact',
    title: 'Most Extensive Apollo Geology Mission',
    description:
      'Apollo 17 completed the Apollo lunar landings, with astronaut-geologist Harrison Schmitt helping bring the program\'s total sample collection to 382 kg.'
  },
  {
    year: '2008',
    shortTitle: 'Chandrayaan-1 Water',
    category: 'Science',
    status: 'fact',
    title: 'Widespread Lunar Water Molecules Detected',
    description:
      'India\'s Chandrayaan-1 orbiter, with NASA\'s M3 spectrometer, overturned the "bone-dry Moon" assumption by detecting water and hydroxyl signatures across the surface.'
  },
  {
    year: '2009',
    shortTitle: 'LRO & LCROSS',
    category: 'Robotic',
    status: 'fact',
    title: 'Polar Water Ice Confirmed',
    description:
      'NASA\'s LCROSS mission intentionally impacted Cabeus crater near the South Pole, kicking up a plume that confirmed water ice trapped in permanent shadow.'
  },
  {
    year: '2019',
    shortTitle: 'Chang\'e 4 Far Side',
    category: 'Robotic',
    status: 'fact',
    title: 'First Soft Landing on the Lunar Far Side',
    description:
      'China\'s Chang\'e 4 lander and Yutu-2 rover touched down in Von Kármán crater, opening direct surface exploration of the Moon\'s mysterious far hemisphere.'
  },
  {
    year: '2023',
    shortTitle: 'Chandrayaan-3',
    category: 'Robotic',
    status: 'fact',
    title: 'First Landing Near the Lunar South Pole',
    description:
      'ISRO\'s Chandrayaan-3 safely landed at 69.3°S latitude, pioneering operations in the scientifically rich south polar region.'
  },
  {
    year: '2024',
    shortTitle: 'SLIM & Chang\'e 6',
    category: 'Robotic',
    status: 'fact',
    title: 'Pinpoint Landing & First Far-Side Samples Returned',
    description:
      'Japan\'s SLIM demonstrated ~55-meter pinpoint landing accuracy, and China\'s Chang\'e 6 returned 1.935 kg of rock and soil from the Moon\'s far side to Earth.'
  }
];

const MOON_FACTS = [
  {
    icon: '&#127755;',
    stat: '10+ min',
    title: 'Moonquakes Ring Like a Bell',
    status: 'fact',
    teaser: 'Shallow moonquakes last far longer than earthquakes.',
    text: 'Apollo seismometers recorded thousands of moonquakes caused by Earth\'s tidal pull, thermal shifts at sunrise, and slow interior cooling. Because the dry, fractured crust doesn\'t dampen vibrations well, quakes can ring for over 10 minutes.'
  },
  {
    icon: '&#128099;',
    stat: 'Millions yrs',
    title: 'Footprints Almost Never Fade',
    status: 'fact',
    teaser: 'Apollo bootprints are still crisp in the lunar dust.',
    text: 'With no wind, rain, or flowing water to erode them, astronaut footprints will survive for millions of years—slowly softened only by microscopic micrometeorite impacts.'
  },
  {
    icon: '&#128207;',
    stat: '3.8 cm/yr',
    title: 'The Moon Is Drifting Away',
    status: 'fact',
    teaser: 'It recedes at roughly the speed fingernails grow.',
    text: 'Laser beams bounced off Apollo and Lunokhod retroreflectors prove tidal friction transfers energy from Earth\'s spin to the Moon\'s orbit, pushing it outward by ~3.8 cm every year.'
  },
  {
    icon: '&#128065;',
    stat: '59%',
    title: 'We See More Than Half the Moon',
    status: 'fact',
    teaser: 'A gentle wobble lets us peek around the edges.',
    text: 'Even though the Moon is tidally locked, its slightly elliptical orbit and axial tilt create "libration," allowing observers on Earth to see 59% of the lunar surface over time.'
  },
  {
    icon: '&#127777;',
    stat: '300°C swing',
    title: 'Extreme Day-to-Night Temperatures',
    status: 'fact',
    teaser: 'Scorching hot in sunlight, brutally cold at night.',
    text: 'Without an insulating atmosphere, lunar equatorial temperatures hit +120°C during the 14-day lunar daytime and plunge to -130°C at night—and below -240°C in shadowed polar craters.'
  },
  {
    icon: '&#127765;',
    stat: '~0.5° wide',
    title: 'The "Moon Illusion" Tricks Your Brain',
    status: 'fact',
    teaser: 'A giant rising Moon is the exact same size overhead.',
    text: 'Photographs prove the Moon\'s angular size doesn\'t grow near the horizon—in fact it\'s slightly farther away. Our brains simply perceive horizon objects as larger.'
  },
  {
    icon: '&#9878;',
    stat: '4,670 km',
    title: 'The Orbit Center Lies Inside Earth',
    status: 'fact',
    teaser: 'Earth and the Moon waltz around a shared point.',
    text: 'Because Earth is 81 times more massive than the Moon, their shared center of mass (barycenter) sits ~4,670 km from Earth\'s center—still inside Earth\'s 6,371 km radius.'
  },
  {
    icon: '&#128201;',
    stat: '~50 meters',
    title: 'The Moon Is Slowly Shrinking',
    status: 'fact',
    teaser: 'Cooling interiors wrinkle the Moon like a raisin.',
    text: 'Over hundreds of millions of years, the cooling interior has contracted the Moon\'s radius by about 50 meters, pushing up cliff-like "lobate scarps" photographed by LRO.'
  },
  {
    icon: '&#129514;',
    stat: '2 Faces',
    title: 'Why the Far Side Has Fewer Lava Plains',
    status: 'theory',
    teaser: 'The near and far sides look surprisingly different.',
    text: 'Scientists know the far side has a thicker crust and far fewer dark maria, but the exact cause is still active research—leading theories include heat from early molten Earth or a giant ancient impact.'
  }
];

const QUIZ_QUESTIONS = [
  {
    question: 'What is the leading scientific theory for how the Moon formed?',
    options: [
      'A Mars-sized protoplanet (Theia) collided with early Earth, ejecting debris that formed the Moon',
      'Earth captured a passing asteroid from the outer Solar System',
      'The Moon split off from a rapidly spinning Earth due to centrifugal force',
      'A comet froze in Earth\'s orbit 1 billion years ago'
    ],
    correct: 0,
    explanation: 'The Giant-Impact Hypothesis best explains the Moon\'s iron-poor core and why its rock isotopes match Earth\'s mantle. Because details of the collision are still refined, it is classified as a leading scientific theory.'
  },
  {
    question: 'What causes the Moon\'s phases?',
    options: [
      'Earth\'s shadow falling across the Moon each month',
      'Our changing viewing angle of the Moon\'s sunlit half as it orbits Earth',
      'Clouds in the Moon\'s atmosphere blocking sunlight',
      'The Moon\'s distance from the Sun changing dramatically'
    ],
    correct: 1,
    explanation: 'Established fact: Half of the Moon is always lit by the Sun. Phases occur because we see different fractions of that lit half as the Moon orbits Earth. Earth\'s shadow only causes lunar eclipses.'
  },
  {
    question: 'Which mission achieved humanity\'s first soft landing on the Moon\'s far side?',
    options: [
      'Apollo 17 (NASA)',
      'Luna 9 (Soviet Union)',
      'Chang\'e 4 (CNSA)',
      'Chandrayaan-3 (ISRO)'
    ],
    correct: 2,
    explanation: 'In January 2019, China\'s Chang\'e 4 lander and Yutu-2 rover touched down in Von Kármán crater on the far side, communicating via the Queqiao relay satellite.'
  },
  {
    question: 'Approximately how fast is the Moon drifting away from Earth?',
    options: [
      '3.8 centimeters per year',
      '3.8 meters per year',
      '3.8 kilometers per year',
      'It is actually spiraling closer to Earth'
    ],
    correct: 0,
    explanation: 'Established fact: Laser ranging measurements using retroreflectors left on the Moon show it recedes at about 3.8 cm per year due to tidal interactions.'
  },
  {
    question: 'Where has water ice been confirmed on the Moon?',
    options: [
      'In underground rivers beneath the Sea of Tranquility',
      'In permanently shadowed craters near the lunar poles',
      'Floating as clouds above the highlands',
      'No water has ever been detected on the Moon'
    ],
    correct: 1,
    explanation: 'Established fact: Orbital observations (including Chandrayaan-1 and LRO) and the 2009 LCROSS impact confirmed water ice preserved in frigid, permanently shadowed polar craters.'
  },
  {
    question: 'Why do we always see roughly the same side of the Moon from Earth?',
    options: [
      'The Moon does not rotate on its axis at all',
      'The Moon rotates once per orbit (tidal locking / synchronous rotation)',
      'The far side is always in complete darkness',
      'Earth\'s magnetic field holds one side in place'
    ],
    correct: 1,
    explanation: 'Established fact: The Moon does rotate! It spins once every 27.3 days—the exact same time it takes to orbit Earth—keeping the near side facing us.'
  },
  {
    question: 'Which nation became the first to soft-land a spacecraft near the Moon\'s South Pole in 2023?',
    options: [
      'Japan (JAXA)',
      'India (ISRO)',
      'United States (NASA)',
      'European Space Agency (ESA)'
    ],
    correct: 1,
    explanation: 'ISRO\'s Chandrayaan-3 Vikram lander touched down near 69.3°S latitude in August 2023, deploying the Pragyan rover.'
  },
  {
    question: 'What are the dark patches visible on the Moon\'s near side (lunar maria)?',
    options: [
      'Ancient liquid oceans that evaporated',
      'Deep shadows cast by lunar mountains',
      'Solidified plains of ancient basaltic lava',
      'Deposits of dark interstellar dust'
    ],
    correct: 2,
    explanation: 'Established fact: Early astronomers called them "maria" (seas), but Apollo samples proved they are vast plains of dark basaltic volcanic rock that flooded ancient impact basins.'
  }
];

const VOICE_KNOWLEDGE_BASE = [
  {
    keywords: ['form', 'origin', 'theia', 'created', 'born', 'giant impact', 'age', 'old'],
    answer:
      'The leading scientific theory—the Giant-Impact Hypothesis—proposes that about 4.51 billion years ago, a Mars-sized protoplanet named Theia collided with early Earth, ejecting molten debris that coalesced into the Moon. Established facts supporting this include Apollo rocks sharing nearly identical oxygen isotopes with Earth and the Moon\'s surprisingly small iron core.'
  },
  {
    keywords: ['one side', 'far side', 'dark side', 'tidal lock', 'rotate', 'spin', 'synchronous'],
    answer:
      'We always see roughly the same near side because the Moon is tidally locked: it rotates on its axis once every 27.3 days, matching its orbital period around Earth. Note that there is no permanent "dark side"—the far side receives just as much sunlight as the near side! Thanks to a slight wobble called libration, we can actually see 59% of the Moon\'s surface over time.'
  },
  {
    keywords: ['phase', 'full moon', 'new moon', 'crescent', 'gibbous', 'quarter', 'eclipse'],
    answer:
      'Moon phases are caused by our changing viewing angle of the Moon\'s sunlit half as it orbits Earth every 29.5 days (from Full Moon to Full Moon)—not by Earth\'s shadow. Earth\'s shadow only falls on the Moon during a lunar eclipse. You can test all 8 phases in the Overview section\'s Phase Explorer!'
  },
  {
    keywords: ['water', 'ice', 'drink', 'polar', 'south pole', 'lcross'],
    answer:
      'Yes! It is an established fact that water exists on the Moon. India\'s Chandrayaan-1 detected widespread water molecules in 2008, and NASA\'s 2009 LCROSS mission confirmed water ice trapped inside frigid, permanently shadowed craters near the lunar poles—a crucial resource for future astronauts.'
  },
  {
    keywords: ['apollo', 'armstrong', 'aldrin', '1969', 'first human', 'walk', 'moonwalk'],
    answer:
      'NASA\'s Apollo program landed 12 astronauts on the Moon between 1969 and 1972. Apollo 11\'s Neil Armstrong and Buzz Aldrin were the first humans to walk on another world on July 20, 1969. Across six landings, Apollo returned 382 kilograms of lunar rocks that revolutionized planetary science.'
  },
  {
    keywords: ['change', "chang'e", 'china', 'cnsa', 'yutu'],
    answer:
      'China\'s CNSA has achieved major lunar milestones: Chang\'e 4 made the first-ever soft landing on the Moon\'s far side in 2019, Chang\'e 5 returned young volcanic samples in 2020, and in 2024 Chang\'e 6 returned 1.935 kilograms of rock and soil from the far side—a historic first.'
  },
  {
    keywords: ['chandrayaan', 'india', 'isro', 'vikram', 'pragyan'],
    answer:
      'India\'s ISRO made history twice: Chandrayaan-1 (2008) helped discover water molecules on the lunar surface, and Chandrayaan-3 (2023) became the first mission to achieve a soft landing near the Moon\'s south polar region with its Vikram lander and Pragyan rover.'
  },
  {
    keywords: ['slim', 'japan', 'jaxa', 'pinpoint'],
    answer:
      'In January 2024, Japan\'s JAXA landed SLIM (Smart Lander for Investigating Moon) within about 55 meters of its target—demonstrating groundbreaking pinpoint landing accuracy and even surviving multiple freezing lunar nights.'
  },
  {
    keywords: ['artemis', 'future', 'return', 'next', 'orion'],
    answer:
      'NASA\'s Artemis program—with international partners including ESA, JAXA, and CSA—is returning humans to the Moon. Artemis I successfully flew the uncrewed Orion spacecraft around the Moon in 2022, paving the way for crewed lunar flybys and sustainable exploration near the lunar South Pole.'
  },
  {
    keywords: ['luna', 'soviet', 'ussr', 'russia', 'lunokhod'],
    answer:
      'The Soviet Union\'s Luna program achieved several historic firsts: Luna 2 (1959) was the first spacecraft to reach the Moon, Luna 3 photographed the far side, Luna 9 (1966) made the first soft landing, and Lunokhod 1 (1970) was the first robotic rover on another world.'
  },
  {
    keywords: ['tide', 'ocean', 'gravity', 'drift', 'away', 'recede', 'barycenter', 'orbit'],
    answer:
      'The Moon\'s gravity pulls on Earth\'s oceans to create tides, and both worlds actually orbit a shared center of mass (the barycenter) located inside Earth. Because of tidal friction, the Moon is slowly drifting away at about 3.8 centimeters per year. Check out the Orbit Lab section to see this in motion!'
  },
  {
    keywords: ['structure', 'core', 'mantle', 'crust', 'inside', 'quake', 'moonquake'],
    answer:
      'The Moon has a rocky crust (34 to 43 km thick on average), a thick silicate mantle, and a small iron-rich metallic core. Apollo seismometers proved the Moon has a liquid outer core and experiences moonquakes; geophysical modeling also strongly supports a solid inner core about 258 km in radius.'
  },
  {
    keywords: ['surface', 'maria', 'crater', 'regolith', 'dust', 'temperature', 'hot', 'cold', 'footprint'],
    answer:
      'The lunar surface features dark basaltic lava plains (maria), bright ancient highlands, and fine, sharp dust called regolith. With no atmosphere, temperatures swing from +120°C in sunlight to -130°C at night—and Apollo footprints can last millions of years.'
  },
  {
    keywords: ['website', 'site', 'section', 'help', 'what can i do', 'navigate', 'features'],
    answer:
      'Welcome to SELENE! You can explore 7 sections: Moon Overview (with an interactive internal structure diagram and phase explorer), the Earth–Moon Orbit Lab animation, a filterable Global Lunar Missions gallery, an Interactive Timeline, Surprising Moon Facts, an 8-question Lunar Expert Quiz, and this Voice Expert.'
  }
];
