// src/data/storyData.js

export const HERO_TAGLINE_LINES = [
  "In a land once guarded by moonlight,",
  "jealousy shattered the last barrier of peace.",
  "Now, a shadow must rise against the Ash God."
];

// export const HERO_BOTTOM_TEXT_1 = [
//   "In a world consumed by ashes,",
//   "a single shadow still moves.",
//   "The legend of KAGE begins."
// ];

export const HERO_BOTTOM_TEXT_1 = [
  "Before the blade...",
  "there was silence.",
  "",
  "Then came the shadow.",
];

// export const HERO_BOTTOM_TEXT_2 = [
//    "Whispers carried by the moon. . .",
//    " fragments of a dying world."
// ];

export const HERO_BOTTOM_TEXT_2 = [
  "The world did not end.",
  "It was sealed.",
  "",
  "And it waits . . .",
];


export const WORLD = {
  name: "Yorukami Lands",
  summary:
    "Once a peaceful region blessed by moonlight, now scarred by the return of the Ash God, Jashin.",
  regions: [
    {
      id: "moonvale",
      name: "Moonvale Valley",
      description:
        "Birthplace of Kage and home of the Divine Priestess. The last barrier of moonlight… shattered by betrayal.",
      image: "/images/moonvale.png",
      video: "/videos/moonvalley.mp4"
    },
    {
      id: "frozen-basin",
      name: "Frozen Basin",
      description:
        "Where the blood-stained katana sleeps beneath the ice. A silent trial for the worthy.",
      image: "/images/frozenBasin.png",
      video: "/videos/media (28).mp4"
    },
    {
      id: "ashen-lands",
      name: "Ashen Lands",
      description:
        "What remains of Yorukami after Jashin’s return—fields of ash, walking corpses, and burning skies.",
      image: "/images/ashen.png",
      video: "/videos/media (27).mp4"
    },
    {
      id: "blackpeak",
      name: "Blackpeak Mountains",
      description:
        "Where corrupted monsters awaken and Kage sharpens his resolve alone.",
      image: "/images/blackpeak.png",
      video: "/videos/media (26).mp4"
    },
    {
      id: "thunderfall",
      name: "Thunderfall Crater",
      description:
        "Lightning fractures the earth endlessly. Jashin’s resurrection chamber. The final stand.",
      image: "/images/crater.png",
      video: "/videos/media (25).mp4"
    }
  ]
};

export const CHARACTERS = [
  {
    id: "kage",
    name: "KAGE -> The Moon’s Shadow",
    role: "Protagonist",
    line: "Born with nothing. Chosen by pain.",
    description:
      "A quiet prodigy whose world collapses when the priestess is taken. He carries her final wish and the blood-katana into a land drowned in ash.",
    image: "/images/kage.png",
    video: "/videos/media (24).mp4"
  },
  {
    id: "priestess",
    name: "The Divine Priestess",
    role: "Keeper of the Barrier",
    line: "Her light held the world together.",
    description:
      "Daughter of the head priest and source of the Moon Barrier. Her capture and corruption by Jashin start the fall of Yorukami.",
    image: "/images/priestess.png",
    video: "/videos/media (23).mp4"
  },
  {
    id: "jealous",
    name: "The Broken Blade",
    role: "Rival / Betrayer",
    line: "Overshadowed by Kage. Consumed by envy.",
    description:
      "A skilled swordsman who breaks into the forbidden chamber, reads the scroll, and unknowingly delivers the world to Jashin.",
    image: "/images/jealous.png",
    video: "/videos/media (22).mp4"
  },
  {
    id: "jashin",
    name: "JASHIN — The Ash God",
    role: "Main Antagonist",
    line: "All things end in ashes.",
    description:
      "A shaman who devoured dying souls to ascend toward godhood. Resurrected by betrayal, he uses the priestess as his vessel.",
    image: "/images/jashin.png",
    video: "/videos/media (21).mp4"
  },
  {
    id: "phoenix",
    name: "The Phoenix",
    role: "Guardian",
    line: "Hope burns last.",
    description:
      "Spirit guardian of the priestess bloodline. It appears when Kage takes the blood-katana and walks the path of shadow.",
    image: "/images/phoenix.png",
    video: "/videos/media (20).mp4"
  }
];

export const CHARACTER_RELATIONSHIPS = [
  {
    from: "kage",
    to: "priestess",
    type: "love",
    strength: 5,
    description: "Deep romantic love and protective bond",
    color: "#ff6b6b"
  },
  {
    from: "kage",
    to: "jealous",
    type: "rivalry",
    strength: 4,
    description: "Intense rivalry turning to confrontation",
    color: "#ffa500"
  },
  {
    from: "kage",
    to: "jashin",
    type: "enemies",
    strength: 5,
    description: "Mortal enemies in epic final battle",
    color: "#dc143c"
  },
  {
    from: "kage",
    to: "phoenix",
    type: "alliance",
    strength: 4,
    description: "Spiritual alliance and guardianship",
    color: "#ffd700"
  },
  {
    from: "priestess",
    to: "jashin",
    type: "victim",
    strength: 5,
    description: "Corrupted and possessed by the Ash God",
    color: "#8b0000"
  },
  {
    from: "jealous",
    to: "priestess",
    type: "obsession",
    strength: 3,
    description: "Unrequited obsession leading to betrayal",
    color: "#daa520"
  },
  {
    from: "jealous",
    to: "jashin",
    type: "betrayal",
    strength: 2,
    description: "Unwitting ally through forbidden knowledge",
    color: "#696969"
  },
  {
    from: "phoenix",
    to: "priestess",
    type: "guardianship",
    strength: 4,
    description: "Ancient protector of the bloodline",
    color: "#ff6347"
  }
];

export const STORY_TIMELINE = [
  {
    id: 1,
    title: "A World of Peace",
    text:
      "Yorukami lives under the illusion of safety, protected by ancient shrines and the Moon Barrier.",
    image: "/images/intro.png",
    video: "/videos/media (19).mp4"
  },
  {
    id: 2,
    title: "Two Swordsmen",
    text:
      "Kage, the shadow prodigy, and another swordsman train side by side. One loved. One forgotten.",
    image: "/images/kageholdingkatana.png",
    video: "/videos/media (18).mp4"
  },
  {
    id: 3,
    title: "The Forbidden Scroll",
    text:
      "The jealous swordsman breaks into a sealed chamber and reads the Moon Scroll, learning how to break the barrier.",
    image: "/images/timeline-3.png",
    video: "/videos/media (17).mp4"
  },
  {
    id: 4,
    title: "The Betrayal",
    text:
      "He helps Jashin’s influence seep into Moonvale, shattering shrines and weakening the priestess.",
    image: "/images/timeline-4.png",
    video: "/videos/media (16).mp4"
  },
  {
    id: 5,
    title: "Fall of the Shrines",
    text:
      "Priests are slain. The Moon Barrier collapses. Ash creatures return to Yorukami.",
    image: "/images/timeline-5.png",
    video: "/videos/media (15).mp4"
  },
  {
    id: 6,
    title: "The Priestess Taken",
    text:
      "Kage fails to save her. Jashin corrupts her body and turns her into the White Ash General.",
    image: "/images/timeline-6.png",
    video: "/videos/media (14).mp4"
  },
  {
    id: 7,
    title: "Kage Awakens",
    text:
      "With the blood-katana and her final words, Kage chooses to walk the path of shadow.",
    image: "/images/timeline-7.png",
    video: "/videos/media (13).mp4"
  },
  {
    id: 8,
    title: "The Ash God Rises",
    text:
      "In Thunderfall Crater, Jashin prepares the final ritual. Kage steps into the storm.",
    image: "/images/timeline-8.png",
    video: "/videos/media (12).mp4"
  }
];

export const ENDINGS = [
  {
    id: "ending-a",
    title: "Ending A — The Ascending Shadow",
    description:
      "Kage destroys Jashin’s physical form and breaks the ritual, but cannot save the priestess. She dies peacefully in his arms. The phoenix crowns Kage as the new guardian of Yorukami."
  },
  {
    id: "ending-b1",
    title: "Ending B1 — The Reborn Priestess",
    description:
      "Kage uses the katana’s memory to free her soul. Jashin is banished, the priestess awakens, and the valley begins to heal, scarred but alive."
  },
  {
    id: "ending-b2",
    title: "Ending B2 — The Tragic Cycle",
    description:
      "To break the curse cycle, Kage sacrifices himself with the blood-katana. He dies in her lap as Jashin turns to ash. The katana vanishes, waiting for the next life."
  }
];



//extra ----------
export const STORY_CHAPTERS = [
  {
    id: "chapter-1",
    label: "Chapter 1",
    title: "The Land of Yorukami",
    text: `The Yorukami Lands were a peaceful region blessed by moonlight. Villages thrived, shrines glowed softly, and the Moonvale Valley was known as the spiritual heart of the land.

But few knew the truth:

Centuries ago, an ancient evil shaman called JASHIN tried to become a god by stealing the souls of dead warriors. The priests of Moonvale sealed him away using a divine Moon Barrier, powered by the head priest’s bloodline.

And now—only one person maintained that barrier: the Divine Priestess, daughter of the head priest.`,
    video: "/videos/media (19).mp4",
    hasVideoTrigger: true
  },
  {
    id: "chapter-2",
    label: "Chapter 2",
    title: "The Two Swordsmen",
    text: `In Moonvale lived two talented swordsmen:

KAGE — a quiet prodigy. Fast as a shadow. Loved by the valley. Loved by the priestess.

And another swordsman — also trained hard, but always overshadowed by Kage. He loved the priestess, but she never looked at him. He lived in resentment.

The priestess and Kage shared moments of soft love—walking under moonlight, exchanging smiles, sharing silence. Everyone knew they were meant to be.

Everyone except the jealous one.`,
    video: "/videos/media (18).mp4",
    hasVideoTrigger: true
  },
  {
    id: "chapter-3",
    label: "Chapter 3",
    title: "The Forbidden Scroll",
    text: `Buried beneath the Great Shrine was a sealed chamber. Inside lay the Forbidden Scroll, containing:

• The secrets of the Moon Barrier  
• The weakness of the priestess bloodline  
• The ritual to free JASHIN  
• Instructions to corrupt the shrines  

Only the head priest was allowed to guard it.

But jealousy is louder than duty.

One night, the jealous swordsman broke into the chamber. He read what no mortal should ever read.

The scroll whispered: “Break the shrines. Spill their blood. Free me, and all power will be yours.”

And so the betrayal began.`,
    video: "/videos/media (17).mp4",
    hasVideoTrigger: true
  },
  {
    id: "chapter-4",
    label: "Chapter 4",
    title: "The Shattering of Moonvale",
    text: `Using the scroll’s instructions, the jealous swordsman sabotaged the shrines.

Then the unthinkable happened—the Moon Barrier collapsed.

Jashin's ash creatures—dead warriors resurrected—poured into Moonvale.

Priests were slaughtered. Shrines burned. The priestess’s powers weakened.

Kage ran through fire and chaos, trying to reach her—but he was too late.`,
    video: "/videos/media (16).mp4",
    hasVideoTrigger: true
  },
  {
    id: "chapter-5",
    label: "Chapter 5",
    title: "The Priestess Falls",
    text: `At the sacred Moonwell, Kage found the priestess lying suspended in the air, pierced by a divine blade.

Her blood dripped along the katana and spread across the valley floor.

Kage caught her as she fell.

Her voice was faint:

“Kage… avenge them… Protect Moonvale… Return the Scroll… If darkness claims it… the Book of Fate will shatter.”

She pressed her bracelet into his hand. It held her last memory.

Then she closed her eyes.

Kage's scream shook the valley.`,
    video: "/videos/media (14).mp4",
    hasVideoTrigger: true
  },
  {
    id: "chapter-6",
    label: "Chapter 6",
    title: "The Corruption",
    text: `Jashin emerged from the ashes—half spirit, half god.

He took the priestess’s body, bound her soul, and turned her into the White Ash General—his most powerful commander.

The jealous swordsman watched, horrified, realizing he never gained power—he only delivered his love to her doom.

But it was too late to return.`,
    video: "/videos/media (23).mp4",
    hasVideoTrigger: true
  },
  {
    id: "chapter-7",
    label: "Chapter 7",
    title: "Kage’s Rise",
    text: `Kage buried her where they first met. Then he took the blood-soaked katana that had pierced her.

When he touched it—visions of the past Kage appeared.

Memories. Pain. Duty.

A phoenix rose from the flames behind him—a protector of the priestess bloodline.

This was his awakening.

He became the new KAGE, the successor to the legendary shadow warrior.`,
    video: "/videos/media (13).mp4",
    hasVideoTrigger: true
  },
  {
    id: "chapter-8",
    label: "Chapter 8",
    title: "The War of Ash and Shadow",
    text: `Kage traveled through the ruined regions of Yorukami—Moonvale in ruins, the Frozen Basin, the Ashen Lands, and the Blackpeak Mountains.

He fought everything Jashin resurrected.

He fought until his hands bled, until nothing remained of the peaceful boy he once was.

He became the shadow.`,
    video: "/videos/media (26).mp4",
    hasVideoTrigger: true
  },
  {
    id: "chapter-9",
    label: "Chapter 9",
    title: "The Betrayer Returns",
    text: `In the heart of the mountains, Kage faced the jealous swordsman.

The man confessed:

“She should have been mine.”  
“You took everything.”  
“I only wanted power…”

Corrupted by Jashin, his eyes burned red. His sword dripped black ash.

They fought a battle of hearts and pain.

Kage won—but spared him.

“Live with what you did.”

The man screamed as Kage walked away.`,
    video: "/videos/media (22).mp4",
    hasVideoTrigger: true
  },
  {
    id: "chapter-10",
    label: "Chapter 10",
    title: "The Final Ritual",
    text: `Jashin prepared a ritual in the Thunderfall Crater, using the priestess’s body as the anchor.

Lightning split the sky. Ash storms circled. The world shook.

Kage broke through the armies and reached her.

She lay on an altar, glowing with corrupted light.

He held her hand. Her soul flickered—still alive somewhere inside.

Then he felt a power inside her bracelet. A hidden memory:

“Jashin cannot die. He resurrects through the cursed cycle. Only sacrifice breaks it.”

He understood.`,
    video: "/videos/media (25).mp4",
    hasVideoTrigger: true
  },
  {
    id: "chapter-11",
    label: "Chapter 11",
    title: "Three Paths of Fate",
    text: `As Jashin descended, Kage raised the blood-katana… and the world held its breath.

ENDING A — The Ascending Shadow  
Kage destroys Jashin’s physical form and breaks the ritual, but cannot save the priestess. She dies peacefully in his arms. The phoenix crowns Kage as the new guardian of Yorukami.

ENDING B1 — The Reborn Priestess  
Kage uses the katana’s memory to free her soul. Jashin is banished, the priestess awakens, and the valley begins to heal, scarred but alive.

ENDING B2 — The Tragic Cycle  
To break the curse cycle, Kage sacrifices himself with the blood-katana. He dies in her lap as Jashin turns to ash. The katana vanishes, waiting for the next life.`,
    video: "/videos/media (12).mp4",
    hasVideoTrigger: true
  }
];
