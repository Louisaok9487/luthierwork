import { Difficulty, GuitarType, Scenario, Tool, Category } from './types';

export const TOOLS: Tool[] = [
  { id: 'allen_key', name: 'Allen Key', icon: 'Wrench', description: 'Truss rod adjustments' },
  { id: 'screwdriver', name: 'Screwdriver', icon: 'Screwdriver', description: 'Hardware adjustments' },
];

export const SCENARIOS: Scenario[] = [
  // --- EXISTING 1-20 (Updated with Categories) ---
  {
    id: 1,
    title: "High Action on Acoustic",
    description: "The strings are too high off the fretboard, making it hard to play. The neck relief (bow) is perfect.",
    guitarType: GuitarType.ACOUSTIC,
    difficulty: Difficulty.APPRENTICE,
    category: Category.SETUP,
    symptoms: ["Hard to press strings", "High bridge saddle"],
    imagePlaceholder: "https://picsum.photos/400/300?grayscale",
    hint: "If the neck is straight, the height must come down at the bridge.",
    techNote: "Action is a sum of nut height, neck relief, and saddle height. Since relief is correct, we must lower the saddle. Sanding the bottom of the saddle ensures a flat contact surface.",
    options: [
      { id: 'a', description: "Tighten the truss rod.", isCorrect: false, feedback: "This would cause back-bow and buzzing since relief is already correct." },
      { id: 'b', description: "Remove the saddle and sand the bottom down.", isCorrect: true, feedback: "Correct! Lowering the saddle is the standard way to reduce action on an acoustic with a straight neck." },
      { id: 'c', description: "Deepen the nut slots.", isCorrect: false, feedback: "Nut slots mainly affect open string action, not action up the neck." }
    ]
  },
  {
    id: 2,
    title: "Crackling Output Jack",
    description: "The electric guitar makes a loud popping sound when the cable moves.",
    guitarType: GuitarType.ELECTRIC,
    difficulty: Difficulty.APPRENTICE,
    category: Category.ELECTRONICS,
    symptoms: ["Signal dropouts", "Loose feeling jack"],
    imagePlaceholder: "https://picsum.photos/400/301?grayscale",
    hint: "If moving the cable causes noise, the physical connection inside is likely loose or broken.",
    techNote: "Output jacks endure constant physical stress. The nut often loosens, allowing the jack to spin, which twists and breaks the hot or ground wires.",
    options: [
      { id: 'a', description: "Spray contact cleaner into the jack.", isCorrect: false, feedback: "This cleans dirt but doesn't fix a loose mechanical connection." },
      { id: 'b', description: "Check solder joints, re-flow if broken, and tighten the nut.", isCorrect: true, feedback: "Excellent. Fixing the electrical connection and securing the mechanical nut solves the root cause." },
      { id: 'c', description: "Replace the pickups.", isCorrect: false, feedback: "The pickups are fine; the issue is at the output stage." }
    ]
  },
  {
    id: 3,
    title: "Fret Buzz on Open Strings",
    description: "The low E string buzzes when played open, but rings clear when fretted at the 1st fret.",
    guitarType: GuitarType.BASS,
    difficulty: Difficulty.JUNIOR,
    category: Category.SETUP,
    symptoms: ["Open string metallic buzz", "Low nut height"],
    imagePlaceholder: "https://picsum.photos/400/302?grayscale",
    hint: "The problem goes away as soon as you stop using the nut.",
    techNote: "If a string buzzes ONLY when open, the nut slot is too low (worn down) or too wide. The string vibrates against the first fret.",
    options: [
      { id: 'a', description: "Raise the bridge saddles.", isCorrect: false, feedback: "This raises action everywhere just to fix one open note." },
      { id: 'b', description: "Fill the nut slots with bone dust/glue and recut.", isCorrect: true, feedback: "Correct. Raising the takeoff point at the nut clears the first fret." },
      { id: 'c', description: "Loosen the truss rod.", isCorrect: false, feedback: "Truss rod adjusts the middle of the neck, not the nut height." }
    ]
  },
  {
    id: 4,
    title: "Sharp Fret Ends",
    description: "The neck feels like a saw blade. Metal fret ends protrude from the wood.",
    guitarType: GuitarType.ELECTRIC,
    difficulty: Difficulty.APPRENTICE,
    category: Category.HARDWARE, // Mapping to HARDWARE/MAINTENANCE in Enum
    symptoms: ["Scratching hand", "Dry wood"],
    imagePlaceholder: "https://picsum.photos/400/303?grayscale",
    hint: "Wood shrinks when it gets dry, but metal does not.",
    techNote: "In low humidity, fretboard wood shrinks, leaving the fixed-length metal frets sticking out. File them flush and hydrate the board.",
    options: [
      { id: 'a', description: "Hammer the frets down.", isCorrect: false, feedback: "The frets aren't high; the wood has shrunk inward." },
      { id: 'b', description: "File the ends flush and condition the board.", isCorrect: true, feedback: "Spot on. Smooth out the metal and treat the dry wood." },
      { id: 'c', description: "Replace the binding.", isCorrect: false, feedback: "Unnecessary structural work." }
    ]
  },
  // ... (Abbreviating 5-19 updates to include category, full content below)
  {
    id: 5,
    title: "Intonation Issues",
    description: "Chords above the 12th fret sound sharp.",
    guitarType: GuitarType.ELECTRIC,
    difficulty: Difficulty.JUNIOR,
    category: Category.SETUP,
    symptoms: ["Sharp at 12th fret"],
    imagePlaceholder: "https://picsum.photos/400/304?grayscale",
    hint: "If a note is Sharp, the string is Short.",
    techNote: "If the fretted 12th note is sharper than the open note, the vibrating length is too short. Move the saddle BACK.",
    options: [
      { id: 'a', description: "Move the saddle closer to the neck.", isCorrect: false, feedback: "Shortening the string makes it sharper." },
      { id: 'b', description: "Move the saddle back (away from neck).", isCorrect: true, feedback: "Correct! Lengthening the string lowers the pitch at the 12th fret." },
      { id: 'c', description: "Tune open strings flat.", isCorrect: false, feedback: "Not a repair." }
    ]
  },
  { id: 6, title: "Dry Fretboard", description: "Rosewood looks grey and chalky.", guitarType: GuitarType.ACOUSTIC, difficulty: Difficulty.APPRENTICE, category: Category.FINISH, symptoms: ["Dry wood"], imagePlaceholder: "https://picsum.photos/400/305?grayscale", hint: "Unfinished wood needs oil.", techNote: "Lemon oil cleans and hydrates unfinished woods like Rosewood.", options: [{id:'a', description:'Water', isCorrect:false, feedback:'No water!'}, {id:'b', description:'Clean with steel wool and lemon oil.', isCorrect:true, feedback:'Correct.'}, {id:'c', description:'Lacquer', isCorrect:false, feedback:'No.'}]},
  { id: 7, title: "Scratchy Volume Pot", description: "Static when turning knob.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.APPRENTICE, category: Category.ELECTRONICS, symptoms: ["Static"], imagePlaceholder: "https://picsum.photos/400/306?grayscale", hint: "Dust on the internal track.", techNote: "Contact cleaner removes oxidation from the carbon track.", options: [{id:'a', description:'Replace knob', isCorrect:false, feedback:'Plastic is fine.'}, {id:'b', description:'Spray contact cleaner.', isCorrect:true, feedback:'Correct.'}, {id:'c', description:'Resolder ground', isCorrect:false, feedback:'Not a ground issue.'}]},
  { id: 8, title: "Excessive Relief (Forward Bow)", description: "High action in middle of neck.", guitarType: GuitarType.BASS, difficulty: Difficulty.JUNIOR, category: Category.SETUP, symptoms: ["Forward bow"], imagePlaceholder: "https://picsum.photos/400/307?grayscale", hint: "Tighten to Straighten.", techNote: "Tightening the truss rod counteracts string tension.", options: [{id:'a', description:'Loosen rod', isCorrect:false, feedback:'Adds more bow.'}, {id:'b', description:'Tighten truss rod.', isCorrect:true, feedback:'Correct.'}, {id:'c', description:'Lower bridge', isCorrect:false, feedback:'Fix neck first.'}]},
  { id: 9, title: "High Fret Buzz", description: "Buzz only at 14th fret.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.SENIOR, category: Category.SETUP, symptoms: ["Localized buzz"], imagePlaceholder: "https://picsum.photos/400/308?grayscale", hint: "The string is hitting the neighbor.", techNote: "If 14 buzzes, 15 is likely too high. Spot level it.", options: [{id:'a', description:'Raise bridge', isCorrect:false, feedback:'Compromises whole setup.'}, {id:'b', description:'Spot level the high fret.', isCorrect:true, feedback:'Correct.'}, {id:'c', description:'Truss rod', isCorrect:false, feedback:'Irrelevant at 14th fret.'}]},
  { id: 10, title: "Acoustic Bridge Lifting", description: "Paper slides under bridge.", guitarType: GuitarType.ACOUSTIC, difficulty: Difficulty.SENIOR, category: Category.STRUCTURAL, symptoms: ["Gap under bridge"], imagePlaceholder: "https://picsum.photos/400/309?grayscale", hint: "Old glue blocks new glue.", techNote: "Remove, scrape to bare wood, re-glue.", options: [{id:'a', description:'Inject super glue', isCorrect:false, feedback:'Brittle, bad fix.'}, {id:'b', description:'Remove, clean, re-glue.', isCorrect:true, feedback:'Correct.'}, {id:'c', description:'Screws', isCorrect:false, feedback:'Destructive.'}]},
  { id: 11, title: "Stripped Strap Button", description: "Screw keeps spinning.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.APPRENTICE, category: Category.STRUCTURAL, symptoms: ["Loose screw"], imagePlaceholder: "https://picsum.photos/400/310?grayscale", hint: "Add wood back to the hole.", techNote: "Plug with dowel/toothpicks and glue, then redrill.", options: [{id:'a', description:'Bigger screw', isCorrect:false, feedback:'Risky.'}, {id:'b', description:'Glue dowel and redrill.', isCorrect:true, feedback:'Correct.'}, {id:'c', description:'Tape', isCorrect:false, feedback:'No.'}]},
  { id: 12, title: "Tuning Ping", description: "Ping sound when tuning.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.JUNIOR, category: Category.SETUP, symptoms: ["Ping noise"], imagePlaceholder: "https://picsum.photos/400/311?grayscale", hint: "Friction in the nut.", techNote: "Widen slot and lubricate with graphite.", options: [{id:'a', description:'Replace tuners', isCorrect:false, feedback:'Rarely the issue.'}, {id:'b', description:'Lubricate nut slots.', isCorrect:true, feedback:'Correct.'}, {id:'c', description:'Boil strings', isCorrect:false, feedback:'Myth.'}]},
  { id: 13, title: "Top Crack", description: "Crack in spruce top.", guitarType: GuitarType.ACOUSTIC, difficulty: Difficulty.SENIOR, category: Category.STRUCTURAL, symptoms: ["Crack"], imagePlaceholder: "https://picsum.photos/400/312?grayscale", hint: "Rehydrate first.", techNote: "Humidify to swell wood, then glue and cleat.", options: [{id:'a', description:'Wood putty', isCorrect:false, feedback:'Ugly.'}, {id:'b', description:'Humidify, glue, cleat.', isCorrect:true, feedback:'Correct.'}, {id:'c', description:'Sand it', isCorrect:false, feedback:'Impossible.'}]},
  { id: 14, title: "Grounding Hum", description: "Buzz stops when touching strings.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.JUNIOR, category: Category.ELECTRONICS, symptoms: ["Hum stops on touch"], imagePlaceholder: "https://picsum.photos/400/313?grayscale", hint: "This behavior is normal!", techNote: "If it stops on touch, ground is working. Shielding helps.", options: [{id:'a', description:'Cut ground wire', isCorrect:false, feedback:'Dangerous.'}, {id:'b', description:'Shield the cavity.', isCorrect:true, feedback:'Correct.'}, {id:'c', description:'Broken ground', isCorrect:false, feedback:'False.'}]},
  { id: 15, title: "Dead Note on Bend", description: "Note chokes when bending high E.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.JUNIOR, category: Category.SETUP, symptoms: ["Choking"], imagePlaceholder: "https://picsum.photos/400/314?grayscale", hint: "Hitting the curve of the fretboard.", techNote: "Round radius necks need higher action for bends.", options: [{id:'a', description:'Lower action', isCorrect:false, feedback:'Worse.'}, {id:'b', description:'Raise saddle slightly.', isCorrect:true, feedback:'Correct.'}, {id:'c', description:'Truss rod', isCorrect:false, feedback:'Irrelevant.'}]},
  { id: 16, title: "Stratitis (Warble)", description: "Muddy sound, oscillating notes.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.APPRENTICE, category: Category.SETUP, symptoms: ["Warble"], imagePlaceholder: "https://picsum.photos/400/315?grayscale", hint: "Magnets are too close.", techNote: "Lower pickup to reduce magnetic pull.", options: [{id:'a', description:'Lower pickup.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Raise pickup', isCorrect:false, feedback:'Worse.'}, {id:'c', description:'New pots', isCorrect:false, feedback:'No.'}]},
  { id: 17, title: "Floyd Rose Tilt", description: "Bridge pulled way up.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.JUNIOR, category: Category.SETUP, symptoms: ["High bridge"], imagePlaceholder: "https://picsum.photos/400/316?grayscale", hint: "Increase spring tension.", techNote: "Tighten claw screws to balance string pull.", options: [{id:'a', description:'Loosen claw', isCorrect:false, feedback:'Worse.'}, {id:'b', description:'Tighten claw screws.', isCorrect:true, feedback:'Correct.'}, {id:'c', description:'Remove spring', isCorrect:false, feedback:'Disaster.'}]},
  { id: 18, title: "Sticky Neck", description: "Thumb sticks to gloss.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.APPRENTICE, category: Category.FINISH, symptoms: ["Friction"], imagePlaceholder: "https://picsum.photos/400/317?grayscale", hint: "Make it satin.", techNote: "Scuff with 0000 steel wool to remove friction.", options: [{id:'a', description:'Sand to bare wood', isCorrect:false, feedback:'Too much.'}, {id:'b', description:'Scuff with Steel Wool.', isCorrect:true, feedback:'Correct.'}, {id:'c', description:'Wax', isCorrect:false, feedback:'Temporary.'}]},
  { id: 19, title: "Uneven Output", description: "High E is quiet.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.JUNIOR, category: Category.ELECTRONICS, symptoms: ["Imbalance"], imagePlaceholder: "https://picsum.photos/400/318?grayscale", hint: "Adjust pole piece.", techNote: "Raise the specific pole piece screw.", options: [{id:'a', description:'Adjust pole piece.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Tilt pickup', isCorrect:false, feedback:'Less precise.'}, {id:'c', description:'Strings', isCorrect:false, feedback:'No.'}]},
  { id: 20, title: "Loose Bushing", description: "Tuner rattle.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.APPRENTICE, category: Category.HARDWARE, symptoms: ["Rattle"], imagePlaceholder: "https://picsum.photos/400/319?grayscale", hint: "Increase diameter.", techNote: "Use wood glue or tape to snug the fit.", options: [{id:'a', description:'Hammer', isCorrect:false, feedback:'Crack risk.'}, {id:'b', description:'Glue/Tape on bushing.', isCorrect:true, feedback:'Correct.'}, {id:'c', description:'Screw it', isCorrect:false, feedback:'No threads.'}]},

  // --- NEW 21-50 ---
  {
    id: 21,
    title: "Sitar Sound on Open String",
    description: "Open B string buzzes and sounds like a sitar. Fretted notes are fine.",
    guitarType: GuitarType.ELECTRIC,
    difficulty: Difficulty.JUNIOR,
    category: Category.SETUP,
    symptoms: ["Sitar buzz", "Open string only"],
    imagePlaceholder: "https://picsum.photos/400/320?grayscale",
    hint: "The string is vibrating inside the nut slot.",
    techNote: "The nut slot is likely flat or back-angled. The string must break cleanly off the front edge of the nut. Angle the file down towards the headstock to create a clear takeoff point.",
    options: [
      { id: 'a', description: "Raise the bridge.", isCorrect: false, feedback: "Won't fix a nut issue." },
      { id: 'b', description: "File the nut slot at a back angle.", isCorrect: true, feedback: "Correct. This ensures the string vibrates from the very front of the nut." },
      { id: 'c', description: "Tighten truss rod.", isCorrect: false, feedback: "Irrelevant." }
    ]
  },
  {
    id: 22,
    title: "Cracked Humbucker Ring",
    description: "The plastic mounting ring around the pickup has snapped in corners.",
    guitarType: GuitarType.ELECTRIC,
    difficulty: Difficulty.APPRENTICE,
    category: Category.HARDWARE,
    symptoms: ["Broken plastic"],
    imagePlaceholder: "https://picsum.photos/400/321?grayscale",
    hint: "Usually caused by overtightening.",
    techNote: "Curved tops (Les Pauls) stress flat rings. If you screw them down too hard, they snap. Replace the ring and tighten gently.",
    options: [
      { id: 'a', description: "Super glue it in place.", isCorrect: false, feedback: "Messy and temporary." },
      { id: 'b', description: "Replace ring, don't overtighten.", isCorrect: true, feedback: "Correct." },
      { id: 'c', description: "Sand the guitar top flat.", isCorrect: false, feedback: "Absolutely not!" }
    ]
  },
  {
    id: 23,
    title: "Acoustic Internal Rattle",
    description: "A buzzing sound comes from inside the body when playing specific notes.",
    guitarType: GuitarType.ACOUSTIC,
    difficulty: Difficulty.SENIOR,
    category: Category.STRUCTURAL,
    symptoms: ["Internal buzz"],
    imagePlaceholder: "https://picsum.photos/400/322?grayscale",
    hint: "Something is loose in the bracing.",
    techNote: "Loose braces are common. Tap the top to find the rattle. Glue must be injected under the loose brace and jacked/clamped into place.",
    options: [
      { id: 'a', description: "Pour glue inside and shake.", isCorrect: false, feedback: "Unprofessional and messy." },
      { id: 'b', description: "Locate loose brace, glue and clamp.", isCorrect: true, feedback: "Correct." },
      { id: 'c', description: "Stuff body with socks.", isCorrect: false, feedback: "Kills the tone." }
    ]
  },
  {
    id: 24,
    title: "Telecaster Jack Cup Loose",
    description: "The output jack cup is wobbly and falling out.",
    guitarType: GuitarType.ELECTRIC,
    difficulty: Difficulty.JUNIOR,
    category: Category.HARDWARE,
    symptoms: ["Loose jack cup"],
    imagePlaceholder: "https://picsum.photos/400/323?grayscale",
    hint: "The internal clip is failing.",
    techNote: "Vintage Tele jacks use a bent clip. A specialized tool (Jack The Gripper) spreads the clip, or you can replace it with an 'Electrosocket' which screws in for reliability.",
    options: [
      { id: 'a', description: "Glue it in.", isCorrect: false, feedback: "Will fail when cable is pulled." },
      { id: 'b', description: "Re-bend clip or install Electrosocket.", isCorrect: true, feedback: "Correct." },
      { id: 'c', description: "Wrap in tape.", isCorrect: false, feedback: "No." }
    ]
  },
  {
    id: 25,
    title: "Strat Bridge Floating Too High",
    description: "The tremolo bridge is angled way up, action is terrible.",
    guitarType: GuitarType.ELECTRIC,
    difficulty: Difficulty.JUNIOR,
    category: Category.SETUP,
    symptoms: ["High action"],
    imagePlaceholder: "https://picsum.photos/400/324?grayscale",
    hint: "Springs need to work harder.",
    techNote: "Just like a Floyd Rose, tighten the claw screws in the back cavity to pull the bridge down flush (or to spec).",
    options: [
      { id: 'a', description: "Tighten claw screws.", isCorrect: true, feedback: "Correct." },
      { id: 'b', description: "Loosen claw screws.", isCorrect: false, feedback: "Raises bridge further." },
      { id: 'c', description: "Lower saddles.", isCorrect: false, feedback: "Bridge angle must be fixed first." }
    ]
  },
  { id: 26, title: "Intermittent Toggle Switch", description: "Pickup selector cuts out.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.APPRENTICE, category: Category.ELECTRONICS, symptoms: ["Signal cut"], imagePlaceholder: "https://picsum.photos/400/325?grayscale", hint: "Corrosion.", techNote: "Spray contact cleaner into switch mechanism and toggle vigorously.", options: [{id:'a', description:'Contact cleaner.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'New pickups', isCorrect:false, feedback:'Overkill.'}, {id:'c', description:'Check truss rod', isCorrect:false, feedback:'Irrelevant.'}]},
  { id: 27, title: "Potentiometer Spinning", description: "The volume knob spins the whole pot.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.APPRENTICE, category: Category.HARDWARE, symptoms: ["Spinning"], imagePlaceholder: "https://picsum.photos/400/326?grayscale", hint: "The nut is loose.", techNote: "Hold the pot from the back (or with a gripper) and tighten the nut. Don't let it spin or wires will snap.", options: [{id:'a', description:'Tighten nut carefully.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Glue it.', isCorrect:false, feedback:'Bad.'}, {id:'c', description:'Ignore it.', isCorrect:false, feedback:'Wires will break.'}]},
  { id: 28, title: "String Tree Friction", description: "Ping sound from headstock on Strat.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.APPRENTICE, category: Category.SETUP, symptoms: ["Tuning issues"], imagePlaceholder: "https://picsum.photos/400/327?grayscale", hint: "Metal on metal friction.", techNote: "Lubricate the underside of the string tree with graphite or Chapstick.", options: [{id:'a', description:'Remove tree.', isCorrect:false, feedback:'String will pop out of nut.'}, {id:'b', description:'Lubricate tree.', isCorrect:true, feedback:'Correct.'}, {id:'c', description:'Tighten screw', isCorrect:false, feedback:'Does not fix friction.'}]},
  { id: 29, title: "Acoustic Saddle Leaning", description: "Saddle leans forward toward neck.", guitarType: GuitarType.ACOUSTIC, difficulty: Difficulty.JUNIOR, category: Category.SETUP, symptoms: ["Intonation off", "Broken bridge risk"], imagePlaceholder: "https://picsum.photos/400/328?grayscale", hint: "Slot is too loose.", techNote: "The saddle is too thin for the slot. It will eventually crack the bridge. Replace with a thicker, properly fitted saddle.", options: [{id:'a', description:'Glue it upright.', isCorrect:false, feedback:'Saddles must be removable.'}, {id:'b', description:'Fit a new, thicker saddle.', isCorrect:true, feedback:'Correct.'}, {id:'c', description:'Bend it back.', isCorrect:false, feedback:'Bone breaks.'}]},
  { id: 30, title: "Phase Issue (Thin Sound)", description: "Middle position sounds thin and nasally.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.SENIOR, category: Category.ELECTRONICS, symptoms: ["Thin sound"], imagePlaceholder: "https://picsum.photos/400/329?grayscale", hint: "Pickups are fighting each other.", techNote: "One pickup is wired backwards (out of phase). Swap the Hot and Ground wires on ONE pickup to fix.", options: [{id:'a', description:'Swap hot/ground on one pickup.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Raise pickups.', isCorrect:false, feedback:'No.'}, {id:'c', description:'Replace switch.', isCorrect:false, feedback:'Switch is fine.'}]},
  { id: 31, title: "Ground Loop Hum", description: "Loud hum in a complex pedalboard/amp setup.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.SENIOR, category: Category.ELECTRONICS, symptoms: ["Hum"], imagePlaceholder: "https://picsum.photos/400/330?grayscale", hint: "Multiple paths to ground.", techNote: "Ensure all grounds meet at one point (Star Grounding) to avoid loops acting as antennas.", options: [{id:'a', description:'Star grounding.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Remove all grounds.', isCorrect:false, feedback:'Dangerous.'}, {id:'c', description:'Wrap in foil.', isCorrect:false, feedback:'Shielding is different.'}]},
  { id: 32, title: "RF Interference", description: "Guitar picks up radio stations.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.JUNIOR, category: Category.ELECTRONICS, symptoms: ["Radio noise"], imagePlaceholder: "https://picsum.photos/400/331?grayscale", hint: "Faraday cage.", techNote: "Line the control cavity with conductive copper tape and ground it to create a shield.", options: [{id:'a', description:'Shield cavity with copper tape.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Longer cable.', isCorrect:false, feedback:'Antenna effect.'}, {id:'c', description:'New pots.', isCorrect:false, feedback:'No.'}]},
  { id: 33, title: "Bolt-On Neck Angle", description: "Action is high, but saddle is bottomed out.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.SENIOR, category: Category.SETUP, symptoms: ["Cannot lower action"], imagePlaceholder: "https://picsum.photos/400/332?grayscale", hint: "Change the neck angle.", techNote: "Place a shim (thin strip) in the neck pocket closest to the body. This tilts the neck back, allowing the saddle to work again.", options: [{id:'a', description:'Shim the neck.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Grind bridge down.', isCorrect:false, feedback:'Destructive.'}, {id:'c', description:'Truss rod.', isCorrect:false, feedback:'Relief is not the issue.'}]},
  { id: 34, title: "Finish Cracks at Neck Pocket", description: "Hairline cracks in finish near neck joint.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.APPRENTICE, category: Category.FINISH, symptoms: ["Cracks"], imagePlaceholder: "https://picsum.photos/400/333?grayscale", hint: "Usually just cosmetic.", techNote: "Stress cracks in the thick poly finish are common on bolt-ons. Check the wood is solid; usually no repair is needed unless aesthetic.", options: [{id:'a', description:'Inspect wood, likely ignore.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Strip finish.', isCorrect:false, feedback:'Overkill.'}, {id:'c', description:'Tighten bolts massively.', isCorrect:false, feedback:'Can crack wood.'}]},
  { id: 35, title: "Tuner Gear Slip", description: "Tuner turns but post doesn't move.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.APPRENTICE, category: Category.HARDWARE, symptoms: ["Cannot tune"], imagePlaceholder: "https://picsum.photos/400/334?grayscale", hint: "Stripped gears.", techNote: "Internal gears are stripped. The tuner must be replaced.", options: [{id:'a', description:'Replace tuner.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Oil it.', isCorrect:false, feedback:'Gears are broken.'}, {id:'c', description:'Tighten screw.', isCorrect:false, feedback:'Won\'t fix stripped teeth.'}]},
  { id: 36, title: "GraphTech vs Bone", description: "Customer breaks strings at nut often.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.JUNIOR, category: Category.SETUP, symptoms: ["String break"], imagePlaceholder: "https://picsum.photos/400/335?grayscale", hint: "Reduce friction.", techNote: "A self-lubricating nut (GraphTech/Tusq) prevents string binding and breakage better than generic plastic.", options: [{id:'a', description:'Install GraphTech nut.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Brass nut.', isCorrect:false, feedback:'Harder material.'}, {id:'c', description:'Lower action.', isCorrect:false, feedback:'Irrelevant.'}]},
  { id: 37, title: "Archtop Bridge Intonation", description: "Floating bridge intonation is off.", guitarType: GuitarType.ACOUSTIC, difficulty: Difficulty.JUNIOR, category: Category.SETUP, symptoms: ["Intonation"], imagePlaceholder: "https://picsum.photos/400/336?grayscale", hint: "The bridge moves.", techNote: "On archtops, the bridge is held by tension. You physically slide the wooden base to set intonation.", options: [{id:'a', description:'Slide bridge base.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Glue it down.', isCorrect:false, feedback:'Never.'}, {id:'c', description:'Truss rod.', isCorrect:false, feedback:'No.'}]},
  { id: 38, title: "Pickguard Static", description: "Popping sound when fingers touch pickguard.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.APPRENTICE, category: Category.ELECTRONICS, symptoms: ["Static on touch"], imagePlaceholder: "https://picsum.photos/400/337?grayscale", hint: "Static electricity buildup.", techNote: "Rub the back of the pickguard with a dryer sheet or apply foil tape grounded to the pot.", options: [{id:'a', description:'Dryer sheet / Shielding.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Replace pickguard.', isCorrect:false, feedback:'New one will do same.'}, {id:'c', description:'Check jack.', isCorrect:false, feedback:'Not jack issue.'}]},
  { id: 39, title: "Nitro Finish Checking", description: "Spiderweb cracks all over finish.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.APPRENTICE, category: Category.FINISH, symptoms: ["Checking"], imagePlaceholder: "https://picsum.photos/400/338?grayscale", hint: "Temperature shock.", techNote: "Sudden temp changes cause Nitro to crack (checking). It's often desired as 'relic', but prevent by acclimating guitar slowly.", options: [{id:'a', description:'Acclimate slowly.', isCorrect:true, feedback:'Correct (Prevention).'} , {id:'b', description:'Sand it off.', isCorrect:false, feedback:'Destroys value.'}, {id:'c', description:'Apply wax.', isCorrect:false, feedback:'Hides nothing.'}]},
  { id: 40, title: "Truss Rod Maxed Out", description: "Nut won't turn, neck still bowed.", guitarType: GuitarType.BASS, difficulty: Difficulty.MASTER, category: Category.STRUCTURAL, symptoms: ["Maxed rod"], imagePlaceholder: "https://picsum.photos/400/339?grayscale", hint: "Run out of threads.", techNote: "Remove the nut, add washers to act as spacers, and reinstall. This gives the nut new threads to bite onto.", options: [{id:'a', description:'Add washers as spacers.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Force it.', isCorrect:false, feedback:'Will snap rod.'}, {id:'c', description:'Heat neck.', isCorrect:false, feedback:'Try washers first.'}]},
  { id: 41, title: "Twisted Neck", description: "Bass side straight, treble side bowed.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.MASTER, category: Category.STRUCTURAL, symptoms: ["Twist"], imagePlaceholder: "https://picsum.photos/400/340?grayscale", hint: "Uneven surface.", techNote: "Truss rods can't fix twists. You must plane the fretboard flat and refret, or use heat clamping (unreliable).", options: [{id:'a', description:'Plane board and refret.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Truss rod.', isCorrect:false, feedback:'Cannot fix twist.'}, {id:'c', description:'High action.', isCorrect:false, feedback:'Band-aid.'}]},
  { id: 42, title: "Ski Jump at Heel", description: "Hump in fretboard where it joins body.", guitarType: GuitarType.ACOUSTIC, difficulty: Difficulty.SENIOR, category: Category.STRUCTURAL, symptoms: ["Buzz at 14+"], imagePlaceholder: "https://picsum.photos/400/341?grayscale", hint: "14th fret hump.", techNote: "Common on acoustics. 'Fall-away' fret leveling (filing upper frets lower) is the standard fix short of a neck reset.", options: [{id:'a', description:'File "fall-away" on upper frets.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Tighten truss rod.', isCorrect:false, feedback:'Affects middle only.'}, {id:'c', description:'Raise nut.', isCorrect:false, feedback:'No.'}]},
  { id: 43, title: "Active Pickup Dead", description: "Sound is distorted and weak.", guitarType: GuitarType.BASS, difficulty: Difficulty.APPRENTICE, category: Category.ELECTRONICS, symptoms: ["Distortion"], imagePlaceholder: "https://picsum.photos/400/342?grayscale", hint: "Power source.", techNote: "Active preamps need 9V power. When battery dies, sound distorts. Replace battery.", options: [{id:'a', description:'Replace 9V battery.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Check jack.', isCorrect:false, feedback:'Check power first.'}, {id:'c', description:'Replace amp.', isCorrect:false, feedback:'No.'}]},
  { id: 44, title: "Piezo Quack", description: "Acoustic plugged in sounds thin/plastic.", guitarType: GuitarType.ACOUSTIC, difficulty: Difficulty.JUNIOR, category: Category.ELECTRONICS, symptoms: ["Quack tone"], imagePlaceholder: "https://picsum.photos/400/343?grayscale", hint: "Impedance mismatch.", techNote: "Piezo pickups need very high impedance input (1M Ohm+). Use a dedicated acoustic preamp/buffer.", options: [{id:'a', description:'Use acoustic preamp.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Compressor.', isCorrect:false, feedback:'Helps but doesn\'t fix impedance.'}, {id:'c', description:'Lower saddle.', isCorrect:false, feedback:'No.'}]},
  { id: 45, title: "Tremolo Arm Loose", description: "Arm flops around, no tension.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.APPRENTICE, category: Category.HARDWARE, symptoms: ["Floppy arm"], imagePlaceholder: "https://picsum.photos/400/344?grayscale", hint: "Grub screw.", techNote: "Most bridges have a tiny grub screw accessing the arm socket. Tighten it.", options: [{id:'a', description:'Tighten grub screw.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Glue it.', isCorrect:false, feedback:'No.'}, {id:'c', description:'Bend the arm.', isCorrect:false, feedback:'No.'}]},
  { id: 46, title: "Saddle Burr", description: "String breaks at bridge constantly.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.APPRENTICE, category: Category.HARDWARE, symptoms: ["String break"], imagePlaceholder: "https://picsum.photos/400/345?grayscale", hint: "Sharp edge.", techNote: "A sharp metal burr on the saddle is cutting the string. Sand/polish the contact point smooth.", options: [{id:'a', description:'Sand/polish saddle.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Lower action.', isCorrect:false, feedback:'No.'}, {id:'c', description:'Thicker strings.', isCorrect:false, feedback:'Will still break.'}]},
  { id: 47, title: "Stiff Volume Pot", description: "Hard to turn knob.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.APPRENTICE, category: Category.HARDWARE, symptoms: ["Stiff"], imagePlaceholder: "https://picsum.photos/400/346?grayscale", hint: "Grease dried up.", techNote: "Contact cleaner can help, but sometimes the shaft is bent or grease hardened. Replacement is best.", options: [{id:'a', description:'Replace pot.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Loosen nut.', isCorrect:false, feedback:'Pot will spin.'}, {id:'c', description:'WD-40.', isCorrect:false, feedback:'Bad for electronics.'}]},
  { id: 48, title: "Telecaster Intonation", description: "3-saddle bridge can't intonate well.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.JUNIOR, category: Category.SETUP, symptoms: ["Intonation"], imagePlaceholder: "https://picsum.photos/400/347?grayscale", hint: "Compromise design.", techNote: "Vintage 3-saddle bridges share a saddle for 2 strings. Install 'Compensated Saddles' which are angled for better intonation.", options: [{id:'a', description:'Install compensated saddles.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Move bridge.', isCorrect:false, feedback:'Drastic.'}, {id:'c', description:'Bend screws.', isCorrect:false, feedback:'Hack.'}]},
  { id: 49, title: "Gold Hardware Wear", description: "Gold plating rubbing off.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.APPRENTICE, category: Category.FINISH, symptoms: ["Silver spots"], imagePlaceholder: "https://picsum.photos/400/348?grayscale", hint: "Gold is soft.", techNote: "Gold plating is incredibly thin. Polish removes it. Clean only with soft dry cloth, no chemicals.", options: [{id:'a', description:'Clean with soft cloth only.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Metal polish.', isCorrect:false, feedback:'Strips the gold.'}, {id:'c', description:'Re-plate.', isCorrect:false, feedback:'Expensive.'}]},
  { id: 50, title: "Back Bow", description: "Strings rattle on first few frets.", guitarType: GuitarType.ELECTRIC, difficulty: Difficulty.JUNIOR, category: Category.SETUP, symptoms: ["Back bow"], imagePlaceholder: "https://picsum.photos/400/349?grayscale", hint: "Truss rod too tight.", techNote: "The neck is bent backward. Loosen the truss rod (Lefty-Loosey) to allow string tension to pull it straight.", options: [{id:'a', description:'Loosen truss rod.', isCorrect:true, feedback:'Correct.'}, {id:'b', description:'Tighten truss rod.', isCorrect:false, feedback:'Worse.'}, {id:'c', description:'Raise nut.', isCorrect:false, feedback:'Band-aid.'}]}
];