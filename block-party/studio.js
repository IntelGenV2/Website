// Set up the shared project page before the site's page.js runs.
try {
 if (location.pathname.endsWith('/index.html')) {
  history.replaceState(null, '', location.pathname.slice(0, -10) + location.search + location.hash);
 }
 if (sessionStorage.getItem('intelgen-wipe-to') === location.pathname + location.search) {
  document.documentElement.classList.add('wipe-arrival');
  sessionStorage.removeItem('intelgen-wipe-to');
 }
} catch { /* Storage can be disabled. */ }

function showConnection(online) {
 const status = document.getElementById('sys-status');
 status.textContent = online ? 'ONLINE' : 'OFFLINE';
 status.classList.toggle('disconnected', !online);
}
showConnection(navigator.onLine);
window.addEventListener('online', () => showConnection(true));
window.addEventListener('offline', () => showConnection(false));
// A cached launch can report a local network even without an internet route.
// HEAD bypasses the offline GET cache and sends no player information.
if (navigator.onLine && navigator.serviceWorker?.controller && !document.documentElement.classList.contains('portable')) {
 fetch('manifest.json', {method:'HEAD', cache:'no-store', credentials:'omit'})
  .catch(() => showConnection(false));
}


const pack=[
 {
  "id": "arena",
  "name": "Knockback",
  "pvp": true,
  "gripIndex": 0,
  "capacity": 10,
  "items": [
   {
    "right": "diamond_sword"
   },
   {
    "right": "iron_sword"
   },
   {
    "right": "fishing_rod"
   },
   {
    "right": "diamond_sword"
   },
   {
    "right": "bow"
   },
   {
    "right": "iron_sword"
   },
   {
    "right": "iron_axe"
   },
   {
    "right": "diamond_sword"
   },
   {
    "right": "bow"
   },
   {
    "right": "stone_sword"
   }
  ],
  "loadouts": [
   [
    {
     "right": "diamond_sword"
    },
    {
     "right": "iron_sword"
    },
    {
     "right": "fishing_rod"
    },
    {
     "right": "diamond_sword"
    },
    {
     "right": "bow"
    },
    {
     "right": "iron_sword"
    },
    {
     "right": "iron_axe"
    },
    {
     "right": "diamond_sword"
    },
    {
     "right": "bow"
    },
    {
     "right": "stone_sword"
    }
   ],
   [
    {
     "right": "iron_sword"
    },
    {
     "right": "diamond_sword"
    },
    {
     "right": "bow"
    },
    {
     "right": "iron_axe"
    },
    {
     "right": "iron_sword"
    },
    {
     "right": "fishing_rod"
    },
    {
     "right": "diamond_sword"
    },
    {
     "right": "bow"
    },
    {
     "right": "iron_sword"
    },
    {
     "right": "diamond_sword"
    }
   ],
   [
    {
     "right": "bow"
    },
    {
     "right": "diamond_sword"
    },
    {
     "right": "golden_apple"
    },
    {
     "right": "iron_sword"
    },
    {
     "right": "diamond_sword"
    },
    {
     "right": "bow"
    },
    {
     "right": "iron_axe"
    },
    {
     "right": "fishing_rod"
    },
    {
     "right": "iron_sword"
    },
    {
     "right": "diamond_sword"
    }
   ]
  ],
  "titles": [
   "Red vs blue",
   "Parry the rush",
   "Last one standing"
  ],
  "file": "scenes/arena.bin",
  "cover": "scenes/arena.webp",
  "size": 4069449,
  "version": "001d253643d6"
 },
 {
  "id": "slumber",
  "name": "Pillow Fort",
  "extra": {
   "id": "slumber",
   "caption": "3 crawls across the rug for a midnight cookie.",
   "ref": "bed",
   "shot": "scenes/slumber-rest.webp?v=a03b29c31822"
  },
  "pvp": false,
  "gripIndex": 1,
  "capacity": 10,
  "items": [
   {
    "right": "cookie"
   },
   {
    "right": "milk_bucket"
   },
   {},
   {
    "right": "sweet_berries"
   },
   {},
   {
    "right": "book"
   },
   {},
   {
    "right": "cookie"
   },
   {},
   {
    "right": "apple"
   }
  ],
  "loadouts": [
   [
    {
     "right": "cookie"
    },
    {
     "right": "milk_bucket"
    },
    {},
    {
     "right": "sweet_berries"
    },
    {},
    {
     "right": "book"
    },
    {},
    {
     "right": "cookie"
    },
    {},
    {
     "right": "apple"
    }
   ],
   [
    {},
    {
     "right": "cookie"
    },
    {},
    {
     "right": "milk_bucket"
    },
    {},
    {
     "right": "apple"
    },
    {},
    {
     "right": "bread"
    },
    {},
    {
     "right": "cookie"
    }
   ],
   [
    {},
    {
     "right": "book"
    },
    {},
    {},
    {},
    {},
    {
     "right": "apple"
    },
    {},
    {},
    {}
   ],
   [
    {
     "right": "cookie"
    },
    {
     "right": "milk_bucket"
    },
    {},
    {
     "right": "sweet_berries"
    },
    {},
    {
     "right": "book"
    },
    {},
    {
     "right": "cookie"
    },
    {},
    {
     "right": "apple"
    }
   ]
  ],
  "titles": [
   "Pillow fort",
   "Midnight snack raid",
   "Lights out",
   "Snack sneak"
  ],
  "file": "scenes/slumber.bin",
  "cover": "scenes/slumber.webp",
  "size": 6225519,
  "version": "4d7369747780"
 },
 {
  "id": "drop",
  "name": "Free Fall",
  "pvp": false,
  "gripIndex": 2,
  "capacity": 10,
  "items": [
   {},
   {},
   {},
   {},
   {},
   {},
   {},
   {},
   {},
   {}
  ],
  "loadouts": [
   [
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {}
   ],
   [
    {},
    {
     "right": "ender_pearl"
    },
    {},
    {},
    {},
    {
     "right": "firework_rocket"
    },
    {},
    {},
    {},
    {
     "right": "water_bucket"
    }
   ],
   [
    {
     "right": "water_bucket"
    },
    {},
    {
     "right": "water_bucket"
    },
    {},
    {},
    {
     "right": "totem_of_undying"
    },
    {},
    {
     "right": "ender_pearl"
    },
    {},
    {
     "right": "water_bucket"
    }
   ]
  ],
  "titles": [
   "Free fall",
   "Skydive relay",
   "Panic clutch"
  ],
  "file": "scenes/drop.bin",
  "cover": "scenes/drop.webp",
  "size": 5067460,
  "version": "61b990943a4d"
 },
 {
  "id": "splash",
  "name": "Splash Tag",
  "pvp": false,
  "gripIndex": 3,
  "capacity": 10,
  "items": [
   {},
   {},
   {},
   {},
   {},
   {},
   {},
   {},
   {},
   {}
  ],
  "loadouts": [
   [
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {}
   ],
   [
    {
     "right": "water_bucket"
    },
    {},
    {
     "right": "bucket"
    },
    {},
    {
     "right": "water_bucket"
    },
    {},
    {},
    {
     "right": "water_bucket"
    },
    {},
    {
     "right": "bucket"
    }
   ],
   [
    {},
    {
     "right": "water_bucket"
    },
    {},
    {},
    {
     "right": "bucket"
    },
    {},
    {
     "right": "water_bucket"
    },
    {},
    {},
    {}
   ]
  ],
  "titles": [
   "On the pier",
   "Water fight",
   "Everyone into the lake"
  ],
  "file": "scenes/splash.bin",
  "cover": "scenes/splash.webp",
  "size": 4773491,
  "version": "d537202d05dc"
 },
 {
  "id": "workshop",
  "name": "Redstone Rapids",
  "pvp": false,
  "gripIndex": 4,
  "capacity": 10,
  "items": [
   {
    "right": "redstone_torch"
   },
   {
    "right": "redstone"
   },
   {},
   {
    "right": "comparator"
   },
   {
    "right": "iron_pickaxe"
   },
   {
    "right": "repeater"
   },
   {},
   {
    "right": "redstone"
   },
   {
    "right": "redstone_torch"
   },
   {
    "right": "repeater"
   }
  ],
  "loadouts": [
   [
    {
     "right": "redstone_torch"
    },
    {
     "right": "redstone"
    },
    {},
    {
     "right": "comparator"
    },
    {
     "right": "iron_pickaxe"
    },
    {
     "right": "repeater"
    },
    {},
    {
     "right": "redstone"
    },
    {
     "right": "redstone_torch"
    },
    {
     "right": "repeater"
    }
   ],
   [
    {
     "right": "repeater"
    },
    {
     "right": "redstone"
    },
    {
     "right": "redstone_torch"
    },
    {
     "right": "iron_pickaxe"
    },
    {
     "right": "comparator"
    },
    {},
    {
     "right": "torch"
    },
    {},
    {},
    {}
   ],
   [
    {
     "right": "redstone"
    },
    {
     "right": "repeater"
    },
    {
     "right": "redstone_torch"
    },
    {
     "right": "iron_ingot"
    },
    {
     "right": "ender_pearl"
    },
    {},
    {},
    {},
    {},
    {
     "right": "torch"
    }
   ]
  ],
  "titles": [
   "Test run",
   "Wrong lever",
   "Piston launch"
  ],
  "file": "scenes/workshop.bin",
  "cover": "scenes/workshop.webp",
  "size": 5396978,
  "version": "eafa1aaa15a2"
 },
 {
  "id": "theater",
  "name": "Midnight Matinee",
  "pvp": false,
  "gripIndex": 5,
  "capacity": 10,
  "items": [
   {},
   {
    "right": "cookie"
   },
   {},
   {},
   {},
   {
    "right": "cookie"
   },
   {},
   {},
   {
    "right": "apple"
   },
   {}
  ],
  "loadouts": [
   [
    {},
    {
     "right": "cookie"
    },
    {},
    {},
    {},
    {
     "right": "cookie"
    },
    {},
    {},
    {
     "right": "apple"
    },
    {}
   ],
   [
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {}
   ],
   [
    {},
    {
     "right": "milk_bucket"
    },
    {},
    {},
    {
     "right": "cookie"
    },
    {},
    {},
    {},
    {},
    {}
   ]
  ],
  "titles": [
   "Opening titles",
   "Jump scare",
   "Someone fell asleep"
  ],
  "file": "scenes/theater.bin",
  "cover": "scenes/theater.webp",
  "size": 4862779,
  "version": "1ec6109abb21"
 },
 {
  "id": "festival",
  "name": "Lantern Crossing",
  "pvp": false,
  "gripIndex": 6,
  "capacity": 10,
  "items": [
   {
    "right": "poppy"
   },
   {},
   {},
   {},
   {
    "right": "poppy"
   },
   {},
   {},
   {},
   {
    "right": "lantern"
   },
   {}
  ],
  "loadouts": [
   [
    {
     "right": "poppy"
    },
    {},
    {},
    {},
    {
     "right": "poppy"
    },
    {},
    {},
    {},
    {
     "right": "lantern"
    },
    {}
   ],
   [
    {},
    {},
    {
     "right": "poppy"
    },
    {},
    {},
    {
     "right": "poppy"
    },
    {},
    {},
    {},
    {
     "right": "poppy"
    }
   ],
   [
    {
     "right": "cookie"
    },
    {
     "right": "apple"
    },
    {
     "right": "golden_carrot"
    },
    {
     "right": "bread"
    },
    {},
    {},
    {
     "right": "cookie"
    },
    {
     "right": "apple"
    },
    {},
    {
     "right": "bread"
    }
   ]
  ],
  "titles": [
   "Under the lanterns",
   "Petal chase",
   "Festival feast"
  ],
  "file": "scenes/festival.bin",
  "cover": "scenes/festival.webp",
  "size": 4942088,
  "version": "f057dff30735"
 },
 {
  "id": "mine",
  "name": "Amethyst Express",
  "pvp": false,
  "gripIndex": 7,
  "capacity": 10,
  "items": [
   {
    "right": "iron_pickaxe"
   },
   {
    "right": "glow_berries"
   },
   {
    "right": "amethyst_shard"
   },
   {},
   {
    "right": "torch"
   },
   {
    "right": "iron_ingot"
   },
   {
    "right": "diamond_pickaxe"
   },
   {
    "right": "diamond_pickaxe"
   },
   {
    "right": "gold_ingot"
   },
   {
    "right": "amethyst_shard"
   }
  ],
  "loadouts": [
   [
    {
     "right": "iron_pickaxe"
    },
    {
     "right": "glow_berries"
    },
    {
     "right": "amethyst_shard"
    },
    {},
    {
     "right": "torch"
    },
    {
     "right": "iron_ingot"
    },
    {
     "right": "diamond_pickaxe"
    },
    {
     "right": "diamond_pickaxe"
    },
    {
     "right": "gold_ingot"
    },
    {
     "right": "amethyst_shard"
    }
   ],
   [
    {
     "right": "torch"
    },
    {},
    {},
    {},
    {
     "right": "diamond_pickaxe"
    },
    {},
    {},
    {},
    {
     "right": "iron_pickaxe"
    },
    {}
   ],
   [
    {
     "right": "amethyst_shard"
    },
    {},
    {
     "right": "amethyst_shard"
    },
    {},
    {
     "right": "diamond_pickaxe"
    },
    {},
    {
     "right": "amethyst_shard"
    },
    {
     "right": "amethyst_shard"
    },
    {},
    {
     "right": "iron_pickaxe"
    }
   ]
  ],
  "titles": [
   "Crystal hunt",
   "Cave in",
   "Found the vein"
  ],
  "file": "scenes/mine.bin",
  "cover": "scenes/mine.webp",
  "size": 5661238,
  "version": "a8bfe3f5602b"
 },
 {
  "id": "snow",
  "name": "Snowfall Lodge",
  "extra": {
   "id": "snow",
   "caption": "9 stretches out beside the lodge.",
   "ref": "group",
   "shot": "scenes/snow-rest.webp?v=010a36c34f00"
  },
  "pvp": false,
  "gripIndex": 8,
  "capacity": 10,
  "items": [
   {
    "right": "snowball"
   },
   {},
   {
    "right": "sweet_berries"
   },
   {
    "right": "snowball"
   },
   {},
   {
    "right": "baked_potato"
   },
   {},
   {
    "right": "snowball"
   },
   {},
   {
    "right": "snowball"
   }
  ],
  "loadouts": [
   [
    {
     "right": "snowball"
    },
    {},
    {
     "right": "sweet_berries"
    },
    {
     "right": "snowball"
    },
    {},
    {
     "right": "baked_potato"
    },
    {},
    {
     "right": "snowball"
    },
    {},
    {
     "right": "snowball"
    }
   ],
   [
    {
     "right": "snowball"
    },
    {
     "right": "snowball"
    },
    {},
    {
     "right": "snowball"
    },
    {
     "right": "snowball"
    },
    {
     "right": "snowball"
    },
    {},
    {
     "right": "snowball"
    },
    {
     "right": "snowball"
    },
    {
     "right": "snowball"
    }
   ],
   [
    {
     "right": "milk_bucket"
    },
    {},
    {
     "right": "cookie"
    },
    {},
    {
     "right": "milk_bucket"
    },
    {},
    {
     "right": "milk_bucket"
    },
    {},
    {},
    {
     "right": "cookie"
    }
   ],
   [
    {
     "right": "snowball"
    },
    {},
    {
     "right": "sweet_berries"
    },
    {
     "right": "snowball"
    },
    {},
    {
     "right": "baked_potato"
    },
    {},
    {
     "right": "snowball"
    },
    {},
    {
     "right": "snowball"
    }
   ]
  ],
  "titles": [
   "Lodge party",
   "Snowball ambush",
   "Hot chocolate",
   "Snow angel"
  ],
  "file": "scenes/snow.bin",
  "cover": "scenes/snow.webp",
  "size": 5435696,
  "version": "70b6a1848247"
 },
 {
  "id": "nether",
  "name": "Portal Run",
  "pvp": true,
  "gripIndex": 9,
  "capacity": 10,
  "items": [
   {},
   {
    "right": "iron_sword"
   },
   {},
   {},
   {},
   {},
   {},
   {},
   {
    "right": "golden_apple"
   },
   {}
  ],
  "loadouts": [
   [
    {},
    {
     "right": "iron_sword"
    },
    {},
    {},
    {},
    {},
    {},
    {},
    {
     "right": "golden_apple"
    },
    {}
   ],
   [
    {
     "right": "iron_sword"
    },
    {
     "right": "diamond_sword"
    },
    {
     "right": "bow"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "netherite_sword"
    },
    {
     "right": "diamond_sword"
    },
    {
     "right": "iron_axe"
    },
    {
     "right": "golden_sword"
    },
    {
     "right": "mace"
    },
    {
     "right": "crossbow"
    }
   ],
   [
    {
     "right": "ender_pearl"
    },
    {},
    {
     "right": "totem_of_undying"
    },
    {},
    {
     "right": "ender_pearl"
    },
    {},
    {},
    {
     "right": "golden_apple"
    },
    {},
    {
     "right": "ender_pearl"
    }
   ]
  ],
  "titles": [
   "Portal run",
   "Hold the line",
   "Wrong way"
  ],
  "file": "scenes/nether.bin",
  "cover": "scenes/nether.webp",
  "size": 4645813,
  "version": "c9311bd18e29"
 },
 {
  "id": "train",
  "name": "Last Train Out",
  "pvp": false,
  "gripIndex": 10,
  "capacity": 10,
  "items": [
   {
    "right": "carrot"
   },
   {
    "right": "wheat_seeds"
   },
   {},
   {
    "right": "carrot"
   },
   {},
   {
    "right": "wheat"
   },
   {
    "right": "wheat_seeds"
   },
   {},
   {},
   {
    "right": "carrot"
   }
  ],
  "loadouts": [
   [
    {
     "right": "carrot"
    },
    {
     "right": "wheat_seeds"
    },
    {},
    {
     "right": "carrot"
    },
    {},
    {
     "right": "wheat"
    },
    {
     "right": "wheat_seeds"
    },
    {},
    {},
    {
     "right": "carrot"
    }
   ],
   [
    {
     "right": "carrot"
    },
    {},
    {},
    {
     "right": "carrot"
    },
    {},
    {
     "right": "wheat"
    },
    {},
    {
     "right": "carrot"
    },
    {},
    {
     "right": "wheat"
    }
   ],
   [
    {
     "right": "totem_of_undying"
    },
    {},
    {},
    {},
    {},
    {
     "right": "ender_pearl"
    },
    {},
    {},
    {
     "right": "totem_of_undying"
    },
    {}
   ]
  ],
  "titles": [
   "Runaway train",
   "Catch the passengers",
   "Bail out"
  ],
  "file": "scenes/train.bin",
  "cover": "scenes/train.webp",
  "size": 4341683,
  "version": "0fc74fb908fe"
 },
 {
  "id": "firstnight",
  "name": "First Night",
  "extra": {
   "id": "firstnight",
   "caption": "9 and 10 collapse laughing at the dirt hut.",
   "ref": "group",
   "shot": "scenes/firstnight-rest.webp?v=37b384b7d2e6"
  },
  "pvp": false,
  "gripIndex": 11,
  "capacity": 10,
  "items": [
   {},
   {
    "right": "iron_pickaxe"
   },
   {},
   {},
   {},
   {},
   {},
   {
    "right": "iron_pickaxe"
   },
   {},
   {}
  ],
  "loadouts": [
   [
    {},
    {
     "right": "iron_pickaxe"
    },
    {},
    {},
    {},
    {},
    {},
    {
     "right": "iron_pickaxe"
    },
    {},
    {}
   ],
   [
    {
     "right": "iron_pickaxe"
    },
    {},
    {
     "right": "spyglass"
    },
    {},
    {
     "right": "apple"
    },
    {},
    {
     "right": "diamond_pickaxe"
    },
    {
     "right": "diamond_pickaxe"
    },
    {
     "right": "bread"
    },
    {}
   ],
   [
    {
     "right": "emerald"
    },
    {},
    {
     "right": "golden_carrot"
    },
    {},
    {
     "right": "golden_apple"
    },
    {
     "right": "poppy"
    },
    {},
    {},
    {
     "right": "diamond"
    },
    {}
   ],
   [
    {},
    {
     "right": "iron_pickaxe"
    },
    {},
    {},
    {},
    {},
    {},
    {
     "right": "iron_pickaxe"
    },
    {},
    {}
   ]
  ],
  "titles": [
   "Open house",
   "Roof inspection",
   "Housewarming gifts",
   "I can’t breathe"
  ],
  "file": "scenes/firstnight.bin",
  "cover": "scenes/firstnight.webp",
  "size": 6178140,
  "version": "ecc08e0aa72a"
 },
 {
  "id": "prix",
  "name": "Ice Boat Grand Prix",
  "pvp": false,
  "gripIndex": 12,
  "capacity": 10,
  "items": [
   {},
   {},
   {},
   {},
   {},
   {},
   {},
   {},
   {},
   {}
  ],
  "loadouts": [
   [
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {}
   ],
   [
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {}
   ],
   [
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {}
   ]
  ],
  "titles": [
   "Final lap",
   "Pileup",
   "Photo finish"
  ],
  "file": "scenes/prix.bin",
  "cover": "scenes/prix.webp",
  "size": 4829278,
  "version": "273b60b4706c"
 },
 {
  "id": "lava",
  "name": "The Floor Is Lava",
  "pvp": false,
  "gripIndex": 13,
  "capacity": 10,
  "items": [
   {},
   {},
   {},
   {},
   {},
   {},
   {},
   {},
   {},
   {}
  ],
  "loadouts": [
   [
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {}
   ],
   [
    {},
    {},
    {
     "right": "water_bucket"
    },
    {},
    {},
    {},
    {
     "right": "bucket"
    },
    {},
    {},
    {
     "right": "water_bucket"
    }
   ],
   [
    {},
    {
     "right": "totem_of_undying"
    },
    {},
    {},
    {},
    {
     "right": "ender_pearl"
    },
    {},
    {},
    {
     "right": "golden_apple"
    },
    {}
   ]
  ],
  "titles": [
   "Hot footing",
   "Table flip",
   "Last safe shelf"
  ],
  "file": "scenes/lava.bin",
  "cover": "scenes/lava.webp",
  "size": 4623758,
  "version": "e87dfe9c21b3"
 },
 {
  "id": "roof",
  "name": "Fireworks on the Roof",
  "pvp": false,
  "gripIndex": 14,
  "capacity": 10,
  "items": [
   {
    "right": "firework_rocket"
   },
   {
    "right": "firework_rocket"
   },
   {},
   {},
   {
    "right": "flint_and_steel"
   },
   {},
   {
    "right": "firework_rocket"
   },
   {},
   {},
   {
    "right": "firework_rocket"
   }
  ],
  "loadouts": [
   [
    {
     "right": "firework_rocket"
    },
    {
     "right": "firework_rocket"
    },
    {},
    {},
    {
     "right": "flint_and_steel"
    },
    {},
    {
     "right": "firework_rocket"
    },
    {},
    {},
    {
     "right": "firework_rocket"
    }
   ],
   [
    {
     "right": "firework_rocket"
    },
    {},
    {},
    {
     "right": "flint_and_steel"
    },
    {},
    {},
    {},
    {},
    {},
    {}
   ],
   [
    {
     "right": "firework_rocket"
    },
    {
     "right": "firework_rocket"
    },
    {},
    {
     "right": "firework_rocket"
    },
    {
     "right": "firework_rocket"
    },
    {},
    {
     "right": "firework_rocket"
    },
    {},
    {
     "right": "firework_rocket"
    },
    {
     "right": "firework_rocket"
    }
   ]
  ],
  "titles": [
   "Showtime",
   "Misfire",
   "Victory dance"
  ],
  "file": "scenes/roof.bin",
  "cover": "scenes/roof.webp",
  "size": 5408937,
  "version": "4086e9107fc5"
 },
 {
  "id": "gang",
  "name": "The Gang",
  "pvp": false,
  "gripIndex": 15,
  "capacity": 10,
  "items": [
   {},
   {
    "right": "cookie"
   },
   {},
   {},
   {},
   {},
   {},
   {
    "right": "apple"
   },
   {},
   {}
  ],
  "loadouts": [
   [
    {},
    {
     "right": "cookie"
    },
    {},
    {},
    {},
    {},
    {},
    {
     "right": "apple"
    },
    {},
    {}
   ],
   [
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {}
   ],
   [
    {
     "right": "cookie"
    },
    {},
    {},
    {
     "right": "cookie"
    },
    {},
    {},
    {},
    {
     "right": "milk_bucket"
    },
    {},
    {}
   ]
  ],
  "titles": [
   "Quiet please",
   "Horror trailer",
   "End credits"
  ],
  "file": "scenes/gang.bin",
  "cover": "scenes/gang.webp",
  "size": 3707022,
  "version": "ebb6eee64892"
 },
 {
  "id": "fort",
  "name": "You Said Starter Base",
  "pvp": false,
  "gripIndex": 16,
  "capacity": 10,
  "items": [
   {},
   {},
   {},
   {},
   {},
   {},
   {},
   {},
   {},
   {}
  ],
  "loadouts": [
   [
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {}
   ],
   [
    {
     "right": "iron_sword"
    },
    {},
    {
     "right": "diamond_sword"
    },
    {},
    {},
    {
     "right": "iron_axe"
    },
    {},
    {},
    {},
    {
     "right": "iron_pickaxe"
    }
   ],
   [
    {},
    {},
    {
     "right": "diamond"
    },
    {},
    {},
    {
     "right": "totem_of_undying"
    },
    {},
    {},
    {},
    {
     "right": "golden_apple"
    }
   ]
  ],
  "titles": [
   "The reveal",
   "Storm the gate",
   "Claim the castle"
  ],
  "file": "scenes/fort.bin",
  "cover": "scenes/fort.webp",
  "size": 5165435,
  "version": "42e94bba4954"
 },
 {
  "id": "sneak",
  "name": "Everybody Sneak",
  "extra": {
   "id": "sneak",
   "caption": "1–9 crouch while 10 sets off the sensor.",
   "ref": "group",
   "shot": "scenes/sneak-rest.webp?v=4b376fad6a88"
  },
  "pvp": false,
  "gripIndex": 17,
  "capacity": 10,
  "items": [
   {},
   {},
   {
    "right": "torch"
   },
   {},
   {},
   {},
   {},
   {
    "right": "lantern"
   },
   {},
   {}
  ],
  "loadouts": [
   [
    {},
    {},
    {
     "right": "torch"
    },
    {},
    {},
    {},
    {},
    {
     "right": "lantern"
    },
    {},
    {}
   ],
   [
    {
     "right": "snowball"
    },
    {},
    {},
    {},
    {
     "right": "snowball"
    },
    {},
    {},
    {},
    {
     "right": "snowball"
    },
    {}
   ],
   [
    {},
    {
     "right": "ender_pearl"
    },
    {},
    {},
    {
     "right": "totem_of_undying"
    },
    {},
    {},
    {
     "right": "ender_pearl"
    },
    {},
    {}
   ],
   [
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {}
   ]
  ],
  "titles": [
   "Do not move",
   "Throw a decoy",
   "It heard that",
   "Stay low"
  ],
  "file": "scenes/sneak.bin",
  "cover": "scenes/sneak.webp",
  "size": 6168614,
  "version": "d3b70d6da3c2"
 },
 {
  "id": "aquarium",
  "name": "Aquarium After Hours",
  "pvp": false,
  "gripIndex": 18,
  "capacity": 10,
  "items": [
   {
    "right": "tropical_fish"
   },
   {
    "right": "cod"
   },
   {
    "right": "spyglass"
   },
   {},
   {
    "right": "axolotl_bucket"
   },
   {},
   {
    "right": "tropical_fish_bucket"
   },
   {
    "right": "glow_ink_sac"
   },
   {},
   {
    "right": "spyglass"
   }
  ],
  "loadouts": [
   [
    {
     "right": "tropical_fish"
    },
    {
     "right": "cod"
    },
    {
     "right": "spyglass"
    },
    {},
    {
     "right": "axolotl_bucket"
    },
    {},
    {
     "right": "tropical_fish_bucket"
    },
    {
     "right": "glow_ink_sac"
    },
    {},
    {
     "right": "spyglass"
    }
   ],
   [
    {
     "right": "pufferfish"
    },
    {
     "right": "spyglass"
    },
    {
     "right": "cod"
    },
    {
     "right": "axolotl_bucket"
    },
    {
     "right": "spyglass"
    },
    {},
    {},
    {
     "right": "tropical_fish_bucket"
    },
    {},
    {}
   ],
   [
    {},
    {},
    {
     "right": "tropical_fish_bucket"
    },
    {},
    {},
    {
     "right": "tropical_fish_bucket"
    },
    {},
    {},
    {
     "right": "tropical_fish_bucket"
    },
    {}
   ]
  ],
  "titles": [
   "Reef walk",
   "Follow the turtle",
   "Fish photobomb"
  ],
  "file": "scenes/aquarium.bin",
  "cover": "scenes/aquarium.webp",
  "size": 5344870,
  "version": "b1c4c5d89413"
 },
 {
  "id": "hoops",
  "name": "Last Hoop Wins",
  "pvp": false,
  "gripIndex": 19,
  "capacity": 10,
  "items": [
   {
    "right": "firework_rocket"
   },
   {},
   {},
   {},
   {
    "right": "firework_rocket"
   },
   {},
   {},
   {
    "right": "firework_rocket"
   },
   {},
   {}
  ],
  "loadouts": [
   [
    {
     "right": "firework_rocket"
    },
    {},
    {},
    {},
    {
     "right": "firework_rocket"
    },
    {},
    {},
    {
     "right": "firework_rocket"
    },
    {},
    {}
   ],
   [
    {},
    {
     "right": "firework_rocket"
    },
    {},
    {
     "right": "firework_rocket"
    },
    {},
    {},
    {
     "right": "firework_rocket"
    },
    {},
    {},
    {
     "right": "firework_rocket"
    }
   ],
   [
    {
     "right": "firework_rocket"
    },
    {
     "right": "firework_rocket"
    },
    {},
    {},
    {
     "right": "firework_rocket"
    },
    {
     "right": "firework_rocket"
    },
    {},
    {
     "right": "firework_rocket"
    },
    {
     "right": "firework_rocket"
    },
    {}
   ]
  ],
  "titles": [
   "Final hoop",
   "Barrel roll",
   "Cut inside"
  ],
  "file": "scenes/hoops.bin",
  "cover": "scenes/hoops.webp",
  "size": 4703196,
  "version": "57795fb4086d"
 },
 {
  "id": "maproom",
  "name": "The Map Room",
  "extra": {
   "id": "maproom",
   "caption": "4 and 9 stretch out on the map to trace the route.",
   "ref": "group",
   "shot": "scenes/maproom-rest.webp?v=186fc5a1c1cf"
  },
  "pvp": false,
  "gripIndex": 20,
  "capacity": 10,
  "items": [
   {
    "right": "compass_16"
   },
   {
    "right": "map"
   },
   {
    "right": "paper"
   },
   {},
   {
    "right": "book"
   },
   {
    "right": "writable_book"
   },
   {
    "right": "feather"
   },
   {
    "right": "compass_16"
   },
   {},
   {
    "right": "map"
   }
  ],
  "loadouts": [
   [
    {
     "right": "compass_16"
    },
    {
     "right": "map"
    },
    {
     "right": "paper"
    },
    {},
    {
     "right": "book"
    },
    {
     "right": "writable_book"
    },
    {
     "right": "feather"
    },
    {
     "right": "compass_16"
    },
    {},
    {
     "right": "map"
    }
   ],
   [
    {
     "right": "compass_16"
    },
    {
     "right": "compass_16"
    },
    {
     "right": "book"
    },
    {},
    {
     "right": "book"
    },
    {},
    {},
    {
     "right": "book"
    },
    {},
    {
     "right": "compass_16"
    }
   ],
   [
    {
     "right": "bow"
    },
    {},
    {},
    {
     "right": "diamond_sword"
    },
    {
     "right": "compass_16"
    },
    {},
    {},
    {},
    {
     "right": "iron_sword"
    },
    {
     "right": "book"
    }
   ],
   [
    {
     "right": "compass_16"
    },
    {
     "right": "map"
    },
    {
     "right": "paper"
    },
    {},
    {
     "right": "book"
    },
    {
     "right": "writable_book"
    },
    {
     "right": "feather"
    },
    {
     "right": "compass_16"
    },
    {},
    {
     "right": "map"
    }
   ]
  ],
  "titles": [
   "Where next",
   "Two wrong turns",
   "Raid briefing",
   "Right about here"
  ],
  "file": "scenes/maproom.bin",
  "cover": "scenes/maproom.webp",
  "size": 6569448,
  "version": "68ad8d7c592c"
 },
 {
  "id": "chickens",
  "name": "Chicken Delivery",
  "pvp": false,
  "gripIndex": 21,
  "capacity": 10,
  "items": [
   {
    "right": "wheat_seeds"
   },
   {
    "right": "egg"
   },
   {},
   {
    "right": "feather"
   },
   {
    "right": "wheat_seeds"
   },
   {},
   {
    "right": "egg"
   },
   {
    "right": "egg"
   },
   {
    "right": "feather"
   },
   {
    "right": "wheat_seeds"
   }
  ],
  "loadouts": [
   [
    {
     "right": "wheat_seeds"
    },
    {
     "right": "egg"
    },
    {},
    {
     "right": "feather"
    },
    {
     "right": "wheat_seeds"
    },
    {},
    {
     "right": "egg"
    },
    {
     "right": "egg"
    },
    {
     "right": "feather"
    },
    {
     "right": "wheat_seeds"
    }
   ],
   [
    {
     "right": "egg"
    },
    {
     "right": "wheat_seeds"
    },
    {
     "right": "egg"
    },
    {
     "right": "egg"
    },
    {
     "right": "egg"
    },
    {
     "right": "feather"
    },
    {
     "right": "egg"
    },
    {},
    {
     "right": "egg"
    },
    {
     "right": "egg"
    }
   ],
   [
    {
     "right": "wheat_seeds"
    },
    {
     "right": "wheat_seeds"
    },
    {
     "right": "wheat"
    },
    {
     "right": "egg"
    },
    {
     "right": "egg"
    },
    {
     "right": "wheat_seeds"
    },
    {
     "right": "wheat_seeds"
    },
    {
     "right": "wheat_seeds"
    },
    {
     "right": "feather"
    },
    {
     "right": "egg"
    }
   ]
  ],
  "titles": [
   "Wrong dispenser",
   "Egg fight",
   "Catch the chef"
  ],
  "file": "scenes/chickens.bin",
  "cover": "scenes/chickens.webp",
  "size": 5319639,
  "version": "a8abb22a3b4f"
 },
 {
  "id": "torch",
  "name": "Last Torch",
  "pvp": false,
  "gripIndex": 22,
  "capacity": 1,
  "items": [
   {
    "right": "torch",
    "left": "iron_pickaxe"
   }
  ],
  "loadouts": [
   [
    {
     "right": "torch",
     "left": "iron_pickaxe"
    }
   ]
  ],
  "titles": [
   "Last light"
  ],
  "file": "scenes/torch.bin",
  "cover": "scenes/torch.webp",
  "size": 1187851,
  "version": "946135d4a4ac"
 },
 {
  "id": "desktop",
  "name": "One More Block",
  "pvp": false,
  "gripIndex": 23,
  "capacity": 1,
  "items": [
   {}
  ],
  "loadouts": [
   [
    {}
   ],
   [
    {}
   ],
   [
    {}
   ],
   [
    {}
   ]
  ],
  "titles": [
   "One more block",
   "Rage quit",
   "Too close to the screen",
   "Facepalm"
  ],
  "file": "scenes/desktop.bin",
  "cover": "scenes/desktop.webp",
  "size": 4109844,
  "version": "9fe5920278a7"
 },
 {
  "id": "packed",
  "name": "Packed for Anything",
  "pvp": false,
  "gripIndex": 24,
  "capacity": 1,
  "items": [
   {
    "right": "diamond_pickaxe"
   }
  ],
  "loadouts": [
   [
    {
     "right": "diamond_pickaxe"
    }
   ],
   [
    {
     "right": "compass_16"
    }
   ],
   [
    {
     "right": "firework_rocket"
    }
   ]
  ],
  "titles": [
   "Ready to go",
   null,
   "Rocket launch"
  ],
  "file": "scenes/packed.bin",
  "cover": "scenes/packed.webp",
  "size": 2066692,
  "version": "4e9f0ba89640"
 },
 {
  "id": "respawn",
  "name": "Respawn Point",
  "pvp": false,
  "gripIndex": 25,
  "capacity": 1,
  "items": [
   {}
  ],
  "loadouts": [
   [
    {}
   ],
   [
    {}
   ],
   [
    {
     "right": "water_bucket"
    }
   ],
   [
    {}
   ]
  ],
  "titles": [
   "Good morning",
   "Big stretch",
   "Bounced out of bed",
   "Five more minutes"
  ],
  "file": "scenes/respawn.bin",
  "cover": "scenes/respawn.webp",
  "size": 3052057,
  "version": "4e610dc9c46f"
 },
 {
  "id": "bridge",
  "name": "One Dirt Short",
  "pvp": false,
  "gripIndex": 26,
  "capacity": 1,
  "items": [
   {}
  ],
  "loadouts": [
   [
    {}
   ],
   [
    {}
   ],
   [
    {}
   ]
  ],
  "titles": [
   "Missing block",
   "Clear the gap",
   "Missed by one"
  ],
  "file": "scenes/bridge.bin",
  "cover": "scenes/bridge.webp",
  "size": 6896622,
  "version": "95be701fadd1"
 },
 {
  "id": "diamond",
  "name": "First Diamond",
  "pvp": false,
  "gripIndex": 27,
  "capacity": 1,
  "items": [
   {
    "left": "torch",
    "right": "iron_pickaxe"
   }
  ],
  "loadouts": [
   [
    {
     "left": "torch",
     "right": "iron_pickaxe"
    }
   ]
  ],
  "titles": [
   "First diamonds"
  ],
  "file": "scenes/diamond.bin",
  "cover": "scenes/diamond.webp",
  "size": 1075407,
  "version": "5b3bacae9a40"
 },
 {
  "id": "station",
  "name": "End of the Line",
  "pvp": false,
  "gripIndex": 28,
  "capacity": 2,
  "items": [
   {},
   {}
  ],
  "loadouts": [
   [
    {},
    {}
   ],
   [
    {},
    {}
   ],
   [
    {
     "right": "totem_of_undying"
    },
    {
     "right": "totem_of_undying"
    }
   ]
  ],
  "titles": [
   "Off the rails",
   "Brace for impact",
   "Totem save"
  ],
  "file": "scenes/station.bin",
  "cover": "scenes/station.webp",
  "size": 2050681,
  "version": "3ab6e8e2cd5e"
 },
 {
  "id": "bucket",
  "name": "The Wrong Bucket",
  "pvp": false,
  "gripIndex": 29,
  "capacity": 1,
  "items": [
   {
    "right": "tropical_fish_bucket"
   }
  ],
  "loadouts": [
   [
    {
     "right": "tropical_fish_bucket"
    }
   ],
   [
    {
     "right": "bucket"
    }
   ],
   [
    {
     "right": "water_bucket"
    }
   ]
  ],
  "titles": [
   "Dive in",
   "Chasing the school",
   "Follow the bubbles"
  ],
  "file": "scenes/bucket.bin",
  "cover": "scenes/bucket.webp",
  "size": 4567886,
  "version": "d615629dfe03"
 },
 {
  "id": "keeper",
  "name": "The Night Shift",
  "pvp": false,
  "gripIndex": 30,
  "capacity": 1,
  "items": [
   {
    "right": "spyglass"
   }
  ],
  "loadouts": [
   [
    {
     "right": "spyglass"
    }
   ],
   [
    {}
   ],
   [
    {
     "right": "lantern"
    }
   ]
  ],
  "titles": [
   "Midnight watch",
   "Fighting sleep",
   "Did you hear that"
  ],
  "file": "scenes/keeper.bin",
  "cover": "scenes/keeper.webp",
  "size": 2837953,
  "version": "d879c2d3613e"
 },
 {
  "id": "inventory",
  "name": "Inventory Full",
  "pvp": false,
  "gripIndex": 31,
  "capacity": 1,
  "items": [
   {}
  ],
  "loadouts": [
   [
    {}
   ],
   [
    {}
   ],
   [
    {}
   ]
  ],
  "titles": [
   "Full pockets",
   "Nearly there",
   "Too heavy"
  ],
  "file": "scenes/inventory.bin",
  "cover": "scenes/inventory.webp",
  "size": 3848952,
  "version": "c40228b9f27a"
 },
 {
  "id": "lookup",
  "name": "Look Up!",
  "pvp": false,
  "gripIndex": 32,
  "capacity": 2,
  "items": [
   {},
   {}
  ],
  "loadouts": [
   [
    {},
    {}
   ],
   [
    {},
    {}
   ],
   [
    {
     "right": "poppy"
    },
    {
     "right": "poppy"
    }
   ]
  ],
  "titles": [
   "Look up",
   "Duck the bee",
   "Flower bribe"
  ],
  "file": "scenes/lookup.bin",
  "cover": "scenes/lookup.webp",
  "size": 1460773,
  "version": "065f6d51a407"
 },
 {
  "id": "hearts",
  "name": "Half a Heart",
  "pvp": false,
  "gripIndex": 33,
  "capacity": 2,
  "items": [
   {
    "left": "golden_apple"
   },
   {
    "right": "golden_apple"
   }
  ],
  "loadouts": [
   [
    {
     "left": "golden_apple"
    },
    {
     "right": "golden_apple"
    }
   ],
   [
    {
     "right": "golden_apple"
    },
    {}
   ],
   [
    {},
    {
     "right": "golden_apple"
    }
   ]
  ],
  "titles": [
   "Last apple",
   "Keep away",
   "Peace offering"
  ],
  "file": "scenes/hearts.bin",
  "cover": "scenes/hearts.webp",
  "size": 1781300,
  "version": "cecafac43b2f"
 },
 {
  "id": "mirror",
  "name": "Double Take",
  "pvp": false,
  "gripIndex": 35,
  "capacity": 2,
  "items": [
   {},
   {}
  ],
  "loadouts": [
   [
    {},
    {}
   ],
   [
    {},
    {}
   ],
   [
    {
     "right": "diamond"
    },
    {
     "right": "diamond"
    }
   ]
  ],
  "titles": [
   "Mirror check",
   "Wrong reflection",
   "Copy this"
  ],
  "file": "scenes/mirror.bin",
  "cover": "scenes/mirror.webp",
  "size": 1902784,
  "version": "a865ccb18550"
 },
 {
  "id": "dock",
  "name": "Missed the Boat",
  "pvp": false,
  "gripIndex": 36,
  "capacity": 2,
  "items": [
   {},
   {}
  ],
  "loadouts": [
   [
    {},
    {}
   ],
   [
    {},
    {}
   ],
   [
    {},
    {}
   ]
  ],
  "titles": [
   "Overboard",
   "Reach for me",
   "Splash fight"
  ],
  "file": "scenes/dock.bin",
  "cover": "scenes/dock.webp",
  "size": 2934722,
  "version": "ca74c6b9be07"
 },
 {
  "id": "bedtime",
  "name": "One Bed Short",
  "pvp": false,
  "gripIndex": 37,
  "capacity": 2,
  "items": [
   {},
   {}
  ],
  "loadouts": [
   [
    {},
    {}
   ],
   [
    {},
    {}
   ],
   [
    {},
    {
     "right": "clock_00"
    }
   ]
  ],
  "titles": [
   "Last bed",
   "Race to sleep",
   "Wake up call"
  ],
  "file": "scenes/bedtime.bin",
  "cover": "scenes/bedtime.webp",
  "size": 1907091,
  "version": "32c14f7ab826"
 },
 {
  "id": "market",
  "name": "Trade Offer",
  "pvp": false,
  "gripIndex": 38,
  "capacity": 2,
  "items": [
   {
    "right": "emerald"
   },
   {
    "right": "gold_ingot"
   }
  ],
  "loadouts": [
   [
    {
     "right": "emerald"
    },
    {
     "right": "gold_ingot"
    }
   ],
   [
    {
     "right": "diamond"
    },
    {
     "right": "emerald"
    }
   ],
   [
    {
     "right": "music_disc_pigstep"
    },
    {
     "right": "music_disc_cat"
    }
   ]
  ],
  "titles": [
   "Double order",
   "Refund please",
   "Dance off"
  ],
  "file": "scenes/market.bin",
  "cover": "scenes/market.webp",
  "size": 1720844,
  "version": "16b9ed81101d"
 },
 {
  "id": "ladder",
  "name": "Hold the Ladder",
  "pvp": false,
  "gripIndex": 39,
  "capacity": 2,
  "items": [
   {},
   {}
  ],
  "loadouts": [
   [
    {},
    {}
   ],
   [
    {},
    {}
   ],
   [
    {},
    {}
   ]
  ],
  "titles": [
   "Going down",
   "Catch me",
   "Too late"
  ],
  "file": "scenes/ladder.bin",
  "cover": "scenes/ladder.webp",
  "size": 2222627,
  "version": "4bffa4266a10"
 },
 {
  "id": "finish",
  "name": "Photo Finish",
  "pvp": false,
  "gripIndex": 40,
  "capacity": 2,
  "items": [
   {
    "right": "firework_rocket"
   },
   {
    "left": "firework_rocket"
   }
  ],
  "loadouts": [
   [
    {
     "right": "firework_rocket"
    },
    {
     "left": "firework_rocket"
    }
   ],
   [
    {
     "right": "firework_rocket"
    },
    {}
   ],
   [
    {
     "right": "firework_rocket"
    },
    {
     "right": "firework_rocket"
    }
   ]
  ],
  "titles": [
   "Wing to wing",
   "Barrel roll",
   "Emergency rockets"
  ],
  "file": "scenes/finish.bin",
  "cover": "scenes/finish.webp",
  "size": 1807145,
  "version": "f42592682666"
 },
 {
  "id": "swing",
  "name": "Save Me a Seat",
  "pvp": false,
  "gripIndex": 41,
  "capacity": 2,
  "items": [
   {
    "right": "cookie"
   },
   {
    "left": "cookie"
   }
  ],
  "loadouts": [
   [
    {
     "right": "cookie"
    },
    {
     "left": "cookie"
    }
   ],
   [
    {},
    {
     "right": "cookie"
    }
   ],
   [
    {
     "right": "milk_bucket"
    },
    {
     "right": "cookie"
    }
   ]
  ],
  "titles": [
   "Snack break",
   "Cookie thief",
   "Last call"
  ],
  "file": "scenes/swing.bin",
  "cover": "scenes/swing.webp",
  "size": 1929117,
  "version": "18b79b786ff1"
 },
 {
  "id": "settrust",
  "name": "Trust Issues",
  "pvp": false,
  "gripIndex": 42,
  "capacity": 2,
  "items": [
   {},
   {}
  ],
  "loadouts": [
   [
    {},
    {}
   ],
   [
    {},
    {}
   ],
   [
    {},
    {
     "right": "water_bucket"
    }
   ]
  ],
  "titles": [
   "Let go",
   "Hanging by a hand",
   "Bucket clutch"
  ],
  "file": "scenes/settrust.bin",
  "cover": "scenes/settrust.webp",
  "size": 1975616,
  "version": "868f766fdc2b"
 },
 {
  "id": "setbuttons",
  "name": "Both Are Bad",
  "pvp": false,
  "gripIndex": 43,
  "capacity": 1,
  "items": [
   {}
  ],
  "loadouts": [
   [
    {}
   ]
  ],
  "titles": [
   "Pick a button"
  ],
  "file": "scenes/setbuttons.bin",
  "cover": "scenes/setbuttons.webp",
  "size": 782815,
  "version": "7169cf026018"
 },
 {
  "id": "setfine",
  "name": "Totally Fine",
  "pvp": false,
  "gripIndex": 44,
  "capacity": 1,
  "items": [
   {}
  ],
  "loadouts": [
   [
    {}
   ]
  ],
  "titles": [
   "Coffee break"
  ],
  "file": "scenes/setfine.bin",
  "cover": "scenes/setfine.webp",
  "size": 1193126,
  "version": "05d4f952a525"
 },
 {
  "id": "setbee",
  "name": "Is This a Parrot",
  "pvp": false,
  "gripIndex": 45,
  "capacity": 1,
  "items": [
   {
    "right": "spyglass"
   }
  ],
  "loadouts": [
   [
    {
     "right": "spyglass"
    }
   ]
  ],
  "titles": [
   "Study the specimen"
  ],
  "file": "scenes/setbee.bin",
  "cover": "scenes/setbee.webp",
  "size": 1370896,
  "version": "ca151e1e00c0"
 },
 {
  "id": "setpumpkin",
  "name": "Full Inventory",
  "pvp": false,
  "gripIndex": 46,
  "capacity": 1,
  "items": [
   {}
  ],
  "loadouts": [
   [
    {}
   ],
   [
    {}
   ],
   [
    {}
   ]
  ],
  "titles": [
   "Spot the player",
   "Bad disguise",
   "Run for cover"
  ],
  "file": "scenes/setpumpkin.bin",
  "cover": "scenes/setpumpkin.webp",
  "size": 4143031,
  "version": "e13e2c66142f"
 },
 {
  "id": "setpearl",
  "name": "Pearl Insurance",
  "pvp": false,
  "gripIndex": 47,
  "capacity": 1,
  "items": [
   {
    "right": "ender_pearl"
   }
  ],
  "loadouts": [
   [
    {
     "right": "ender_pearl"
    }
   ],
   [
    {}
   ],
   [
    {
     "right": "totem_of_undying"
    }
   ]
  ],
  "titles": [
   "Last pearl",
   "Over the void",
   "Just made it"
  ],
  "file": "scenes/setpearl.bin",
  "cover": "scenes/setpearl.webp",
  "size": 2866617,
  "version": "314cf95319c8"
 },
 {
  "id": "setdisco",
  "name": "One More Record",
  "pvp": false,
  "gripIndex": 48,
  "capacity": 1,
  "items": [
   {}
  ],
  "loadouts": [
   [
    {}
   ],
   [
    {}
   ],
   [
    {}
   ]
  ],
  "titles": [
   "One hand freeze",
   null,
   "Floor sweep"
  ],
  "file": "scenes/setdisco.bin",
  "cover": "scenes/setdisco.webp",
  "size": 1759444,
  "version": "d355f1d2d6b5"
 },
 {
  "id": "setdebris",
  "name": "Never Dig Down",
  "pvp": false,
  "gripIndex": 49,
  "capacity": 1,
  "items": [
   {
    "right": "diamond_pickaxe"
   }
  ],
  "loadouts": [
   [
    {
     "right": "diamond_pickaxe"
    }
   ],
   [
    {
     "right": "diamond_pickaxe"
    }
   ],
   [
    {
     "right": "ender_pearl"
    }
   ]
  ],
  "titles": [
   "Digging straight down",
   "No floor",
   "One block to spare"
  ],
  "file": "scenes/setdebris.bin",
  "cover": "scenes/setdebris.webp",
  "size": 3120266,
  "version": "d3245adda87e"
 },
 {
  "id": "setcake",
  "name": "Birthday for One",
  "pvp": false,
  "gripIndex": 50,
  "capacity": 1,
  "items": [
   {}
  ],
  "loadouts": [
   [
    {}
   ],
   [
    {}
   ]
  ],
  "titles": [
   "Make a wish",
   "Blow out the candles"
  ],
  "file": "scenes/setcake.bin",
  "cover": "scenes/setcake.webp",
  "size": 1962640,
  "version": "36ba8d21989a"
 },
 {
  "id": "setcrown",
  "name": "King of the Hill",
  "pvp": false,
  "gripIndex": 51,
  "capacity": 1,
  "items": [
   {
    "right": "golden_sword"
   }
  ],
  "loadouts": [
   [
    {
     "right": "golden_sword"
    }
   ],
   [
    {}
   ],
   [
    {
     "right": "firework_rocket"
    }
   ]
  ],
  "titles": [
   "The coronation",
   "Defend the summit",
   "Victory lap"
  ],
  "file": "scenes/setcrown.bin",
  "cover": "scenes/setcrown.webp",
  "size": 3796737,
  "version": "57b7943fad85"
 },
 {
  "id": "setpoint",
  "name": "You Too",
  "extra": {
   "id": "setpoint",
   "caption": "1 and 2 get down to the chicken’s height.",
   "ref": "group",
   "shot": "scenes/setpoint-rest.webp?v=081f96e86dca"
  },
  "pvp": false,
  "gripIndex": 53,
  "capacity": 2,
  "items": [
   {
    "right": "feather"
   },
   {
    "right": "egg"
   }
  ],
  "loadouts": [
   [
    {
     "right": "feather"
    },
    {
     "right": "egg"
    }
   ],
   [
    {},
    {}
   ],
   [
    {},
    {
     "right": "egg"
    }
   ],
   [
    {},
    {}
   ]
  ],
  "titles": [
   "Same disguise",
   "Finger pointing",
   "Blame the chicken",
   "Eye to eye"
  ],
  "file": "scenes/setpoint.bin",
  "cover": "scenes/setpoint.webp",
  "size": 2140361,
  "version": "3c6c7ada6061"
 },
 {
  "id": "setduel",
  "name": "High Noon",
  "pvp": true,
  "gripIndex": 54,
  "capacity": 2,
  "items": [
   {
    "right": "diamond_sword",
    "left": "golden_apple"
   },
   {
    "right": "netherite_sword",
    "left": "totem_of_undying"
   }
  ],
  "loadouts": [
   [
    {
     "right": "diamond_sword",
     "left": "golden_apple"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    }
   ],
   [
    {
     "right": "bow",
     "left": "totem_of_undying"
    },
    {
     "right": "crossbow",
     "left": "golden_apple"
    }
   ],
   [
    {
     "right": "iron_sword",
     "left": "golden_apple"
    },
    {
     "right": "ender_pearl",
     "left": "totem_of_undying"
    }
   ]
  ],
  "titles": [
   "Showdown",
   "Draw",
   "Brought a cookie"
  ],
  "file": "scenes/setduel.bin",
  "cover": "scenes/setduel.webp",
  "size": 1566649,
  "version": "6c711db58821"
 },
 {
  "id": "setfish",
  "name": "Biggest Catch",
  "extra": {
   "id": "setfish",
   "caption": "2 reaches over the dock while 1 keeps fishing.",
   "ref": "fall",
   "shot": "scenes/setfish-rest.webp?v=0123c69c5dc9"
  },
  "pvp": false,
  "gripIndex": 55,
  "capacity": 2,
  "items": [
   {
    "right": "fishing_rod"
   },
   {
    "right": "fishing_rod"
   }
  ],
  "loadouts": [
   [
    {
     "right": "fishing_rod"
    },
    {
     "right": "fishing_rod"
    }
   ],
   [
    {
     "right": "pufferfish"
    },
    {
     "right": "fishing_rod"
    }
   ],
   [
    {
     "right": "cod"
    },
    {
     "right": "tropical_fish_bucket"
    }
   ],
   [
    {
     "right": "fishing_rod"
    },
    {}
   ]
  ],
  "titles": [
   "Go fishing",
   "It got away",
   "Fish slap",
   "Almost had it"
  ],
  "file": "scenes/setfish.bin",
  "cover": "scenes/setfish.webp",
  "size": 2963286,
  "version": "37ba9794649e"
 },
 {
  "id": "setsnowball",
  "name": "Friendly Fire",
  "extra": {
   "id": "setsnowball",
   "caption": "1 lands in the snow while 2 has another snowball ready.",
   "ref": "fall",
   "shot": "scenes/setsnowball-rest.webp?v=605843ca6fc9"
  },
  "pvp": false,
  "gripIndex": 56,
  "capacity": 2,
  "items": [
   {
    "right": "snowball"
   },
   {
    "right": "snowball"
   }
  ],
  "loadouts": [
   [
    {
     "right": "snowball"
    },
    {
     "right": "snowball"
    }
   ],
   [
    {
     "right": "snowball"
    },
    {}
   ],
   [
    {},
    {
     "right": "snowball"
    }
   ],
   [
    {},
    {
     "right": "snowball"
    }
   ]
  ],
  "titles": [
   "Snowball pact",
   "Betrayal",
   "Counterattack",
   "Direct hit"
  ],
  "file": "scenes/setsnowball.bin",
  "cover": "scenes/setsnowball.webp",
  "size": 1577332,
  "version": "0c0edf01c12f"
 },
 {
  "id": "setrepeat",
  "name": "My Last Brain Cell",
  "pvp": false,
  "gripIndex": 57,
  "capacity": 2,
  "items": [
   {
    "right": "book"
   },
   {}
  ],
  "loadouts": [
   [
    {
     "right": "book"
    },
    {}
   ],
   [
    {},
    {}
   ],
   [
    {},
    {
     "right": "book"
    }
   ]
  ],
  "titles": [
   "Study the code",
   "Pull the lever",
   "No idea"
  ],
  "file": "scenes/setrepeat.bin",
  "cover": "scenes/setrepeat.webp",
  "size": 1531756,
  "version": "91363df7d483"
 },
 {
  "id": "setportal",
  "name": "After You",
  "pvp": true,
  "gripIndex": 58,
  "capacity": 2,
  "items": [
   {
    "right": "flint_and_steel"
   },
   {}
  ],
  "loadouts": [
   [
    {
     "right": "flint_and_steel"
    },
    {}
   ],
   [
    {},
    {
     "right": "ender_pearl"
    }
   ],
   [
    {
     "right": "ender_pearl"
    },
    {
     "right": "ender_pearl"
    }
   ]
  ],
  "titles": [
   "Polite refusal",
   "Push first",
   "Double back"
  ],
  "file": "scenes/setportal.bin",
  "cover": "scenes/setportal.webp",
  "size": 1566582,
  "version": "e0ccc5d80d02"
 },
 {
  "id": "setchess",
  "name": "Table Flip",
  "pvp": false,
  "gripIndex": 59,
  "capacity": 2,
  "items": [
   {},
   {}
  ],
  "loadouts": [
   [
    {},
    {}
   ],
   [
    {},
    {}
   ],
   [
    {},
    {}
   ]
  ],
  "titles": [
   "Plan the move",
   "Objection",
   "Rage quit"
  ],
  "file": "scenes/setchess.bin",
  "cover": "scenes/setchess.webp",
  "size": 2180962,
  "version": "8bbb9ad445dd"
 },
 {
  "id": "setloot",
  "name": "Finders Keepers",
  "pvp": false,
  "gripIndex": 60,
  "capacity": 2,
  "items": [
   {
    "right": "gold_ingot"
   },
   {
    "right": "torch"
   }
  ],
  "loadouts": [
   [
    {
     "right": "gold_ingot"
    },
    {
     "right": "torch"
    }
   ],
   [
    {
     "right": "emerald"
    },
    {
     "right": "diamond"
    }
   ],
   [
    {
     "right": "diamond_sword"
    },
    {
     "right": "iron_sword"
    }
   ]
  ],
  "titles": [
   "Spot the treasure",
   "Race for it",
   "Fight over it"
  ],
  "file": "scenes/setloot.bin",
  "cover": "scenes/setloot.webp",
  "size": 1630677,
  "version": "fe58ea5e0ca8"
 },
 {
  "id": "setband",
  "name": "Battle of the Bands",
  "pvp": false,
  "gripIndex": 61,
  "capacity": 2,
  "items": [
   {
    "right": "music_disc_cat"
   },
   {
    "right": "music_disc_pigstep"
   }
  ],
  "loadouts": [
   [
    {
     "right": "music_disc_cat"
    },
    {
     "right": "music_disc_pigstep"
    }
   ],
   [
    {},
    {
     "right": "music_disc_cat"
    }
   ],
   [
    {
     "right": "firework_rocket"
    },
    {
     "right": "firework_rocket"
    }
   ]
  ],
  "titles": [
   "Sound check",
   "Solo battle",
   "Encore"
  ],
  "file": "scenes/setband.bin",
  "cover": "scenes/setband.webp",
  "size": 1505197,
  "version": "0a49f243c2fe"
 },
 {
  "id": "settnt",
  "name": "Wrong Wire",
  "pvp": false,
  "gripIndex": 62,
  "capacity": 10,
  "items": [
   {
    "right": "redstone"
   },
   {
    "right": "brush"
   },
   {},
   {
    "right": "gunpowder"
   },
   {
    "right": "book"
   },
   {
    "right": "repeater"
   },
   {},
   {
    "right": "redstone_torch"
   },
   {
    "right": "brush"
   },
   {
    "right": "comparator"
   }
  ],
  "loadouts": [
   [
    {
     "right": "redstone"
    },
    {
     "right": "brush"
    },
    {},
    {
     "right": "gunpowder"
    },
    {
     "right": "book"
    },
    {
     "right": "repeater"
    },
    {},
    {
     "right": "redstone_torch"
    },
    {
     "right": "brush"
    },
    {
     "right": "comparator"
    }
   ],
   [
    {
     "right": "flint_and_steel"
    },
    {},
    {},
    {},
    {},
    {},
    {
     "right": "flint_and_steel"
    },
    {},
    {},
    {}
   ],
   [
    {
     "right": "ender_pearl"
    },
    {},
    {},
    {},
    {
     "right": "totem_of_undying"
    },
    {},
    {},
    {
     "right": "ender_pearl"
    },
    {},
    {}
   ]
  ],
  "titles": [
   "Cut the wire",
   "Wrong answer",
   "Scatter"
  ],
  "file": "scenes/settnt.bin",
  "cover": "scenes/settnt.webp",
  "size": 5211089,
  "version": "43eae9080e63"
 },
 {
  "id": "setfeast",
  "name": "Food Fight",
  "pvp": false,
  "gripIndex": 63,
  "capacity": 10,
  "items": [
   {
    "right": "bread"
   },
   {
    "right": "pumpkin_pie"
   },
   {
    "right": "baked_potato"
   },
   {
    "right": "cookie"
   },
   {
    "right": "beetroot_soup"
   },
   {
    "right": "cooked_chicken"
   },
   {
    "right": "cooked_cod"
   },
   {
    "right": "rabbit_stew"
   },
   {
    "right": "sweet_berries"
   },
   {
    "right": "apple"
   }
  ],
  "loadouts": [
   [
    {
     "right": "bread"
    },
    {
     "right": "pumpkin_pie"
    },
    {
     "right": "baked_potato"
    },
    {
     "right": "cookie"
    },
    {
     "right": "beetroot_soup"
    },
    {
     "right": "cooked_chicken"
    },
    {
     "right": "cooked_cod"
    },
    {
     "right": "rabbit_stew"
    },
    {
     "right": "sweet_berries"
    },
    {
     "right": "apple"
    }
   ],
   [
    {
     "right": "cookie"
    },
    {},
    {},
    {},
    {
     "right": "apple"
    },
    {},
    {
     "right": "cookie"
    },
    {},
    {
     "right": "egg"
    },
    {}
   ],
   [
    {
     "right": "apple"
    },
    {
     "right": "cookie"
    },
    {
     "right": "egg"
    },
    {
     "right": "bread"
    },
    {
     "right": "egg"
    },
    {
     "right": "cooked_beef"
    },
    {
     "right": "cookie"
    },
    {
     "right": "potato"
    },
    {
     "right": "cookie"
    },
    {
     "right": "apple"
    }
   ]
  ],
  "titles": [
   "Dinner bell",
   "First throw",
   "All out war"
  ],
  "file": "scenes/setfeast.bin",
  "cover": "scenes/setfeast.webp",
  "size": 4774213,
  "version": "4b038dd44e93"
 },
 {
  "id": "setdragon",
  "name": "Egg Custody",
  "pvp": true,
  "gripIndex": 64,
  "capacity": 10,
  "items": [
   {
    "right": "netherite_sword"
   },
   {
    "right": "chorus_fruit"
   },
   {
    "right": "ender_pearl"
   },
   {
    "right": "ender_eye"
   },
   {
    "right": "totem_of_undying"
   },
   {
    "right": "bow"
   },
   {
    "right": "experience_bottle"
   },
   {
    "right": "golden_apple"
   },
   {},
   {
    "right": "iron_sword"
   }
  ],
  "loadouts": [
   [
    {
     "right": "netherite_sword"
    },
    {
     "right": "chorus_fruit"
    },
    {
     "right": "ender_pearl"
    },
    {
     "right": "ender_eye"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "bow"
    },
    {
     "right": "experience_bottle"
    },
    {
     "right": "golden_apple"
    },
    {},
    {
     "right": "iron_sword"
    }
   ],
   [
    {},
    {},
    {
     "right": "ender_pearl"
    },
    {},
    {
     "right": "ender_eye"
    },
    {},
    {},
    {},
    {
     "right": "ender_pearl"
    },
    {}
   ],
   [
    {
     "right": "ender_eye"
    },
    {},
    {},
    {
     "right": "netherite_sword"
    },
    {},
    {
     "right": "diamond_sword"
    },
    {},
    {},
    {
     "right": "bow"
    },
    {
     "right": "iron_axe"
    }
   ]
  ],
  "titles": [
   "Protect the egg",
   "Someone touched it",
   "Chase the thief"
  ],
  "file": "scenes/setdragon.bin",
  "cover": "scenes/setdragon.webp",
  "size": 4340213,
  "version": "26e3f91c2cd9"
 },
 {
  "id": "setcourt",
  "name": "Trial by Chicken",
  "pvp": false,
  "gripIndex": 65,
  "capacity": 10,
  "items": [
   {},
   {
    "right": "book"
   },
   {},
   {},
   {
    "right": "book"
   },
   {},
   {},
   {},
   {
    "right": "book"
   },
   {}
  ],
  "loadouts": [
   [
    {},
    {
     "right": "book"
    },
    {},
    {},
    {
     "right": "book"
    },
    {},
    {},
    {},
    {
     "right": "book"
    },
    {}
   ],
   [
    {},
    {
     "right": "book"
    },
    {},
    {},
    {
     "right": "mace"
    },
    {},
    {},
    {
     "right": "book"
    },
    {},
    {}
   ],
   [
    {
     "right": "firework_rocket"
    },
    {},
    {},
    {
     "right": "emerald"
    },
    {
     "right": "emerald"
    },
    {},
    {},
    {},
    {
     "right": "firework_rocket"
    },
    {}
   ]
  ],
  "titles": [
   "All rise",
   "Objection",
   "Acquitted"
  ],
  "file": "scenes/setcourt.bin",
  "cover": "scenes/setcourt.webp",
  "size": 5158350,
  "version": "df8c4e87c3fa"
 },
 {
  "id": "sethoney",
  "name": "Hive Mind",
  "pvp": false,
  "gripIndex": 66,
  "capacity": 10,
  "items": [
   {
    "right": "honeycomb"
   },
   {
    "right": "poppy"
   },
   {},
   {
    "right": "honey_bottle"
   },
   {
    "right": "honey_bottle"
   },
   {
    "right": "honeycomb"
   },
   {
    "right": "poppy"
   },
   {
    "right": "poppy"
   },
   {
    "right": "honey_bottle"
   },
   {}
  ],
  "loadouts": [
   [
    {
     "right": "honeycomb"
    },
    {
     "right": "poppy"
    },
    {},
    {
     "right": "honey_bottle"
    },
    {
     "right": "honey_bottle"
    },
    {
     "right": "honeycomb"
    },
    {
     "right": "poppy"
    },
    {
     "right": "poppy"
    },
    {
     "right": "honey_bottle"
    },
    {}
   ],
   [
    {},
    {},
    {},
    {
     "right": "iron_axe"
    },
    {},
    {
     "right": "honey_bottle"
    },
    {},
    {},
    {},
    {}
   ],
   [
    {
     "right": "poppy"
    },
    {},
    {},
    {},
    {},
    {
     "right": "poppy"
    },
    {},
    {},
    {
     "right": "poppy"
    },
    {}
   ]
  ],
  "titles": [
   "Collect the honey",
   "Who hit the hive",
   "Dive for cover"
  ],
  "file": "scenes/sethoney.bin",
  "cover": "scenes/sethoney.webp",
  "size": 5386966,
  "version": "9f13ed23f9c4"
 },
 {
  "id": "setgoal",
  "name": "Overtime",
  "extra": {
   "id": "setgoal",
   "caption": "3 dives for the slime ball.",
   "ref": "fall",
   "shot": "scenes/setgoal-rest.webp?v=99f409ca4782"
  },
  "pvp": false,
  "gripIndex": 67,
  "capacity": 10,
  "items": [
   {
    "right": "slime_ball"
   },
   {},
   {},
   {},
   {},
   {},
   {},
   {},
   {},
   {}
  ],
  "loadouts": [
   [
    {
     "right": "slime_ball"
    },
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {}
   ],
   [
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {}
   ],
   [
    {
     "right": "slime_ball"
    },
    {
     "right": "firework_rocket"
    },
    {},
    {},
    {
     "right": "firework_rocket"
    },
    {
     "right": "firework_rocket"
    },
    {},
    {},
    {
     "right": "firework_rocket"
    },
    {}
   ],
   [
    {
     "right": "slime_ball"
    },
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {}
   ]
  ],
  "titles": [
   "Kickoff",
   "Save the shot",
   "Victory lap",
   "Full stretch"
  ],
  "file": "scenes/setgoal.bin",
  "cover": "scenes/setgoal.webp",
  "size": 5058170,
  "version": "1d29a40610ee"
 },
 {
  "id": "setspleef",
  "name": "Last Block Standing",
  "pvp": false,
  "gripIndex": 68,
  "capacity": 10,
  "items": [
   {
    "right": "diamond_shovel"
   },
   {
    "right": "diamond_shovel"
   },
   {},
   {
    "right": "diamond_shovel"
   },
   {
    "right": "diamond_shovel"
   },
   {},
   {
    "right": "diamond_shovel"
   },
   {
    "right": "diamond_shovel"
   },
   {},
   {
    "right": "diamond_shovel"
   }
  ],
  "loadouts": [
   [
    {
     "right": "diamond_shovel"
    },
    {
     "right": "diamond_shovel"
    },
    {},
    {
     "right": "diamond_shovel"
    },
    {
     "right": "diamond_shovel"
    },
    {},
    {
     "right": "diamond_shovel"
    },
    {
     "right": "diamond_shovel"
    },
    {},
    {
     "right": "diamond_shovel"
    }
   ],
   [
    {
     "right": "diamond_shovel"
    },
    {},
    {
     "right": "diamond_shovel"
    },
    {},
    {
     "right": "diamond_shovel"
    },
    {
     "right": "diamond_shovel"
    },
    {
     "right": "diamond_shovel"
    },
    {},
    {
     "right": "diamond_shovel"
    },
    {}
   ],
   [
    {
     "right": "diamond_shovel"
    },
    {},
    {},
    {},
    {},
    {
     "right": "diamond_shovel"
    },
    {},
    {},
    {},
    {
     "right": "diamond_shovel"
    }
   ]
  ],
  "titles": [
   "Dig in",
   "Betray the team",
   "Last jump"
  ],
  "file": "scenes/setspleef.bin",
  "cover": "scenes/setspleef.webp",
  "size": 4066903,
  "version": "d596fe4f5bf7"
 },
 {
  "id": "setraid",
  "name": "Village Alarm",
  "pvp": true,
  "gripIndex": 69,
  "capacity": 10,
  "items": [
   {
    "right": "iron_axe"
   },
   {
    "right": "bow"
   },
   {
    "right": "compass_16"
   },
   {
    "right": "iron_sword"
   },
   {
    "right": "crossbow"
   },
   {
    "right": "golden_apple"
   },
   {
    "right": "ender_pearl"
   },
   {
    "right": "bow"
   },
   {
    "right": "totem_of_undying"
   },
   {
    "right": "netherite_sword"
   }
  ],
  "loadouts": [
   [
    {
     "right": "iron_axe"
    },
    {
     "right": "bow"
    },
    {
     "right": "compass_16"
    },
    {
     "right": "iron_sword"
    },
    {
     "right": "crossbow"
    },
    {
     "right": "golden_apple"
    },
    {
     "right": "ender_pearl"
    },
    {
     "right": "bow"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "netherite_sword"
    }
   ],
   [
    {
     "right": "bow"
    },
    {
     "right": "diamond_sword"
    },
    {
     "right": "crossbow"
    },
    {
     "right": "iron_sword"
    },
    {
     "right": "stone_sword"
    },
    {
     "right": "golden_sword"
    },
    {
     "right": "mace"
    },
    {
     "right": "iron_axe"
    },
    {},
    {
     "right": "iron_sword"
    }
   ],
   [
    {
     "right": "emerald"
    },
    {},
    {
     "right": "emerald"
    },
    {},
    {
     "right": "emerald"
    },
    {
     "right": "totem_of_undying"
    },
    {},
    {
     "right": "emerald"
    },
    {},
    {
     "right": "emerald"
    }
   ]
  ],
  "titles": [
   "Ring the bell",
   "Defend the gate",
   "Hero of the village"
  ],
  "file": "scenes/setraid.bin",
  "cover": "scenes/setraid.webp",
  "size": 4559743,
  "version": "e858ce5db559"
 },
 {
  "id": "setpig",
  "name": "Pig Pit Crew",
  "extra": {
   "id": "setpig",
   "caption": "3 dives across the finish line.",
   "ref": "fall",
   "shot": "scenes/setpig-rest.webp?v=add90d240e90"
  },
  "pvp": false,
  "gripIndex": 70,
  "capacity": 10,
  "items": [
   {
    "right": "carrot_on_a_stick"
   },
   {
    "right": "lead"
   },
   {},
   {
    "right": "carrot"
   },
   {},
   {
    "right": "carrot_on_a_stick"
   },
   {},
   {
    "right": "lead"
   },
   {
    "right": "carrot"
   },
   {
    "right": "carrot"
   }
  ],
  "loadouts": [
   [
    {
     "right": "carrot_on_a_stick"
    },
    {
     "right": "lead"
    },
    {},
    {
     "right": "carrot"
    },
    {},
    {
     "right": "carrot_on_a_stick"
    },
    {},
    {
     "right": "lead"
    },
    {
     "right": "carrot"
    },
    {
     "right": "carrot"
    }
   ],
   [
    {
     "right": "carrot_on_a_stick"
    },
    {
     "right": "carrot_on_a_stick"
    },
    {},
    {},
    {
     "right": "lead"
    },
    {},
    {
     "right": "carrot"
    },
    {},
    {},
    {
     "right": "lead"
    }
   ],
   [
    {
     "right": "firework_rocket"
    },
    {},
    {},
    {
     "right": "carrot"
    },
    {},
    {},
    {
     "right": "firework_rocket"
    },
    {},
    {},
    {
     "right": "carrot"
    }
   ],
   [
    {
     "right": "carrot_on_a_stick"
    },
    {
     "right": "lead"
    },
    {},
    {
     "right": "carrot"
    },
    {},
    {
     "right": "carrot_on_a_stick"
    },
    {},
    {
     "right": "lead"
    },
    {
     "right": "carrot"
    },
    {
     "right": "carrot"
    }
   ]
  ],
  "titles": [
   "Ready to race",
   "Pig on the loose",
   "Photo finish",
   "Photo finish"
  ],
  "file": "scenes/setpig.bin",
  "cover": "scenes/setpig.webp",
  "size": 5404382,
  "version": "960b44affd89"
 },
 {
  "id": "setheist",
  "name": "Vault Alarm",
  "pvp": false,
  "gripIndex": 71,
  "capacity": 10,
  "items": [
   {
    "right": "brush"
   },
   {
    "right": "gold_ingot"
   },
   {
    "right": "diamond"
   },
   {},
   {
    "right": "iron_pickaxe"
   },
   {},
   {
    "right": "iron_ingot"
   },
   {
    "right": "emerald"
   },
   {
    "right": "flint_and_steel"
   },
   {
    "right": "gold_ingot"
   }
  ],
  "loadouts": [
   [
    {
     "right": "brush"
    },
    {
     "right": "gold_ingot"
    },
    {
     "right": "diamond"
    },
    {},
    {
     "right": "iron_pickaxe"
    },
    {},
    {
     "right": "iron_ingot"
    },
    {
     "right": "emerald"
    },
    {
     "right": "flint_and_steel"
    },
    {
     "right": "gold_ingot"
    }
   ],
   [
    {},
    {},
    {
     "right": "diamond"
    },
    {},
    {},
    {
     "right": "emerald"
    },
    {},
    {
     "right": "golden_carrot"
    },
    {},
    {
     "right": "diamond"
    }
   ],
   [
    {
     "right": "diamond"
    },
    {
     "right": "diamond"
    },
    {},
    {},
    {
     "right": "emerald"
    },
    {},
    {},
    {
     "right": "diamond"
    },
    {},
    {
     "right": "emerald"
    }
   ]
  ],
  "titles": [
   "Crack the vault",
   "Caught red handed",
   "Escape with the loot"
  ],
  "file": "scenes/setheist.bin",
  "cover": "scenes/setheist.webp",
  "size": 4797851,
  "version": "b90ec79c9c7d"
 },
 {
  "id": "setsteps",
  "name": "Spawn Steps",
  "extra": {
   "id": "setsteps",
   "caption": "1 and 3 stretch out at the foot of the steps.",
   "ref": "group",
   "shot": "scenes/setsteps-rest.webp?v=05890c3b7005"
  },
  "pvp": true,
  "gripIndex": 72,
  "capacity": 20,
  "items": [
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "netherite_sword"
   },
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "ender_pearl",
    "left": "totem_of_undying"
   },
   {
    "right": "golden_apple"
   },
   {
    "right": "netherite_pickaxe",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "totem_of_undying"
   },
   {
    "right": "experience_bottle",
    "left": "totem_of_undying"
   },
   {
    "right": "netherite_sword",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal"
   },
   {
    "right": "netherite_sword",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "ender_pearl"
   },
   {
    "right": "golden_apple",
    "left": "totem_of_undying"
   },
   {
    "right": "netherite_pickaxe",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal"
   },
   {
    "right": "totem_of_undying"
   },
   {
    "right": "experience_bottle",
    "left": "totem_of_undying"
   },
   {
    "right": "netherite_sword"
   }
  ],
  "loadouts": [
   [
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword"
    }
   ],
   [
    {
     "right": "ender_pearl",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    }
   ],
   [
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "ender_pearl",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe"
    }
   ],
   [
    {},
    {
     "right": "netherite_sword"
    },
    {},
    {
     "right": "ender_pearl",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword"
    }
   ]
  ],
  "titles": [
   "Server photo",
   "Totem flex",
   "Everyone jump",
   "Make some room"
  ],
  "file": "scenes/setsteps.bin",
  "cover": "scenes/setsteps.webp",
  "size": 8775542,
  "version": "a72e1bd0d0c9"
 },
 {
  "id": "setcitadel",
  "name": "After the Raid",
  "pvp": true,
  "gripIndex": 73,
  "capacity": 20,
  "items": [
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "netherite_sword"
   },
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "ender_pearl",
    "left": "totem_of_undying"
   },
   {
    "right": "golden_apple"
   },
   {
    "right": "netherite_pickaxe",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "totem_of_undying"
   },
   {
    "right": "experience_bottle",
    "left": "totem_of_undying"
   },
   {
    "right": "netherite_sword",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal"
   },
   {
    "right": "netherite_sword",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "ender_pearl"
   },
   {
    "right": "golden_apple",
    "left": "totem_of_undying"
   },
   {
    "right": "netherite_pickaxe",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal"
   },
   {
    "right": "totem_of_undying"
   },
   {
    "right": "experience_bottle",
    "left": "totem_of_undying"
   },
   {
    "right": "netherite_sword"
   }
  ],
  "loadouts": [
   [
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword"
    }
   ],
   [
    {
     "right": "ender_pearl",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    }
   ],
   [
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "ender_pearl",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe"
    }
   ]
  ],
  "titles": [
   "Last survivors",
   "Defend the wall",
   "Celebrate"
  ],
  "file": "scenes/setcitadel.bin",
  "cover": "scenes/setcitadel.webp",
  "size": 7172475,
  "version": "59352a370489"
 },
 {
  "id": "sethall",
  "name": "Roll Call",
  "pvp": true,
  "gripIndex": 74,
  "capacity": 20,
  "items": [
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "netherite_sword"
   },
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "ender_pearl",
    "left": "totem_of_undying"
   },
   {
    "right": "golden_apple"
   },
   {
    "right": "netherite_pickaxe",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "totem_of_undying"
   },
   {
    "right": "experience_bottle",
    "left": "totem_of_undying"
   },
   {
    "right": "netherite_sword",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal"
   },
   {
    "right": "netherite_sword",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "ender_pearl"
   },
   {
    "right": "golden_apple",
    "left": "totem_of_undying"
   },
   {
    "right": "netherite_pickaxe",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal"
   },
   {
    "right": "totem_of_undying"
   },
   {
    "right": "experience_bottle",
    "left": "totem_of_undying"
   },
   {
    "right": "netherite_sword"
   }
  ],
  "loadouts": [
   [
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword"
    }
   ],
   [
    {
     "right": "ender_pearl",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    }
   ],
   [
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal"
    },
    {
     "right": "ender_pearl",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe"
    }
   ]
  ],
  "titles": [
   "Guild portrait",
   "Choose sides",
   "Break formation"
  ],
  "file": "scenes/sethall.bin",
  "cover": "scenes/sethall.webp",
  "size": 7517413,
  "version": "56505a7e8355"
 },
 {
  "id": "setomega",
  "name": "Omega Rising",
  "extra": {
   "id": "setomega",
   "caption": "14, 16, 18 and 20 lie on their stomachs on the obsidian.",
   "ref": "group",
   "shot": "scenes/setomega-rest.webp?v=c313bb429b85"
  },
  "pvp": true,
  "gripIndex": 75,
  "capacity": 20,
  "items": [
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "netherite_sword",
    "left": "totem_of_undying"
   },
   {
    "right": "ender_pearl",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "golden_apple",
    "left": "totem_of_undying"
   },
   {
    "right": "netherite_pickaxe",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "experience_bottle",
    "left": "totem_of_undying"
   },
   {
    "right": "netherite_sword",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "netherite_sword",
    "left": "totem_of_undying"
   },
   {
    "right": "ender_pearl",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "golden_apple",
    "left": "totem_of_undying"
   },
   {
    "right": "netherite_pickaxe",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   },
   {
    "right": "experience_bottle",
    "left": "totem_of_undying"
   },
   {
    "right": "netherite_sword",
    "left": "totem_of_undying"
   },
   {
    "right": "end_crystal",
    "left": "totem_of_undying"
   }
  ],
  "loadouts": [
   [
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    }
   ],
   [
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {},
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {},
    {
     "right": "totem_of_undying"
    },
    {},
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {}
   ],
   [
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    }
   ],
   [
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_pickaxe",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "experience_bottle",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {
     "right": "ender_pearl",
     "left": "totem_of_undying"
    },
    {},
    {
     "right": "golden_apple",
     "left": "totem_of_undying"
    },
    {},
    {
     "right": "end_crystal",
     "left": "totem_of_undying"
    },
    {},
    {
     "right": "netherite_sword",
     "left": "totem_of_undying"
    },
    {}
   ]
  ],
  "titles": [
   "The last ones left",
   "Victory nap",
   "Flight mode",
   "Front row legends"
  ],
  "file": "scenes/setomega.bin",
  "cover": "scenes/setomega.webp",
  "size": 8741034,
  "version": "a4692f89901b"
 },
 {
  "id": "setpodcast",
  "name": "On Air",
  "pvp": false,
  "gripIndex": 76,
  "capacity": 2,
  "items": [
   {},
   {
    "right": "paper"
   }
  ],
  "loadouts": [
   [
    {},
    {
     "right": "paper"
    }
   ],
   [
    {
     "right": "writable_book"
    },
    {
     "right": "book"
    }
   ],
   [
    {
     "right": "feather"
    },
    {}
   ]
  ],
  "titles": [
   "Tell the story",
   "That’s a hot take",
   "Sign off"
  ],
  "file": "scenes/setpodcast.bin",
  "cover": "scenes/setpodcast.webp",
  "size": 1351256,
  "version": "8f72185c153a"
 },
 {
  "id": "setarcade",
  "name": "Insert Coin",
  "pvp": false,
  "gripIndex": 77,
  "capacity": 2,
  "items": [
   {
    "right": "golden_apple"
   },
   {
    "right": "emerald"
   }
  ],
  "loadouts": [
   [
    {
     "right": "golden_apple"
    },
    {
     "right": "emerald"
    }
   ],
   [
    {
     "right": "diamond"
    },
    {}
   ],
   [
    {},
    {
     "right": "emerald"
    }
   ]
  ],
  "titles": [
   "High score",
   "Rematch",
   "Out of tokens"
  ],
  "file": "scenes/setarcade.bin",
  "cover": "scenes/setarcade.webp",
  "size": 1440779,
  "version": "d640c55e3677"
 },
 {
  "id": "setmix",
  "name": "One More Track",
  "pvp": false,
  "gripIndex": 78,
  "capacity": 1,
  "items": [
   {
    "right": "music_disc_cat"
   }
  ],
  "loadouts": [
   [
    {
     "right": "music_disc_cat"
    }
   ],
   [
    {
     "right": "music_disc_otherside"
    }
   ],
   [
    {
     "right": "music_disc_cat"
    }
   ]
  ],
  "titles": [
   "Cue the record",
   "Drop the beat",
   "Above the decks"
  ],
  "file": "scenes/setmix.bin",
  "cover": "scenes/setmix.webp",
  "size": 2592978,
  "version": "aad43e1d2cf1"
 },
 {
  "id": "setbrew",
  "name": "Double Shot",
  "pvp": false,
  "gripIndex": 79,
  "capacity": 1,
  "items": [
   {}
  ],
  "loadouts": [
   [
    {}
   ],
   [
    {}
   ],
   [
    {}
   ]
  ],
  "titles": [
   "Freshly brewed",
   "Pouring the order",
   "Order up"
  ],
  "file": "scenes/setbrew.bin",
  "cover": "scenes/setbrew.webp",
  "size": 3407212,
  "version": "95cef33a1af9"
 },
 {
  "id": "setstage",
  "name": "Sold Out",
  "pvp": false,
  "gripIndex": 80,
  "capacity": 10,
  "items": [
   {
    "right": "music_disc_13"
   },
   {},
   {
    "right": "firework_rocket"
   },
   {},
   {
    "right": "firework_rocket"
   },
   {
    "right": "music_disc_cat"
   },
   {},
   {
    "right": "glow_berries"
   },
   {
    "right": "music_disc_cat"
   },
   {
    "right": "music_disc_otherside"
   }
  ],
  "loadouts": [
   [
    {
     "right": "music_disc_13"
    },
    {},
    {
     "right": "firework_rocket"
    },
    {},
    {
     "right": "firework_rocket"
    },
    {
     "right": "music_disc_cat"
    },
    {},
    {
     "right": "glow_berries"
    },
    {
     "right": "music_disc_cat"
    },
    {
     "right": "music_disc_otherside"
    }
   ],
   [
    {},
    {},
    {
     "right": "firework_rocket"
    },
    {},
    {
     "right": "music_disc_cat"
    },
    {},
    {},
    {
     "right": "firework_rocket"
    },
    {},
    {}
   ],
   [
    {
     "right": "firework_rocket"
    },
    {},
    {},
    {
     "right": "firework_rocket"
    },
    {},
    {},
    {
     "right": "firework_rocket"
    },
    {},
    {
     "right": "firework_rocket"
    },
    {}
   ]
  ],
  "titles": [
   "Sound check",
   "Guitar solo",
   "Encore"
  ],
  "file": "scenes/setstage.bin",
  "cover": "scenes/setstage.webp",
  "size": 4304640,
  "version": "9b72e0dbf408"
 },
 {
  "id": "setphoto",
  "name": "Ten Second Timer",
  "pvp": false,
  "gripIndex": 81,
  "capacity": 10,
  "items": [
   {
    "right": "clock_00"
   },
   {
    "right": "poppy"
   },
   {},
   {
    "right": "cookie"
   },
   {},
   {},
   {
    "right": "poppy"
   },
   {},
   {
    "right": "poppy"
   },
   {}
  ],
  "loadouts": [
   [
    {
     "right": "clock_00"
    },
    {
     "right": "poppy"
    },
    {},
    {
     "right": "cookie"
    },
    {},
    {},
    {
     "right": "poppy"
    },
    {},
    {
     "right": "poppy"
    },
    {}
   ],
   [
    {},
    {},
    {},
    {
     "right": "apple"
    },
    {},
    {},
    {},
    {
     "right": "cookie"
    },
    {},
    {
     "right": "firework_rocket"
    }
   ],
   [
    {},
    {},
    {
     "right": "firework_rocket"
    },
    {},
    {},
    {
     "right": "poppy"
    },
    {},
    {},
    {},
    {
     "right": "firework_rocket"
    }
   ]
  ],
  "titles": [
   "Everyone smile",
   "Someone blinked",
   "Run for it"
  ],
  "file": "scenes/setphoto.bin",
  "cover": "scenes/setphoto.webp",
  "size": 4642535,
  "version": "9c200876223a"
 },
 {
  "id": "setwool",
  "name": "Who Built This",
  "pvp": false,
  "gripIndex": 82,
  "capacity": 10,
  "items": [
   {
    "right": "redstone"
   },
   {
    "right": "wheat"
   },
   {},
   {},
   {
    "right": "repeater"
   },
   {},
   {},
   {
    "right": "wheat"
   },
   {
    "right": "lead"
   },
   {
    "right": "redstone_torch"
   }
  ],
  "loadouts": [
   [
    {
     "right": "redstone"
    },
    {
     "right": "wheat"
    },
    {},
    {},
    {
     "right": "repeater"
    },
    {},
    {},
    {
     "right": "wheat"
    },
    {
     "right": "lead"
    },
    {
     "right": "redstone_torch"
    }
   ],
   [
    {
     "right": "comparator"
    },
    {},
    {
     "right": "diamond_shovel"
    },
    {},
    {
     "right": "wheat"
    },
    {},
    {
     "right": "redstone"
    },
    {},
    {},
    {}
   ],
   [
    {
     "right": "redstone_torch"
    },
    {},
    {
     "right": "lead"
    },
    {},
    {},
    {},
    {},
    {},
    {
     "right": "wheat"
    },
    {}
   ]
  ],
  "titles": [
   "Caught in the act",
   "Turn it off",
   "Nobody saw a thing"
  ],
  "file": "scenes/setwool.bin",
  "cover": "scenes/setwool.webp",
  "size": 5236916,
  "version": "6bda1d9d9744"
 },
 {
  "id": "settiny",
  "name": "Is That a Creeper",
  "pvp": false,
  "gripIndex": 83,
  "capacity": 10,
  "items": [
   {},
   {
    "right": "poppy"
   },
   {},
   {},
   {
    "right": "spyglass"
   },
   {},
   {},
   {},
   {},
   {
    "right": "torch"
   }
  ],
  "loadouts": [
   [
    {},
    {
     "right": "poppy"
    },
    {},
    {},
    {
     "right": "spyglass"
    },
    {},
    {},
    {},
    {},
    {
     "right": "torch"
    }
   ],
   [
    {},
    {},
    {},
    {
     "right": "poppy"
    },
    {},
    {},
    {},
    {},
    {
     "right": "torch"
    },
    {}
   ],
   [
    {},
    {},
    {},
    {},
    {
     "right": "cookie"
    },
    {},
    {},
    {},
    {
     "right": "poppy"
    },
    {}
   ]
  ],
  "titles": [
   "Is it real",
   "Up close",
   "It hissed"
  ],
  "file": "scenes/settiny.bin",
  "cover": "scenes/settiny.webp",
  "size": 5183226,
  "version": "35bf26db48cd"
 },
 {
  "id": "setdinner",
  "name": "Table for Two",
  "pvp": false,
  "gripIndex": 84,
  "capacity": 2,
  "items": [
   {},
   {}
  ],
  "loadouts": [
   [
    {},
    {}
   ],
   [
    {
     "right": "honey_bottle"
    },
    {}
   ],
   [
    {},
    {
     "right": "cookie"
    }
   ]
  ],
  "titles": [
   "Candlelight",
   "A toast",
   "The last bite"
  ],
  "file": "scenes/setdinner.bin",
  "cover": "scenes/setdinner.webp",
  "size": 1873714,
  "version": "a9f6aba1b050"
 },
 {
  "id": "setdream",
  "name": "Five More Minutes",
  "pvp": false,
  "gripIndex": 85,
  "capacity": 2,
  "items": [
   {},
   {}
  ],
  "loadouts": [
   [
    {},
    {}
   ],
   [
    {},
    {}
   ],
   [
    {},
    {}
   ]
  ],
  "titles": [
   "Pillow talk",
   "Shoulder to shoulder",
   "Counting stars"
  ],
  "file": "scenes/setdream.bin",
  "cover": "scenes/setdream.webp",
  "size": 1493464,
  "version": "ab7165ce8bca"
 },
 {
  "id": "setapiary",
  "name": "Just One Honeycomb",
  "pvp": false,
  "gripIndex": 86,
  "capacity": 1,
  "items": [
   {
    "right": "honeycomb"
   }
  ],
  "loadouts": [
   [
    {
     "right": "honeycomb"
    }
   ],
   [
    {
     "right": "honey_bottle"
    }
   ],
   [
    {
     "right": "honeycomb"
    }
   ]
  ],
  "titles": [
   "Free honey",
   "They noticed",
   "No refunds"
  ],
  "file": "scenes/setapiary.bin",
  "cover": "scenes/setapiary.webp",
  "size": 4241896,
  "version": "aef9ae0b784b"
 },
 {
  "id": "setflock",
  "name": "Chicken Magnet",
  "pvp": false,
  "gripIndex": 87,
  "capacity": 1,
  "items": [
   {
    "right": "wheat_seeds"
   }
  ],
  "loadouts": [
   [
    {
     "right": "wheat_seeds"
    }
   ],
   [
    {
     "right": "wheat_seeds"
    }
   ],
   [
    {
     "right": "wheat_seeds"
    }
   ]
  ],
  "titles": [
   "Just one seed",
   "The whole flock",
   "Buried in chickens"
  ],
  "file": "scenes/setflock.bin",
  "cover": "scenes/setflock.webp",
  "size": 3661084,
  "version": "602005d62049"
 },
 {
  "id": "setanvils",
  "name": "Anvil Forecast",
  "pvp": false,
  "gripIndex": 88,
  "capacity": 1,
  "items": [
   {
    "right": "iron_ingot"
   }
  ],
  "loadouts": [
   [
    {
     "right": "iron_ingot"
    }
   ],
   [
    {}
   ],
   [
    {}
   ]
  ],
  "titles": [
   "A little to the left",
   "Look up",
   "Close shave"
  ],
  "file": "scenes/setanvils.bin",
  "cover": "scenes/setanvils.webp",
  "size": 2815874,
  "version": "ab1145376ccd"
 }
];
const letters={"0":[5,14,17,25,21,19,17,14,0],"1":[5,4,6,4,4,4,4,31,0],"2":[5,14,17,16,12,2,17,31,0],"3":[5,14,17,16,12,16,17,14,0],"4":[5,24,20,18,17,31,16,16,0],"5":[5,31,1,15,16,16,17,14,0],"6":[5,12,2,1,15,17,17,14,0],"7":[5,31,17,16,8,4,4,4,0],"8":[5,14,17,17,14,17,17,14,0],"9":[5,14,17,17,30,16,8,6,0]," ":[3,0,0,0,0,0,0,0,0],"!":[1,1,1,1,1,1,0,1,0],"\"":[3,5,5,0,0,0,0,0,0],"#":[5,10,10,31,10,31,10,10,0],"$":[5,4,30,1,14,16,15,4,0],"%":[5,17,9,8,4,2,18,17,0],"&":[5,4,10,4,22,13,9,22,0],"'":[1,1,1,0,0,0,0,0,0],"(":[3,4,2,1,1,1,2,4,0],")":[3,1,2,4,4,4,2,1,0],"*":[3,5,2,5,0,0,0,0,0],"+":[5,0,4,4,31,4,4,0,0],",":[1,0,0,0,0,0,0,1,1],"-":[5,0,0,0,31,0,0,0,0],".":[1,0,0,0,0,0,0,1,0],"/":[5,16,8,8,4,2,2,1,0],":":[1,0,0,1,0,0,0,1,0],";":[1,0,0,1,0,0,0,1,1],"\u003c":[4,8,4,2,1,2,4,8,0],"=":[5,0,0,31,0,0,31,0,0],">":[4,1,2,4,8,4,2,1,0],"?":[5,14,17,16,8,4,0,4,0],"@":[6,0,30,33,45,37,61,1,30],"A":[5,14,17,31,17,17,17,17,0],"B":[5,15,17,15,17,17,17,15,0],"C":[5,14,17,1,1,1,17,14,0],"D":[5,15,17,17,17,17,17,15,0],"E":[5,31,1,7,1,1,1,31,0],"F":[5,31,1,7,1,1,1,1,0],"G":[5,30,1,25,17,17,17,14,0],"H":[5,17,17,31,17,17,17,17,0],"I":[3,7,2,2,2,2,2,7,0],"J":[5,16,16,16,16,16,17,14,0],"K":[5,17,9,7,9,17,17,17,0],"L":[5,1,1,1,1,1,1,31,0],"M":[5,17,27,21,17,17,17,17,0],"N":[5,17,19,21,25,17,17,17,0],"O":[5,14,17,17,17,17,17,14,0],"P":[5,15,17,15,1,1,1,1,0],"Q":[5,14,17,17,17,17,9,22,0],"R":[5,15,17,15,17,17,17,17,0],"S":[5,30,1,14,16,16,17,14,0],"T":[5,31,4,4,4,4,4,4,0],"U":[5,17,17,17,17,17,17,14,0],"V":[5,17,17,17,17,10,10,4,0],"W":[5,17,17,17,17,21,27,17,0],"X":[5,17,10,4,10,17,17,17,0],"Y":[5,17,10,4,4,4,4,4,0],"Z":[5,31,16,8,4,2,1,31,0],"[":[3,7,1,1,1,1,1,7,0],"\\":[5,1,2,2,4,8,8,16,0],"]":[3,7,4,4,4,4,4,7,0],"^":[5,4,10,17,0,0,0,0,0],"_":[5,0,0,0,0,0,0,0,31],"`":[2,1,2,0,0,0,0,0,0],"a":[5,0,0,14,16,30,17,30,0],"b":[5,1,1,13,19,17,17,15,0],"c":[5,0,0,14,17,1,17,14,0],"d":[5,16,16,22,25,17,17,30,0],"e":[5,0,0,14,17,31,1,30,0],"f":[4,12,2,15,2,2,2,2,0],"g":[5,0,0,30,17,17,30,16,15],"h":[5,1,1,13,19,17,17,17,0],"i":[1,1,0,1,1,1,1,1,0],"j":[5,16,0,16,16,16,17,17,14],"k":[4,1,1,9,5,3,5,9,0],"l":[2,1,1,1,1,1,1,2,0],"m":[5,0,0,11,21,21,17,17,0],"n":[5,0,0,15,17,17,17,17,0],"o":[5,0,0,14,17,17,17,14,0],"p":[5,0,0,13,19,17,15,1,1],"q":[5,0,0,22,25,17,30,16,16],"r":[5,0,0,13,19,1,1,1,0],"s":[5,0,0,30,1,14,16,15,0],"t":[3,2,2,7,2,2,2,4,0],"u":[5,0,0,17,17,17,17,30,0],"v":[5,0,0,17,17,17,10,4,0],"w":[5,0,0,17,17,21,21,30,0],"x":[5,0,0,17,10,4,10,17,0],"y":[5,0,0,17,17,17,30,16,15],"z":[5,0,0,31,8,4,2,31,0],"{":[3,4,2,2,1,2,2,4,0],"|":[1,1,1,1,1,1,1,1,0],"}":[3,1,2,2,4,2,2,1,0],"~":[6,38,25,0,0,0,0,0,0]}, $=id=>document.getElementById(id);
const blank=(off=false)=>({skin:null,arm:'classic',name:'',tag:'',off});
const people=Array.from({length:20},()=>blank());
let now=null,sceneIndex=-1,hitmap,hot=-1,slotIndex=0,seq=0;
let layouts=null,take='group';
const poseHistory=new Map();
// A scene uses a view of the saved roster. Changing the size never
// truncates the roster or changes a player's saved gear and name.
const lineup={1:[0],2:[0,1],10:Array.from({length:10},(_,i)=>i),20:people.map((_,i)=>i)};
const lastScene=new Map(),presetItems=$('presetItems');
const sceneCapacity=s=>s?.capacity===20?20:s?.capacity<=2?s.capacity:10;
function slots(){
 const size=layouts?.group.players.length||10;
 return seating.get(sceneIndex)||lineup[size]||Array.from({length:size},(_,i)=>i)
}
const takeIndex=()=>({group:0,reaction:1,camera:2,rest:3})[take];
function sceneKit(){
 const scene=pack[sceneIndex];
 return scene?.loadouts?.[takeIndex()]??scene?.items
}
const castHere=()=>slots().map(i=>people[i]);
const sceneKey=()=>pack[sceneIndex].cue||pack[sceneIndex].id;
const canShowHud=()=>pack[sceneIndex].pvp&&!['setomega','arena'].includes(sceneKey());
function syncLineup(){
 $('hudLabel').hidden=!canShowHud();
 const order=slots();
 $('many').hidden=order.length===1;
 $('clear').textContent=order.length>=10?'Clear skins':order.length===2?'Clear both':'Clear skin';
 $('restoreAll').textContent=order.length>=10?'Restore all players':'Restore';
 $('comicLabel').hidden=false;
 $('pvpStrip').hidden=!pack[sceneIndex].pvp;
 const items=sceneKit();
 $('presetLabel').hidden=!hasCostume()&&!items?.some(eq=>eq.left||eq.right)
}
function outfitFor(p,outfit){
 const items=sceneKit()?.[p.spot];
 const hand=key=>outfit[key]==='none'?'':outfit[key]||(presetItems.checked&&items?.[key])||'';
 const eq={...outfit,left:hand('left'),right:hand('right')};
 if(pack[sceneIndex].pvp&&$('crystalKit').checked&&!kit.pieces.some(slot=>outfit[slot])){
  for(const slot of kit.pieces)eq[slot]=sceneKey()==='arena'?(p.spot%2?'iron':'diamond'):p.spot%4===2?'diamond':'netherite';
  if(!eq.trim){eq.trim=['sentry','silence','ward','spire'][p.spot%4];eq.inlay=['redstone','diamond','gold','amethyst'][p.spot%4]}
 }
 return eq
}
function cleanInput(field){
 field.autocomplete='off';field.spellcheck=false;
 for(const a of ['data-1p-ignore','data-lpignore','data-bwignore','data-protonpass-ignore'])field.setAttribute(a,'true');
 field.dataset.formType='other'
}
function presentStage(){
 const stage=$('stage');
 stage.focus({preventScroll:true});
 stage.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'})
}
const rail=$('themes');
const controls=document.createElement('div');
controls.className='railBar';
controls.innerHTML='<div role="group" class="sizes" aria-label="Players in scene"><button type="button" data-size="1">Solo</button><button type="button" data-size="2">Duo</button><button type="button" data-size="10">Group</button><button type="button" data-size="20">20 players</button></div><div class="railNav"><button type="button" id="railPrev" aria-label="Previous locations">&lsaquo;</button><button type="button" id="railNext" aria-label="Next locations">&rsaquo;</button></div>';
rail.before(controls);
rail.tabIndex=0;rail.setAttribute('aria-label','Locations');rail.setAttribute('role','region');
const sizeButtons=[...controls.querySelectorAll('[data-size]')];
function updateArrows(){
 $('railPrev').disabled=rail.scrollLeft<1;
 $('railNext').disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2
}
function pageLocations(dir){rail.scrollBy({left:dir*rail.clientWidth*.84,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
$('railPrev').onclick=()=>pageLocations(-1);
$('railNext').onclick=()=>pageLocations(1);
rail.addEventListener('scroll',updateArrows,{passive:true});
new ResizeObserver(updateArrows).observe(rail);
rail.addEventListener('wheel',e=>{
 if(e.ctrlKey||e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
 const slide=e.deltaY*(e.deltaMode===1?24:e.deltaMode===2?rail.clientWidth:1);
 if(slide<0&&rail.scrollLeft>0||slide>0&&rail.scrollLeft+rail.clientWidth<rail.scrollWidth-1){e.preventDefault();rail.scrollLeft+=slide}
},{passive:false});
rail.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 const visible=[...rail.querySelectorAll('button:not([hidden])')];
 let at=visible.indexOf(e.target);
 at=e.key==='Home'?0:e.key==='End'?visible.length-1:at+(e.key==='ArrowLeft'?-1:1);
 visible[Math.max(0,Math.min(visible.length-1,at))]?.focus();
 e.preventDefault()
};
function showRail(i){
 const count=sceneCapacity(pack[i]);
 for(const b of sizeButtons)b.setAttribute('aria-pressed',Number(b.dataset.size)===count);
 [...rail.children].forEach((b,j)=>{b.hidden=sceneCapacity(pack[j])!==count});
 const item=rail.children[i];
 if(!item)return;
 const r=rail.getBoundingClientRect(),a=item.getBoundingClientRect();
 if(a.right>r.right-3||a.left<r.left+3)rail.scrollLeft+=a.left-r.left-(r.width-a.width)/2;
 updateArrows()
}
for(const b of sizeButtons)b.onclick=()=>{
 const count=Number(b.dataset.size),index=lastScene.get(count)??pack.findIndex(x=>sceneCapacity(x)===count);
 if(index>=0){showRail(index);switchScene(index)}
};
presetItems.onchange=refresh;

// The menu is attached to the pose. Its value always refers to a saved
// player, including their name tag, model, armor and hand settings.
const seating=new Map();

// Portable template files contain only the set, lights, poses and scene items.
// Never serialize viewer state, saved names or textures from the roster.
const fileBar=document.createElement('div');
fileBar.className='templateFiles';
fileBar.innerHTML='<button class="btn" id="importScene">Import scene</button><button class="btn" id="exportScene">Export scene</button><button class="smallbtn" id="openFolder">Import folder</button><input id="sceneFile" type="file" accept=".blockparty,.bin" hidden><input id="sceneFolder" type="file" webkitdirectory multiple hidden><small role="status" id="sceneNote">Share a template without player skins.</small>';
rail.after(fileBar);
const note=$('sceneNote');
function checkScene(ok){if(!ok)throw Error('Choose a valid Block Party file or a compatible 4K novaskin folder.')}
async function bounded(stream,limit){
 const reader=stream.getReader(),chunks=[];
 let total=0;
 while(true){
  const {done,value}=await reader.read();if(done)break;
  total+=value.byteLength;
  if(total>limit){await reader.cancel();throw Error('Scene exceeds the size limit.')}
  chunks.push(value)
 }
 return new Blob(chunks)
}
function portableLayout(s){
 if(!s)return;
 const {background,players,positions,mesh}=s.manifest;
 const files=Object.create(null);
 for(const f of [background,mesh.file,positions.file,...players.flatMap(p=>[p.atlas,p.shadow])]){
  if(Object.hasOwn(s.files,f))files[f]=s.files[f]
 }
 return {name:s.name,files,manifest:{background,mesh:{file:mesh.file,welded:mesh.welded},positions:{file:positions.file},players},rig:s.rig,setDepth:s.setDepth,hulls:s.hulls}
}
$('exportScene').onclick=async()=>{
 if(!now||!$('wait').hidden)return;
 const entry=pack[sceneIndex];
 $('exportScene').disabled=true;note.textContent='Packing template…';
 try{
  const s=await loadSceneData(entry);
  const data=portableEntry(entry,s);
  const body=new Blob([JSON.stringify(data)]).stream().pipeThrough(new CompressionStream('gzip'));
  const link=document.createElement('a');
  link.href=URL.createObjectURL(await new Response(body).blob());
  link.download=(sceneHash({name:entry.name}).slice(1)||'scene')+'.blockparty';link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),45000);
  note.textContent='Saved the template without player data.'
 }catch{note.textContent='Couldn’t export this scene. Try reopening it.'}
 finally{$('exportScene').disabled=false}
};
function sceneParts(m){
 const n=m.players?.length;
 checkScene(Array.isArray(m.players)&&n>=1&&n<=20&&Number.isInteger(m.mesh?.welded)&&m.mesh.welded>0&&m.mesh.welded<=150000);
 checkScene(new Set(m.players.map(p=>p.label)).size===n);
 for(const p of m.players){
  checkScene(/^player([1-9]|1[0-9]|20)$/.test(p.label)&&Number(p.label.slice(6))<=n&&Array.isArray(p.parts)&&p.parts.length<=32);
  checkScene(['hat','body'].every(key=>p.parts.some(q=>q.label===key)));
 }
 const names=[m.background,m.mesh.file,m.positions.file,...m.players.flatMap(p=>[p.atlas,p.shadow])];
 checkScene(names.every(f=>typeof f==='string'&&/^[\w .-]+\.(png|webp|bin)$/i.test(f)));
 return names
}
async function folderScene(files){
 const manifests=files.filter(f=>f.name==='manifest.json');
 checkScene(manifests.length===1&&manifests[0].size<=512000);
 const meta=manifests[0],folder=meta.webkitRelativePath.slice(0,-meta.name.length);
 const m=JSON.parse(await meta.text());
 checkScene(m.resolution?.join()==='3840,2160'&&m.mesh.format==='NSKM2'&&m.positions.format==='NSKA3'&&m.positions.keys===1);
 const assets=Object.create(null);let total=0;
 for(const name of sceneParts(m)){
  const f=files.find(f=>f.webkitRelativePath===folder+name);
  checkScene(f&&(total+=f.size)<16000000);
  const b=new Uint8Array(await f.arrayBuffer());
  let text='';for(let i=0;i<b.length;i+=16384)text+=String.fromCharCode(...b.subarray(i,i+16384));
  assets[name]=btoa(text)
 }
 return {name:m.name||folder.split('/')[0]||'Imported scene',manifest:m,files:assets}
}
function dimensions(b64){
 // Accept only the PNG and WebP raster formats used in Blender exports.
 const header=new DataView(bytes(b64.slice(0,64)).buffer);
 if(header.getUint32(0)===0x89504e47&&header.getUint32(12)===0x49484452)return [header.getUint32(16),header.getUint32(20)];
 checkScene(header.getUint32(0)===0x52494646&&header.getUint32(8)===0x57454250);
 switch(header.getUint32(12)){
  case 0x56503820:return [header.getUint16(26,true)&16383,header.getUint16(28,true)&16383];
  case 0x5650384c:{const q=header.getUint32(21,true);return [1+(q&16383),1+((q>>>14)&16383)]}
  case 0x56503858:checkScene(!(header.getUint8(20)&2));return [1+(header.getUint32(24,true)&0xffffff),1+(header.getUint32(27,true)&0xffffff)];
  default:checkScene(false)
 }
}
function validateLayout(s,n,base){
 checkScene(s.manifest.players.length===n);
 const files={...base,...s.files},m=s.manifest;
 for(const f of sceneParts(m))checkScene(Object.hasOwn(files,f)&&typeof files[f]==='string');
 checkScene(dimensions(files[m.background]).join()==='3840,2160');
 const header=f=>new DataView(bytes(files[f].slice(0,64)).buffer);
 const mesh=header(m.mesh.file),pos=header(m.positions.file);
 checkScene(mesh.getUint32(0)===0x4e534b4d&&mesh.getUint32(4,true)===2&&mesh.getUint32(8,true)===m.mesh.welded);
 checkScene(pos.getUint32(0)===0x4e534b41&&pos.getUint32(4,true)===3&&pos.getUint32(12,true)===1&&pos.getFloat32(16,true)>=1);
 const count=mesh.getUint32(16,true);checkScene(count<=220000);
 for(const p of m.players){
  let used=0;
  for(const part of p.parts){
   const [lo,hi]=part.tri_range;
   checkScene(Number.isInteger(lo)&&Number.isInteger(hi)&&lo>=0&&lo<=hi&&hi<=count&&(used+=hi-lo)<=count)
  }
  for(const f of [p.atlas,p.shadow]){
   const [w,h]=dimensions(files[f]);
   checkScene(f===p.atlas?w===h&&w>=64&&w<=1024:w<=1920&&h<=1080&&w*9===h*16)
  }
 }
 if(s.rig){
  const rig=s.rig;
  checkScene(Number.isFinite(rig.focal)&&rig.focal>0&&rig.focal<50000&&rig.frames.length===n&&Array.isArray(rig.frames));
  for(const frame of rig.frames)for(const key of ['Body','Head','Leg.L','Leg.R','Arm.R','Arm.L','Arm.Ls','Arm.Rs']){
   const axes=frame[key];
   checkScene(Array.isArray(axes)&&axes.length===4&&axes.every(v=>Array.isArray(v)&&v.length===3&&v.every(x=>Number.isFinite(x)&&Math.abs(x)<1000))&&axes[0][2]>0)
  }
  if(rig.wings)checkScene(Array.isArray(rig.wings)&&rig.wings.length<=24&&rig.wings.every(q=>q.length===4&&q.every(v=>v.length===5&&v.every(x=>Number.isFinite(x)&&Math.abs(x)<=64))))
 }
}
async function readTemplate(file){
 checkScene(file&&file.size<24000000);
 const blob=await bounded(file.stream().pipeThrough(new DecompressionStream('gzip')),32000000);
 const s=JSON.parse(await blob.text());
 checkScene(!s.format||s.format==='block-party-1');
 return s
}
async function importTemplate(input){
 const files=[...input.files];input.value='';if(!files.length)return;
 note.textContent='Checking scene…';
 try{
  const raw=input.id==='sceneFolder'?await folderScene(files):await readTemplate(files[0]);
  await acceptTemplate(raw)
 }catch{note.textContent='Couldn’t open scene. Choose a .blockparty file or a 4K novaskin folder with one manifest.json.'}
}
async function acceptTemplate(raw){
  const n=raw.manifest.players.length;
  checkScene(typeof raw.name==='string'&&raw.name.trim()&&raw.name.length<=100);
  const maxTake=raw.rest?4:raw.camera?3:raw.reaction?2:1;
  for(const s of [raw,raw.reaction,raw.camera,raw.rest].filter(Boolean)){
   checkScene(!!s.rig===(!!raw.setDepth||raw.flat===true));validateLayout(s,n,raw.files)
  }
  const entry={...portableLayout(raw),reaction:portableLayout(raw.reaction),camera:portableLayout(raw.camera),rest:portableLayout(raw.rest),capacity:n};
  entry.edits=validEdits(raw.edits,n);
  entry.reactions=validReactions(raw.reactions,n);
  entry.flat=raw.flat===true;
  if(typeof raw.cue==='string'&&(Object.hasOwn(comics,raw.cue)||['arena','setomega','setdinner','setdream','setpumpkin','inventory','setbrew','setfine','setcrown'].includes(raw.cue)))entry.cue=raw.cue;
  entry.pvp=!!entry.rig&&raw.pvp===true;
  const props=rows=>Array.from({length:n},(_,i)=>Object.fromEntries(['left','right'].filter(k=>typeof rows?.[i]?.[k]==='string'&&Object.hasOwn(kit.held,rows[i][k])).map(k=>[k,rows[i][k]])));
  if(Array.isArray(raw.items))entry.items=props(raw.items);
  if(Array.isArray(raw.loadouts)&&raw.loadouts.length>=maxTake&&raw.loadouts.length<=4)entry.loadouts=raw.loadouts.map(props);
  if(Array.isArray(raw.titles)&&raw.titles.length>=maxTake&&raw.titles.length<=4&&raw.titles.every(t=>t==null||typeof t==='string'&&t.length<=64))entry.titles=raw.titles;
  if(entry.hulls)checkScene(Array.isArray(entry.hulls)&&entry.hulls.length<=n&&entry.hulls.every(h=>Number.isInteger(h.slot)&&h.slot>=0&&h.slot<n&&Number.isFinite(h.x)&&Number.isFinite(h.y)&&typeof h.src==='string'));
  let area=0;
  for(const h of entry.hulls||[]){
   const [w,height]=dimensions(h.src);area+=w*height;
   checkScene(w<=3840&&height<=2160&&area<=24000000)
  }
  const bg=entry.manifest.background;
  const img=await picture('data:image/'+(bg.endsWith('webp')?'webp':'png')+';base64,'+entry.files[bg]);
  checkScene(img.width===3840&&img.height===2160);
  const thumb=canvas(480,270);thumb.getContext('2d').drawImage(img,0,0,480,270);
  entry.thumb=thumb.toDataURL('image/webp',.86).split(',')[1];
  await registerScene(entry,raw.openingTake)
}
for(const [id,field] of [['importScene','sceneFile'],['openFolder','sceneFolder']]){
 $(id).onclick=()=>$(field).click();
 $(field).onchange=()=>importTemplate($(field))
}

// Optional poses are saved by scene ID. A preview never changes the roster or layout.
const shelf=document.createElement('dialog');
shelf.id='poseShelf';shelf.setAttribute('aria-labelledby','shelfTitle');
shelf.innerHTML=`<div class="shelfHead"><h2 id="shelfTitle">Extra poses</h2><button type="button" id="exitShelf" aria-label="Close pose gallery">×</button></div>
 <div class="shelfGrid"><div class="shelfMain">
 <img id="extraShot" alt=""><div class="shotMeta"><div><small id="shotName"></small><h3 id="shotTitle"></h3></div><button type="button" id="usePose">Add pose</button></div>
 <p id="shotCaption" aria-live="polite"></p>
 <a id="artLink" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"></a></div>
 <div class="shelfList" aria-label="Available poses"></div></div>`;
document.body.appendChild(shelf);
const poseKeys=new Set();
const poseCacheKey=entry=>'block-party.extra.'+entry.extra.id;
function poseAdded(entry){
 if(!entry.extra)return false;
 if(poseKeys.has(entry.extra.id))return true;
 try{return localStorage.getItem(poseCacheKey(entry))==='1'}catch{return false}
}
function rememberPose(entry){
 if(!entry.extra)return;
 poseKeys.add(entry.extra.id);
 try{localStorage.setItem(poseCacheKey(entry),'1')}catch{}
}
const artReferences={
 fall:['Defeated Player in the Jungle','defeated-player-in-the-jungle'],
 group:['Dream SMP Friends Resting in Grass','dream-smp-friends-resting-in-grass'],
 bed:['Steve Resting on Coastal Cliff Bed','steve-resting-on-coastal-cliff-bed']
};
const shelfList=shelf.querySelector('.shelfList');
let chosenPose;
function seePose(i){
 chosenPose=i;
 const s=pack[i],b=s.extra;
 for(const btn of shelfList.children)btn.setAttribute('aria-pressed',String(+btn.value===i));
 $('extraShot').src=b.shot;$('extraShot').alt=s.name+' • '+s.titles[3];
 $('shotName').textContent=s.name+' • '+(s.capacity===1?'Solo':s.capacity===2?'Duo':s.capacity+' players');
 $('shotTitle').textContent=s.titles[3];
 $('shotCaption').textContent=(/^\d+( and|,|–)/.test(b.caption)?'Players ':'Player ')+b.caption;
 $('usePose').textContent=poseAdded(s)?'Use pose':'Add pose';
 $('artLink').hidden=!artReferences[b.ref];
 if(!artReferences[b.ref])return;
 const [caption,path]=artReferences[b.ref];
 $('artLink').textContent='Inspiration • '+caption+' ↗';
 $('artLink').href='https://wallpapers.9minecraft.net/'+path+'/';
}
function openShelf(){
 const current=sceneIndex>=0?sceneIndex:pack.findIndex(s=>sceneHash(s)===location.hash.toLowerCase());
 const picks=pack.map((s,i)=>i).filter(i=>pack[i].extra).sort((a,b)=>{
  const rank=i=>i===current?-1:pack[i].capacity===pack[current]?.capacity?0:pack[i].capacity;
  return rank(a)-rank(b)
 });
 if(!picks.length)return;
 shelfList.replaceChildren();
 for(const i of picks){
  const s=pack[i],button=document.createElement('button'),thumb=new Image(),label=document.createElement('span'),title=document.createElement('b');
  button.type='button';button.value=i;
  thumb.loading='lazy';thumb.alt='';thumb.src=s.extra.shot;
  title.textContent=s.titles[3];label.append(title,document.createTextNode(s.name));
  button.append(thumb,label);button.onclick=()=>seePose(i);
  shelfList.append(button)
 }
 seePose(picks[0]);shelf.showModal();shelfList.scrollTop=shelfList.scrollLeft=shelf.scrollTop=0
}
$('browsePoses').hidden=!pack.some(p=>p.extra);
$('browsePoses').onclick=openShelf;
$('exitShelf').onclick=()=>shelf.close();
shelf.onclick=e=>{
 if(e.target!==shelf)return;
 const b=shelf.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)shelf.close()
};
$('usePose').onclick=async()=>{
 const i=chosenPose;
 if(!pack[i]?.extra)return;
 shelf.close();await switchScene(i,true,true)
};
$('crystalKit').onchange=refresh;$('clientView').onchange=()=>clientReady.then(redraw);
// Attach each mark to a role in the scene. A roster change keeps it on that role.
const comics={
 desktop:[null,{1:'@#!'},null,{1:'...'}],keeper:[null,{1:'Zzz'},{1:'?!'}],
 setapiary:[null,{1:'?'},{1:'HELP!'}],setflock:[null,{1:'?!'},{1:'...'}],setanvils:[null,{1:'!'},{1:'YIKES!'}],
 setpumpkin:[null,{1:'...'},{1:'!'}],setdebris:[null,{1:'?!'},{1:'OOF'}],setfine:[{1:'...'}],
 inventory:[null,null,{1:'OOF'}],respawn:[null,null,{1:'!'},{1:'Zzz'}],
 setwool:[{2:'?!',7:'@#!'},{3:'@#!',9:'!'},{1:'?',8:'!'}],
 settiny:[{2:'?',7:'?!'},{1:'?',4:'?!'},{1:'!',2:'@#!'}],
 sneak:[{10:'!'},{3:'?!'},{10:'#@!'},{10:'!'}],
 setchess:[{2:'?'},{2:'?!'},{1:'!',2:'@#!'}],
 bedtime:[null,{2:'!'},{1:'?!'}],
 ladder:[{1:'!'},{2:'?!'},{1:'#@!'}],dock:[{2:'!'},{2:'#@!'},{1:'?!'}],
 settrust:[{2:'?!'},null,{2:'@#!'}],setsnowball:[null,{1:'!'},{2:'?'},{1:'#@!'}],
 firstnight:[null,{1:'?!'},null,{1:'?'}],chickens:[{1:'?!'},{3:'!'},{1:'#@!'}],
 setpoint:[{1:'?'},{2:'!'},{1:'?!'},{2:'?'}],setbee:[{1:'!'},{1:'?!'},null,{1:'!'}],
 setfish:[null,{1:'!'},{2:'?!'},{2:'!'}],setpig:[null,{3:'!'},null,{3:'@#!'}],
 bridge:[null,{1:'?!'},null,{1:'?'}],setgoal:[null,null,{3:'!'},{3:'!'}],
 setarcade:[null,{2:'!'},{1:'#@!'}],lava:[{1:'!'},null,{1:'@#!'}],
 settnt:[{2:'!'},{1:'?!'},{3:'@#!'}],setpearl:[null,{1:'!'},{1:'?!'}]
};
const markMenu=['!','!!','!!!','?','???','?!','!?','@#!','#@!','...','Zzz','LOL','OOF','BRUH','GG','NOPE','UH OH','YIKES!','OUCH!','HELP!','WHY?','OOPS','WOW','<3'];
const validReactions=(data,n)=>{
 const result={};
 for(const key of ['group','reaction','camera','rest']){
  const row={};
  for(let i=1;i<=n;i++){
   const choice=data?.[key]?.[i];
   if(choice==null||!markMenu.includes(choice.text))continue;
   row[i]={text:choice.text,on:choice.on===true}
  }
  if(Object.keys(row).length)result[key]=row
 }
 return result
};
function sceneMarks(){
 const key=sceneKey();
 return Object.hasOwn(comics,key)?comics[key][takeIndex()]||{}:{}
}
function reactionMarks(){
 const row={...sceneMarks()};
 for(const [slot,v] of Object.entries(pack[sceneIndex].reactions?.[take]||{})){
  if(v.on)row[slot]=v.text;else delete row[slot]
 }
 return row
}
function reactionControl(p){
 const s=pack[sceneIndex],spot=p.spot+1,defaultText=sceneMarks()[spot],selected=s.reactions?.[take]?.[spot];
 const box=document.createElement('div'),lab=document.createElement('label'),on=document.createElement('input'),menu=document.createElement('select');
 box.className='details reactionRow';on.type='checkbox';on.checked=selected?.on??!!defaultText;
 on.setAttribute('aria-label','Comic reaction for '+p.role);
 lab.append(on,document.createTextNode('Reaction'));
 menu.setAttribute('aria-label','Choose a reaction for '+p.role);
 menu.add(new Option(defaultText?'Scene · '+defaultText:'Scene · Off',''));
 for(const text of markMenu)menu.add(new Option(text,text));
 menu.value=selected?.text||'';
 const save=reset=>{
  const row=((s.reactions??={})[take]??={});
  if(reset){delete row[spot];on.checked=!!defaultText}
  else{
   if(!menu.value)menu.value=defaultText||'!';
   row[spot]={on:on.checked,text:menu.value}
  }
  if(on.checked)$('comicMarks').checked=true;
  saveLayout();redraw()
 };
 on.onchange=()=>save(false);menu.onchange=()=>{on.checked=true;save(!menu.value)};
 box.append(lab,menu);return box
}
$('comicMarks').onchange=redraw;
const hudGraphics={};
const appleSprites=[];
async function prepareAppleEffects(){
 const sprites=await Promise.all(kit.swirls.map(b=>picture('data:image/png;base64,'+b)));
 for(const [i,sprite] of sprites.entries()){
  const plane=canvas(sprite.width,sprite.height),ctx=plane.getContext('2d');
  ctx.drawImage(sprite,0,0);ctx.globalCompositeOperation='source-in';
  ctx.fillStyle=i%2?'#f665a3':'#ffd158';ctx.fillRect(0,0,plane.width,plane.height);
  appleSprites.push(plane)
 }
}
function paintAppleEffects(ctx,shown,outfits){
 ctx.save();ctx.imageSmoothingEnabled=false;
 const ratio=ctx.canvas.width/3840;
 for(const p of shown){
  const eq=outfitFor(p,outfits[p.slot]);
  if(eq.right!=='golden_apple'&&eq.left!=='golden_apple')continue;
  const span=p.head.y1-p.head.y0;
  ctx.globalAlpha=.91*opacityOf(p);
  for(const [i,[dx,dy,sz]] of [[-.86,-.44,.43],[.63,-.86,.36],[.73,.32,.48],[-.52,.78,.31],[-.05,1.48,.38]].entries()){
   const n=appleSprites[(i+p.spot)%appleSprites.length],w=Math.round(span*sz*ratio);
   ctx.drawImage(n,Math.round((p.pinX+dx*span)*ratio-w/2),Math.round((p.pinY+dy*span)*ratio-w/2),w,w)
  }
 }
 ctx.restore()
}
const clientReady=Promise.resolve().then(prepareAppleEffects).then(()=>Promise.all(Object.entries(kit.hud).map(async ([key,src])=>{
 hudGraphics[key]=await picture('data:image/png;base64,'+src)
})));
function paintClient(ctx,mask){
 // Produce a thin outline from visible, depth-tested player fragments only.
 const {width:w,height:h}=ctx.canvas,unit=w/1920;
 const tmp=canvas(w,h),g=tmp.getContext('2d'),edge=g.createImageData(w,h),pixels=new Uint32Array(edge.data.buffer);
 const r=Math.max(1,Math.round(unit*1.65)),offsets=[];
 for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(dx*dx+dy*dy<=r*r)offsets.push(dx+dy*w);
 for(let y=r;y<h-r;y++)for(let x=r,i=y*w+r;x<w-r;x++,i++){
  if(mask[i]&&!(mask[i-1]&&mask[i+1]&&mask[i-w]&&mask[i+w])){
   for(const d of offsets)if(!mask[i+d])pixels[i+d]=0xe8fffff9
  }
 }
 g.putImageData(edge,0,0);ctx.save();ctx.drawImage(tmp,0,0);
 ctx.imageSmoothingEnabled=false;
 const order=['netherite_sword','netherite_pickaxe','end_crystal','ender_pearl','totem_of_undying','experience_bottle','golden_apple','chorus_fruit','firework_rocket'];
 const u=Math.max(1,Math.round(2*unit)),x=w/2-91*u,y=h-27*u;
 if(hudGraphics.hotbar&&hudGraphics.hotbar_selection){
  ctx.drawImage(hudGraphics.hotbar,x,y,182*u,22*u);
  ctx.drawImage(hudGraphics.hotbar_selection,x+39*u,y-u,24*u,23*u);
  order.forEach((id,i)=>{const [a,b]=kit.offsets[id];ctx.drawImage(kitImage,a,b,16,16,x+(3+20*i)*u,y+3*u,16*u,16*u)})
 }
 const text=(str,x,y,color)=>{
  ctx.fillStyle=color;
  for(const c of str){
   const [width,...lines]=letters[c]||letters['?'];
   lines.forEach((bits,j)=>{for(let i=0;i<width;i++)if(bits&(1<<i))ctx.fillRect(x+i*u,y+j*u,u,u)});
   x+=(width+1)*u
  }
 };
 ctx.fillStyle='#0a061db5';ctx.fillRect(6*u,6*u,65*u,25*u);
 text('2b2t.org',10*u,10*u,'#ffffff');text('Crystal PvP',10*u,21*u,'#7ef0e6');
 ctx.restore()
}

// Live rigid rigs. Build all six faces again when posing so an arm previously
// hidden behind the table still has pixels when the user lifts it into view.
const poseBones=['Move','Turn','Head','Body','Arm.R','Arm.L','Leg.R','Leg.L'];
const poseLabels=['Position','Whole player','Head','Torso','Right arm','Left arm','Right leg','Left leg'];
const vecAdd=(a,b,f=1)=>a.map((x,i)=>x+b[i]*f);
const sumAxes=(f,v,origin=[0,0,0])=>v.reduce((p,x,i)=>vecAdd(p,f[i+1],x),origin);
const projectRig=q=>[1920+now.rig.focal*q[0]/q[2],1080+now.rig.focal*q[1]/q[2],(q[2]-now.zMin)*now.zFactor];
function validEdits(data,cap){
 const copy={};
 for(const mode of ['group','reaction','camera','rest']){
  const row={};
  for(let i=0;i<cap;i++){
   const pose={};
   for(const bone of poseBones){
    const v=data?.[mode]?.[i]?.[bone];
    if(Array.isArray(v)&&v.length===3&&v.every(n=>Number.isFinite(n)&&Math.abs(n)<=(bone==='Move'?192:180))&&v.some(Boolean))pose[bone]=v.slice()
   }
   if(Object.keys(pose).length)row[i]=pose
  }
  if(Object.keys(row).length)copy[mode]=row
 }
 return copy
}
function customFrame(source,pose){
 const frame=structuredClone(source);
 const hip=sumAxes(frame.Body,[0,0,-6],frame.Body[0]);
 function rotate(keys,at,parent,angles){
  if(!angles)return;
  const fn=rotateXYZ(...angles);
  const spin=parent?v=>sumAxes(parent,fn(...parent.slice(1).map(a=>a.reduce((sum,x,i)=>sum+x*v[i]*256,0)))):v=>fn(...v);
  for(const key of keys){
   const [o,...axes]=frame[key];
   frame[key]=[vecAdd(at,spin(vecAdd(o,at,-1))),...axes.map(spin)]
  }
 }
 const keys=['Body','Head','Arm.L','Arm.Ls','Arm.R','Arm.Rs','Leg.L','Leg.R'];
 rotate(keys,hip,null,pose.Turn);
 rotate(keys.filter(k=>!k.startsWith('Leg')),hip,frame.Body,pose.Body);
 for(const k of keys){
  if(k==='Body')continue;
  const bone=k.replace(/s$/,''),axis=frame[k],pivot=bone==='Head'?-4:bone.startsWith('Arm')?4:6;
  rotate([k],vecAdd(axis[0],axis[3],pivot),axis,pose[bone])
 }
 const [x,h,d]=pose.Move||[0,0,0];
 // Keep a sensible near plane even on close portraits.
 const dz=Math.max(d/16,1.15-Math.min(...keys.map(k=>frame[k][0][2])));
 for(const k of keys)frame[k][0]=vecAdd(frame[k][0],[x/16,-h/16,dz]);
 return frame
}
function fullSkin(frame){
 const pos=[],tri=[],mapping=[],parts=[];
 const add=(key,label,w,d,h,u,v,overlay=false,variant=null)=>{
  const f=frame[key],padding=overlay?(label==='hat'?.5:.25):0;
  const a=w/2+padding,b=d/2+padding,c=h/2+padding,start=tri.length/3;
  const weld=new Map();
  function plane(o,right,bottom,cols,rows,s,t){
   const base=pos.length/5;
   for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
    const v=o.map((x,k)=>x+(right[k]-x)*i/cols+(bottom[k]-x)*j/rows);
    const id=v.map(q=>Math.round(q*1000)).join(',');
    if(!weld.has(id))weld.set(id,weld.size);
    mapping.push(weld.get(id));
    pos.push(...projectRig(sumAxes(f,v,f[0])),(s+i)/64,(t+j)/64);
    if(i<cols&&j<rows){
     const k=base+j*(cols+1)+i,l=k+cols+1;
     tri.push(k,l,l+1,k,l+1,k+1)
    }
   }
  }
  plane([-a,-b,c],[a,-b,c],[-a,-b,-c],w,h,u+d,v+d);
  plane([a,b,c],[-a,b,c],[a,b,-c],w,h,u+2*d+w,v+d);
  plane([-a,b,c],[-a,-b,c],[-a,b,-c],d,h,u,v+d);
  plane([a,-b,c],[a,b,c],[a,-b,-c],d,h,u+d+w,v+d);
  plane([-a,b,c],[a,b,c],[-a,-b,c],w,d,u+d,v);
  plane([-a,-b,-c],[a,-b,-c],[-a,b,-c],w,d,u+d+w,v);
  parts.push({label,variant,overlay,tri_range:[start,tri.length/3]})
 };
 for(const layer of [false,true]){
  add('Head',layer?'hat':'head',8,8,8,layer?32:0,0,layer);
  add('Body',layer?'jacket':'body',8,4,12,16,layer?32:16,layer);
  for(const s of ['R','L']){
   const left=s==='L',suffix=left?'_left':'_right';
   add('Leg.'+s,(layer?'pant':'leg')+suffix,4,4,12,left?(layer?0:16):0,left?48:(layer?32:16),layer);
   for(const slim of [false,true]){
    const variant=slim?'slim':'classic';
    add('Arm.'+s+(slim?'s':''),(layer?'sleeve':'arm')+suffix+'_'+variant,slim?3:4,4,12,left?(layer?48:32):40,left?48:(layer?32:16),layer,variant)
   }
  }
 }
 const points=[];
 for(let i=0;i<9*9*6;i++)points.push([pos[5*i],pos[5*i+1]]);
 const x=points.map(q=>q[0]),y=points.map(q=>q[1]);
 return {pos:new Float32Array(pos),tri:new Uint32Array(tri),mapping:new Uint32Array(mapping),parts,
 head:{x0:Math.min(...x),x1:Math.max(...x),y0:Math.min(...y),y1:Math.max(...y)}}
}
function applyPoses(edits){
 if(!now?.rig)return;
 for(const p of now.players){
  const spec=edits?.[take]?.[p.spot];
  const key=spec?JSON.stringify(spec):pack[sceneIndex].flat?'flat':'';
  if((p.poseKey||'')===key)continue;
  if(!p.restFrame){
   p.restFrame=now.rig.frames[p.spot];
   p.original={parts:p.parts,head:p.head,pinX:p.pinX,pinY:p.pinY,x:p.x,y:p.y}
  }
  p.walls=p.gearCache=null;p.poseKey=key;
  if(!key){
   p.rebuilt=null;Object.assign(p,p.original);now.rig.frames[p.spot]=p.restFrame;continue
  }
  const f=customFrame(p.restFrame,spec||{});now.rig.frames[p.spot]=f;
  p.rebuilt=fullSkin(f);p.parts=p.rebuilt.parts;p.head=p.rebuilt.head;
  [p.pinX,p.pinY]=projectRig(f.Body[0]);[p.x,p.y]=projectRig(f.Head[0])
 }
}
const el=(tag,attrs={},value='')=>{const e=document.createElement(tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);e.textContent=value;return e};
const stageEdit=el('div',{class:'editRow'});
stageEdit.innerHTML='<button type="button" class="btn" id="editCharacter">Edit pose</button><button type="button" class="btn" id="newScene">Create scene</button><button type="button" class="smallbtn" id="sceneGuide">How to make a scene</button><small id="localStatus"></small>';
fileBar.before(stageEdit);
const workbench=el('dialog',{id:'poseEditor','aria-labelledby':'poseHeading',class:'bpModal'});
workbench.innerHTML=`<div class="bpTop"><h2 id="poseHeading">Edit pose</h2><button id="poseCancel" aria-label="Cancel changes">×</button></div>
<div class="bpWork"><div><canvas id="poseView" width="1104" height="621" aria-label="Live scene. Drag a player to move them."></canvas>
<p id="poseHelp">Drag a player to move them. Use the controls to turn a body part.</p></div>
<div class="bpTools"><label>Player<select id="actorChoice"></select></label><div id="jointGrid"></div><div id="poseSliders"></div>
<div class="bpLine"><button id="undoPose">Undo</button><button id="redoPose">Redo</button><button id="resetJoint">Reset part</button></div></div></div>
<div class="bpBottom"><button id="resetActor">Reset player</button><button id="poseDone" class="bpGold">Apply pose</button></div>`;
document.body.append(workbench);
let poseDraft=null,actor=0,joint='Head',dragActor=null,undoPose=[],redoPose=[],poseDraw=0;
const poseData=()=>pack[sceneIndex].edits||{};
const activeValues=()=>poseDraft?.[take]?.[actor]?.[joint]||[0,0,0];
function paintPose(){
 if(!poseDraft)return;
 applyPoses(poseDraft);
 redraw();
 const v=$('poseView'),g=v.getContext('2d');
 g.drawImage($('preview'),0,0,v.width,v.height);
 const p=now.players.find(x=>x.spot===actor),f=now.rig.frames[actor];
 const center=projectRig(f[joint==='Move'||joint==='Turn'?'Body':joint][0]);
 g.strokeStyle='#ffd36e';g.lineWidth=3;g.beginPath();g.arc(center[0]*v.width/3840,center[1]*v.height/2160,11,0,Math.PI*2);g.stroke();
 $('poseHelp').textContent=p.head.x1<0||p.head.y1<0||p.head.x0>3840||p.head.y0>2160?'The player is outside the frame. Use Position or Reset player.':'Drag a player to move them. The gold ring marks your selection.';
 $('undoPose').disabled=!undoPose.length;$('redoPose').disabled=!redoPose.length
}
function queuePose(){if(!poseDraw)poseDraw=requestAnimationFrame(()=>{poseDraw=0;paintPose()})}
function stepPose(){undoPose.push(structuredClone(poseDraft));if(undoPose.length>70)undoPose.shift();redoPose=[]}
function poseInput(){
 $('actorChoice').value=actor;
 for(const b of $('jointGrid').children)b.setAttribute('aria-pressed',b.dataset.joint===joint);
 const axis=joint==='Move'?['Across','Height','Depth']:joint==='Turn'?['Tilt','Turn','Roll']:['Pitch','Roll','Turn'];
 $('poseSliders').replaceChildren();
 for(const [i,name] of axis.entries()){
  const label=el('label',{},name);
  const max=joint==='Move'?192:180;
  const input=el('input',{type:'range',min:-max,max,step:1,'aria-label':name});
  const number=el('input',{type:'number',min:-max,max,step:1,'aria-label':name+' value'});
  input.value=number.value=activeValues()[i];
  let editing=false;
  for(const ctrl of [input,number]){
   ctrl.oninput=()=>{
    if(ctrl.value===''||!Number.isFinite(+ctrl.value))return;
    if(!editing)stepPose();editing=true;
    const val=Math.max(-max,Math.min(max,Math.round(+ctrl.value)));
    (ctrl===input?number:input).value=val;
    const row=(poseDraft[take]??={})[actor]??={};
    (row[joint]??=[0,0,0])[i]=val;queuePose()
   };
   ctrl.onchange=()=>{editing=false;ctrl.value=activeValues()[i]}
  }
  label.append(input,number,el('span',{},joint==='Move'?'px':'°'));$('poseSliders').append(label)
 }
 queuePose()
}
poseBones.forEach((id,i)=>{
 const btn=el('button',{'data-joint':id},poseLabels[i]);
 btn.onclick=()=>{joint=id;poseInput()};$('jointGrid').append(btn)
});
$('editCharacter').onclick=()=>{
 if(!now?.rig||!$('wait').hidden)return;
 const available=now.players.filter(p=>!people[p.slot].off&&opacityOf(p)>0).sort((a,b)=>a.spot-b.spot);
 if(!available.length){note.textContent='Restore a player first.';return}
 poseDraft=structuredClone(poseData());undoPose=[];redoPose=[];
 actor=available[0].spot;joint='Head';$('actorChoice').replaceChildren();
 for(const p of available)$('actorChoice').add(new Option('Player '+(p.slot+1)+(people[p.slot].tag?' · '+people[p.slot].tag:''),p.spot));
 workbench.showModal();poseInput()
};
$('actorChoice').onchange=()=>{actor=+$('actorChoice').value;poseInput()};
$('undoPose').onclick=()=>{if(!undoPose.length)return;redoPose.push(poseDraft);poseDraft=undoPose.pop();poseInput()};
$('redoPose').onclick=()=>{if(!redoPose.length)return;undoPose.push(poseDraft);poseDraft=redoPose.pop();poseInput()};
$('resetJoint').onclick=()=>{stepPose();delete poseDraft[take]?.[actor]?.[joint];poseInput()};
$('resetActor').onclick=()=>{stepPose();delete poseDraft[take]?.[actor];poseInput()};
function closePose(commit){
 if(!poseDraft)return;
 if(commit)pack[sceneIndex].edits=validEdits(poseDraft,pack[sceneIndex].capacity);
 poseDraft=null;dragActor=null;workbench.close();refresh()
}
$('poseDone').onclick=()=>closePose(true);$('poseCancel').onclick=()=>closePose(false);
workbench.oncancel=e=>{e.preventDefault();closePose(false)};
const poseView=$('poseView');
poseView.onpointerdown=e=>{
 const rect=poseView.getBoundingClientRect(),out=$('preview');
 const k=hitmap[Math.floor((e.clientX-rect.left)*out.width/rect.width)+Math.floor((e.clientY-rect.top)*out.height/rect.height)*out.width]-1;
 const p=now.players.find(p=>p.slot===k);if(!p)return;
 actor=p.spot;joint='Move';poseInput();stepPose();
 dragActor={x:e.clientX,y:e.clientY,v:activeValues().slice(),f:3840*16*now.rig.frames[actor].Body[0][2]/(rect.width*now.rig.focal)};
 poseView.setPointerCapture(e.pointerId)
};
poseView.onpointermove=e=>{
 if(!dragActor)return;
 const {x,y,v,f}=dragActor,delta=[e.clientX-x,y-e.clientY,0];
 const row=(poseDraft[take]??={})[actor]??={};
 row.Move=v.map((n,i)=>Math.min(192,Math.max(-192,Math.round(n+f*delta[i]))));
 [...$('poseSliders').querySelectorAll('input')].forEach((el,i)=>el.value=row.Move[i>>1]);
 queuePose()
};
poseView.onlostpointercapture=()=>{dragActor=null};

// Project storage is independent of identity and texture storage.
// Keep only thumbnail records in memory. Fetch large templates on demand.
let projectsDB=null;
const localKey=s=>'bp.layout.2.'+s.id;
function jsonRead(key){
 try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}
}
const optionsToSave=['tags','guides','outer','depth','presetItems','comicMarks','crystalKit','clientView','showHearts'];
const projectNote=msg=>{$('localStatus').textContent=msg};
function saveLayout(){
 const s=pack[sceneIndex];if(!s||!now||poseDraft)return;
 const prefs=Object.fromEntries(optionsToSave.map(k=>[k,$(k).checked]));
 try{
  localStorage.setItem(localKey(s),JSON.stringify({take,edits:s.edits,reactions:s.reactions,order:seating.get(sceneIndex)}));
  localStorage.setItem('bp.last.2',JSON.stringify({id:s.id,prefs,solo:lineup[1],duo:lineup[2]}));
  projectNote(s.localOnly?'Tab only. Export a backup.':'Saved in this browser')
 }catch{projectNote('Storage unavailable. Export a backup.')}
}
const validOrder=(row,n)=>Array.isArray(row)&&row.length===n&&new Set(row).size===n&&row.every(i=>Number.isInteger(i)&&i>=0&&i<20);
function restoreLayout(s,i){
 const saved=jsonRead(localKey(s));
 s.reactions=validReactions(saved.reactions??s.reactions,s.capacity);
 s.edits=validEdits(saved.edits??s.edits,s.capacity);
 if(['group','reaction','camera','rest'].includes(saved.take))poseHistory.set(i,saved.take);
 if(validOrder(saved.order,s.capacity))seating.set(i,saved.order)
}
function projectIO(action,key,value){
 return new Promise((ok,no)=>{
  if(!projectsDB)return no(Error('Storage unavailable'));
  const tx=projectsDB.transaction(['cards','templates'],action==='list'||action==='read'?'readonly':'readwrite');
  const cards=tx.objectStore('cards'),files=tx.objectStore('templates');let request;
  if(action==='list')request=cards.getAll();
  else if(action==='read')request=files.get(key);
  else if(action==='put'){cards.put(value.card,key);files.put(value.body,key)}
  else{cards.delete(key);files.delete(key)}
  tx.oncomplete=()=>ok(request?.result);tx.onabort=tx.onerror=()=>no(tx.error)
 })
}
async function openProjects(){
 const saved=jsonRead('bp.last.2');
 for(const k of optionsToSave)if(typeof saved.prefs?.[k]==='boolean')$(k).checked=saved.prefs[k];
 $('depth').disabled=!$('outer').checked;
 if(validOrder(saved.solo,1))lineup[1]=saved.solo;
 if(validOrder(saved.duo,2))lineup[2]=saved.duo;
 try{
  projectsDB=await new Promise((ok,no)=>{
   const q=indexedDB.open('block-party-projects',1),timeout=setTimeout(no,3500);
   q.onupgradeneeded=()=>{q.result.createObjectStore('cards');q.result.createObjectStore('templates')};
   q.onerror=q.onblocked=no;q.onsuccess=()=>{clearTimeout(timeout);ok(q.result)}
  });
  for(const s of await projectIO('list')){
   lineup[s.capacity]??=Array.from({length:s.capacity},(_,i)=>i);
   pack.push(s);addCard(s,pack.length-1)
  }
 }catch{note.textContent='Browser storage unavailable. Export any scene you want to keep.'}
 pack.forEach(restoreLayout);
 openLinkedScene();
 if(new URLSearchParams(location.search).has('poses'))openShelf()
}
async function registerScene(entry,openingTake){
 const id='local-'+crypto.randomUUID(),i=pack.length;
 entry.id=id;entry.gripIndex=parseInt(id.slice(6,16).replaceAll('-',''),16)+100000;
 entry.local=true;
 const {reaction,camera,rest,files,manifest,rig,setDepth,hulls,...card}=entry;
 const body={name:entry.name,reaction,camera,rest,files,manifest,rig,setDepth,hulls};
 lineup[entry.capacity]??=Array.from({length:entry.capacity},(_,j)=>j);
 if(['reaction','camera','rest'].includes(openingTake)&&entry[openingTake])poseHistory.set(i,openingTake);
 pack.push(entry);addCard(entry,i);
 const ok=await switchScene(i,true);
 if(!ok){
  if(i===pack.length-1){rail.children[i].remove();poseHistory.delete(i);pack.pop()}
  if(sceneIndex>=0)showRail(sceneIndex);throw Error('Scene could not be opened')
 }
 try{
  await projectIO('put',id,{card,body});
  if(pack[i]===entry){card.edits=entry.edits;pack[i]=card}
  note.textContent=rig?'Saved on this device. Export scene for a backup.':'Saved this pose. A rig is required to edit limbs and gear.'
 }catch{entry.localOnly=true;note.textContent='Couldn’t save to this browser. Export scene before closing.';projectNote('Tab only')}
}
const removeScene=el('button',{type:'button',id:'deleteLocal',class:'smallbtn'},'Remove local scene');
removeScene.hidden=true;fileBar.insertBefore(removeScene,note);
removeScene.onclick=async()=>{
 const s=pack[sceneIndex],i=sceneIndex;
 if(!s?.local||!confirm('Remove “'+s.name+'” and its pose edits from this browser? Export first if you want a copy.'))return;
 try{
  if(!s.localOnly)await projectIO('delete',s.id);
  try{localStorage.removeItem(localKey(s))}catch{}
  pack.splice(i,1);
  for(const map of [seating,poseHistory]){
   const old=new Map(map);map.clear();
   for(const [j,v] of old)if(j!==i)map.set(j>i?j-1:j,v)
  }
  lastScene.clear();rail.replaceChildren();pack.forEach(addCard);
  const next=Math.max(0,pack.findIndex(x=>x.capacity===s.capacity));
  sceneIndex=-1;await switchScene(next);note.textContent='Removed from this browser.'
 }catch{note.textContent='Could not remove the local scene.'}
};
function updateProjectBar(){
 const s=pack[sceneIndex];
 removeScene.hidden=!s.local;
 $('editCharacter').disabled=!now.rig;
 $('editCharacter').title=now.rig?'Pose one player at a time':'This folder has no joint data. Choose a rigged scene.';
 $('newScene').disabled=!now.rig;
 $('heartLabel').hidden=!['setdream','setdinner'].includes(sceneKey());
 applyPoses(s.edits);saveLayout()
}
for(const k of optionsToSave)$(k).addEventListener('change',saveLayout);
function studioDialog(id,label,body){
 const d=el('dialog',{class:'bpModal bpNarrow',id,'aria-label':label});
 d.innerHTML='<div class="bpTop"><h2>'+label+'</h2><button aria-label="Close">×</button></div>'+body;
 d.querySelector('button').onclick=()=>d.close();document.body.append(d);return d
}
const helpScene=studioDialog('creatorGuide','Make your own scene',`<h3>1. Choose a starting scene</h3>
<p>Pick a scene with the number of players and camera angle you want. Click <b>Create scene</b> and give your copy a name. Keep the set or choose a 16:9 PNG, JPEG or WebP of your own. A clean 3840 × 2160 screenshot with the HUD and players hidden works best.</p>
<p>With your own image, players appear in front of the entire background. The camera and player lighting come from your starter. A photo has no depth or floor information, so you’ll need to line up the feet. Use the original set if you want players to pass behind furniture.</p>
<h3>2. Pose the players</h3>
<p>Pick a take, then <b>Edit pose</b>. Select a player or drag them in the picture. Use Position to change height and depth. Sixteen pixels equal one Minecraft block. Turn the whole player, then move the torso, head, arms and legs. Each limb stays straight. The gold ring is a guide and never appears in a PNG.</p>
<p>Use Undo, Redo or Reset part as you work. Press <b>Apply pose</b> to save this take. Repeat on the other takes if you want different poses. Check for floating feet and hands passing through blocks. The original lighting stays baked and movement doesn’t simulate collisions.</p>
<h3>3. Save or transfer</h3>
<p>Your creations, imports and applied poses stay in this browser on this device. The website and downloaded picker have separate storage. Keep Remember players checked to retain your skins and gear. Clearing site data or closing a private window can erase local work.</p>
<p><b>Export scene</b> downloads a .blockparty template with the set, poses and default items. It leaves out your roster, skins, personal gear and tags. Check that your background contains nothing private before sharing. <b>Save 4K PNG</b> saves a picture with the filled players.</p>
<h3>4. Import locally</h3>
<p>Choose <b>Import scene</b> and select one .blockparty file. Your copy opens in the matching player category. Nothing is added to the public site. To delete your copy, open it and choose Remove local scene.</p>
<p>For an existing Blender export, use <b>Import folder</b> on one novaskin folder containing manifest.json, its 4K background, NSKM2 mesh, single-key NSKA3 positions, player atlases and shadows. A plain folder lacks joint frames and scene depth. Start from a rigged Block Party scene if you need adjustable poses and gear.</p>`);
$('sceneGuide').onclick=()=>helpScene.showModal();
const maker=studioDialog('maker','Create scene',`<label>Scene name<input id="copyTitle" maxlength="75" autocomplete="off"></label>
<label>Background image · optional<input type="file" id="newBackdrop" accept="image/png,image/webp,image/jpeg"></label>
<p>Leave the background empty to keep the original set. A custom 16:9 image sits behind the players. You can move them after creating your copy.</p>
<p id="createStatus" role="status"></p><div class="bpBottom"><span>Saved in this browser</span><button class="bpGold" id="createLocal">Create local copy</button></div>`);
cleanInput($('copyTitle'));
$('newScene').onclick=()=>{
 $('copyTitle').value=now.name.slice(0,68)+' copy';$('newBackdrop').value='';$('createStatus').textContent='';
 maker.showModal();$('copyTitle').select()
};
$('copyTitle').onkeydown=e=>{if(e.key==='Enter')$('createLocal').click()};
function portableEntry(entry,s){
 return {...portableLayout(s),format:'block-party-1',openingTake:take,cue:entry.cue||entry.id,reactions:validReactions(entry.reactions,entry.capacity),pvp:entry.pvp,items:entry.items,loadouts:entry.loadouts,titles:entry.titles,
 reaction:portableLayout(s.reaction),camera:portableLayout(s.camera),rest:portableLayout(s.rest),edits:validEdits(entry.edits,entry.capacity),flat:!!entry.flat}
}
$('createLocal').onclick=async()=>{
 const btn=$('createLocal'),title=$('copyTitle').value.trim(),file=$('newBackdrop').files[0];
 if(!title){$('createStatus').textContent='Give your scene a name.';return}
 btn.disabled=true;$('createStatus').textContent='Preparing your copy…';
 try{
  const source=pack[sceneIndex],raw=portableEntry(source,await loadSceneData(source));
  for(const lay of [raw,raw.reaction,raw.camera,raw.rest].filter(Boolean))lay.name=title;
  if(file){
   if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>30000000)throw Error('Choose a PNG, JPEG or WebP under 30 MB.');
   const im=await createImageBitmap(file);
   if(Math.abs(im.width/im.height-16/9)>.02){im.close();throw Error('Choose a 16:9 image, such as 3840 × 2160.')}
   const frame=canvas(3840,2160);frame.getContext('2d').drawImage(im,0,0,3840,2160);im.close();
   raw.flat=true;raw.cue='';raw.pvp=false;delete raw.hulls;
   const bg='custom.webp',shadow=canvas(32,18),ctx=shadow.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,32,18);
   const blankShadow=shadow.toDataURL('image/png').split(',')[1];
   for(const lay of [raw,raw.reaction,raw.camera,raw.rest].filter(Boolean)){
    delete lay.files[lay.manifest.background];lay.manifest.background=bg;delete lay.setDepth;
    for(const p of lay.manifest.players)lay.files[p.shadow]=blankShadow
   }
   raw.files[bg]=frame.toDataURL('image/webp',.94).split(',')[1];
   if(!raw.files[bg].startsWith('UklG'))throw Error('WebP encoding is unavailable in this browser.');
  }
  if(JSON.stringify(raw).length>31000000)throw Error('Use a simpler background to keep the scene portable.');
  await acceptTemplate(raw);maker.close()
 }catch(err){$('createStatus').textContent=err.message||'Could not create a copy.'}
 finally{btn.disabled=false}
};
const heartImage=new Image();
Promise.resolve().then(()=>{heartImage.onload=redraw;heartImage.src='data:image/png;base64,'+kit.heart});
function drawHearts(ctx,shown){
 if(!$('showHearts').checked||shown.length!==2||!heartImage.naturalWidth||!['setdream','setdinner'].includes(sceneKey()))return;
 const [a,b]=shown,f=ctx.canvas.width/3840,x=(a.x+b.x)/2,y=Math.max(182,Math.min(a.head.y0,b.head.y0)-85);
 ctx.save();ctx.imageSmoothingEnabled=false;ctx.globalAlpha=Math.min(opacityOf(a),opacityOf(b));
 for(const [dx,dy,w] of [[-125,45,96],[0,-28,150],[130,10,76]]){
  ctx.drawImage(heartImage,Math.round((x+dx-w/2)*f),Math.round((y+dy-w/2)*f),Math.round(w*f),Math.round(w*f))
 }
 ctx.restore()
}
$('showHearts').onchange=redraw;

const takeButtons=Array.from($('poseChoices').children);
for(const b of takeButtons)b.onclick=()=>{
 if(!layouts?.[b.dataset.take]||!$('wait').hidden)return;
 take=b.dataset.take;
 poseHistory.set(sceneIndex,take);refresh()
};
function applyLayout(){
 if(!layouts)return;
 now=layouts[take];
 for(const b of takeButtons)b.setAttribute('aria-pressed',String(b.dataset.take===take));
 const order=slots();
 $('takeTitle').textContent=pack[sceneIndex].titles?.[takeIndex()]||'';
 for(const p of now.players){
  p.slot=order[p.spot];p.role='Player '+(p.slot+1)
 }
}
function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function alertText(s){$('status').textContent=s}
function picture(url){return new Promise((ok,fail)=>{let im=new Image();im.onload=()=>ok(im);im.onerror=()=>fail(Error('Could not read this image. Choose a skin PNG.'));im.src=url})}
function pixels(im){let c=canvas(im.width,im.height),g=c.getContext('2d');g.drawImage(im,0,0);return g.getImageData(0,0,c.width,c.height).data}
function bytes(b64){return Uint8Array.from(atob(b64),c=>c.charCodeAt(0))}
async function unpack(buf,n){let ds=new DecompressionStream('deflate');return (await bounded(new Blob([buf.subarray(n)]).stream().pipeThrough(ds),8000000)).arrayBuffer()}
// Gear follows the selected slot through scene changes and partner swaps.
const kit={"heart":"iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQElEQVR42mMgClzW0voPwuh8OOd/S8v/Dzk5/2ES86SkwLhTROQ/SAFEEiGBoQCXJAjDrcEliQBQQYQkNoBNEgDrRU4648ekhQAAAABJRU5ErkJggg==","hud":{"hotbar":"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","hotbar_selection":"iVBORw0KGgoAAAANSUhEUgAAABgAAAAXCAMAAAAm/38fAAAA0lBMVEUAAAAEBARfbVyhsp3V6NBgbl1mdGOaq5afsJtebFvY69Pa7dX3+fdbaVhcallVY1KdrpnT5s5WZFOgsZxYZlWis56puqWrvKfP4srR5MxZZ1Zhb15kcmFaaFdndWT////W6dFlc2Ker5pte2qjtJ+ktaCltqGouaRufGuqu6aQoYyVppGuv6rK3cXN4MjO4cmZqpXQ48sAAADS5c2brJfU58+crZjc79fX6tJodmWsvahda1rd8Nje8dni9d329vZUYlH4+vj8/Pz8/vz9/f1icF/cDz9AAAAAAnRSTlMArkf9Q9cAAADTSURBVHhedc9FssRADAPQRHIYhpnnMzMz3f9K3z2z607k5SuVyt51TTx/8fuRv/6IXNxJJpLKuWjoe/43yVuSndOIx72IEXnERCHnBF2MEwB/CAq8AAf7UFgQnpURDcizA+8MDbgN4aoOoHBWCTWNvoFl34GU7erGG58UMhbuxkxBdhvV4w+cV4Nwx4H7rmk0Jw4w2Dz4acNwb6XQOpnZ8LjdiEsbvuKGwpJXLZF0OJIb2STL822DHEQ98nLAJsm1XtwxQGA6HZdAOIcmCXGIduD/AwI4EoJuXPIDAAAAAElFTkSuQmCC"},"swirls":["iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAQAAABuBnYAAAAAI0lEQVR42mMgFvz/fxUIEVwoEygEE4DgzahqoAIIMOk/VuMBMuUUaG4C2KsAAAAASUVORK5CYII=","iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAQAAABuBnYAAAAALUlEQVR42mMAgc3/J/1nAAMolwEZXAVz/wMBksB/qCCKCgiGC8FVwJhgM7ADAAbVIDJtDsEIAAAAAElFTkSuQmCC","iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAQAAABuBnYAAAAAK0lEQVR42mOAgP//rwIhkAHjQmigEIQLISFCYCYCb4YIIDROgmoCAwYiAQAVPiJ8KNEn4QAAAABJRU5ErkJggg==","iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAQAAABuBnYAAAAAK0lEQVR42mPAAf6DARIXiZ4EJP5DMZjcjMSBCEA5CEGgELpZDFf/AyFUDQDnKiwEOraTEwAAAABJRU5ErkJggg=="],"glintItems":["wooden_sword","stone_sword","copper_sword","iron_sword","golden_sword","diamond_sword","netherite_sword","wooden_pickaxe","stone_pickaxe","copper_pickaxe","iron_pickaxe","golden_pickaxe","diamond_pickaxe","netherite_pickaxe","wooden_shovel","stone_shovel","copper_shovel","iron_shovel","golden_shovel","diamond_shovel","netherite_shovel","wooden_axe","stone_axe","copper_axe","iron_axe","golden_axe","diamond_axe","netherite_axe","wooden_hoe","stone_hoe","copper_hoe","iron_hoe","golden_hoe","diamond_hoe","netherite_hoe","mace","bow","crossbow","flint_and_steel","shears","brush","fishing_rod","compass_16","carrot_on_a_stick"],"patterns":["bolt","coast","dune","eye","flow","host","raiser","rib","sentry","shaper","silence","snout","spire","tide","vex","ward","wayfinder","wild"],"inlays":["amethyst","copper","diamond","emerald","gold","iron","lapis","netherite","quartz","redstone","resin"],"cape":[[[5,0,0,0.171875,0],[-5,0,0,0.015625,0],[-5,0,-1,0.015625,0.03125],[5,0,-1,0.171875,0.03125]],[[5,16,-1,0.328125,0.03125],[-5,16,-1,0.171875,0.03125],[-5,16,0,0.171875,0],[5,16,0,0.328125,0]],[[-5,0,-1,0.015625,0.03125],[-5,0,0,0,0.03125],[-5,16,0,0,0.53125],[-5,16,-1,0.015625,0.53125]],[[5,0,-1,0.171875,0.03125],[-5,0,-1,0.015625,0.03125],[-5,16,-1,0.015625,0.53125],[5,16,-1,0.171875,0.53125]],[[5,0,0,0.1875,0.03125],[5,0,-1,0.171875,0.03125],[5,16,-1,0.171875,0.53125],[5,16,0,0.1875,0.53125]],[[-5,0,0,0.34375,0.03125],[5,0,0,0.1875,0.03125],[5,16,0,0.1875,0.53125],[-5,16,0,0.34375,0.53125]]],"armor":["leather","chainmail","iron","copper","gold","diamond","netherite"],"pieces":["helmet","chestplate","leggings","boots"],"materials":["wooden","stone","copper","iron","golden","diamond","netherite"],"tools":["sword","pickaxe","shovel","axe","hoe"],"extra":["mace","bow","crossbow","ender_pearl","ender_eye","snowball","egg","totem_of_undying","blaze_rod","diamond","emerald","amethyst_shard","golden_carrot","carrot","bone","name_tag","wheat","honey_bottle","flint_and_steel","cooked_beef","potato","shears","brush","fishing_rod","spyglass","compass_16","clock_00","lead","bucket","water_bucket","lava_bucket","milk_bucket","torch","lantern","book","apple","bread","cookie","melon_slice","poppy","firework_rocket","golden_apple","tropical_fish_bucket","music_disc_cat","end_crystal","experience_bottle","wind_charge","chorus_fruit","fire_charge","honeycomb","map","writable_book","paper","feather","pumpkin_pie","music_disc_otherside","music_disc_pigstep","glow_berries","sweet_berries","redstone","repeater","comparator","cooked_chicken","cooked_cod","rabbit_stew","music_disc_13","glow_ink_sac","tropical_fish","pufferfish","axolotl_bucket","carrot_on_a_stick","cod","redstone_torch","slime_ball","wheat_seeds","baked_potato","beetroot_soup","arrow","string","gunpowder","iron_ingot","gold_ingot"],"held":{"wooden_sword":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"stone_sword":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"copper_sword":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"iron_sword":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"golden_sword":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"diamond_sword":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"netherite_sword":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"wooden_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"stone_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"copper_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"iron_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"golden_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"diamond_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"netherite_pickaxe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"wooden_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"stone_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"copper_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"iron_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"golden_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"diamond_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"netherite_shovel":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"wooden_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"stone_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"copper_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"iron_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"golden_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"diamond_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"netherite_axe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"wooden_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"stone_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"copper_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"iron_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"golden_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"diamond_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"netherite_hoe":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"mace":[[[0,4,1],[0,-90,55],[1,1,1]],[[0,4,1],[0,90,-55],[1,1,1]]],"bow":[[[-1,-2,2.5],[-80,260,-40],[0.9,0.9,0.9]],[[-1,-2,2.5],[-80,-280,40],[0.9,0.9,0.9]]],"crossbow":[[[2,0.1,-3],[-90,0,-60],[0.9,0.9,0.9]],[[2,0.1,-3],[-90,0,30],[0.9,0.9,0.9]]],"ender_pearl":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"ender_eye":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"snowball":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"egg":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"totem_of_undying":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"blaze_rod":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"diamond":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"emerald":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"amethyst_shard":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"golden_carrot":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"carrot":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"bone":[[[0,4,0.5],[0,-90,55],[0.85,0.85,0.85]],[[0,4,0.5],[0,90,-55],[0.85,0.85,0.85]]],"name_tag":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"wheat":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"honey_bottle":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"flint_and_steel":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"cooked_beef":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"potato":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"shears":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"brush":[[[0,4,0],[0,0,45],[0.9,0.9,0.9]],[[0,4,0],[0,0,-45],[0.9,0.9,0.9]]],"fishing_rod":[[[0,4,2.5],[0,90,55],[0.85,0.85,0.85]],[[0,4,2.5],[0,-90,-55],[0.85,0.85,0.85]]],"spyglass":[[[0,-2,0],[0,0,0],[1,1,1]],[[0,-2,0],[0,0,0],[1,1,1]]],"compass_16":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"clock_00":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"lead":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"water_bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"lava_bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"milk_bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"torch":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"lantern":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"book":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"apple":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"bread":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"cookie":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"melon_slice":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"poppy":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"firework_rocket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"golden_apple":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"tropical_fish_bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"music_disc_cat":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"end_crystal":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"experience_bottle":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"wind_charge":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"chorus_fruit":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"fire_charge":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"honeycomb":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"map":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"writable_book":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"paper":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"feather":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"pumpkin_pie":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"music_disc_otherside":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"music_disc_pigstep":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"glow_berries":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"sweet_berries":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"redstone":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"repeater":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"comparator":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"cooked_chicken":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"cooked_cod":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"rabbit_stew":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"music_disc_13":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"glow_ink_sac":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"tropical_fish":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"pufferfish":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"axolotl_bucket":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"carrot_on_a_stick":[[[0,4,2.5],[0,90,55],[0.85,0.85,0.85]],[[0,4,2.5],[0,-90,-55],[0.85,0.85,0.85]]],"cod":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"redstone_torch":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"slime_ball":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"wheat_seeds":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"baked_potato":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"beetroot_soup":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"arrow":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"string":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"gunpowder":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"iron_ingot":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]],"gold_ingot":[[[0,3,1],[0,0,0],[0.55,0.55,0.55]],[[0,3,1],[0,0,0],[0.55,0.55,0.55]]]},"scope":[{"lo":[7,8.5,7],"hi":[9,13.5,9],"faces":{"north":[0,2,2,7],"east":[0,2,2,7],"south":[0,2,2,7],"west":[0,2,2,7],"up":[0,0,2,2]}},{"lo":[6.9,2.4,6.9],"hi":[9.1,8.6,9.1],"faces":{"north":[0,7,2,13],"east":[0,7,2,13],"south":[0,7,2,13],"west":[0,7,2,13],"up":[0,5,2,7],"down":[0,13,2,15]}}],"offsets":{"prop_carved_pumpkin":[0,704],"prop_pumpkin_top":[16,704],"prop_pumpkin_side":[32,704],"prop_oak_log":[48,704],"prop_cobblestone":[64,704],"prop_spruce_planks":[80,704],"prop_red_wool":[96,704],"prop_hay_block_side":[112,704],"prop_gold_block":[128,704],"prop_diamond_block":[144,704],"prop_brown_wool":[160,704],"humanoid_leather":[0,0],"humanoid_leggings_leather":[64,0],"humanoid_chainmail":[128,0],"humanoid_leggings_chainmail":[192,0],"humanoid_iron":[0,32],"humanoid_leggings_iron":[64,32],"humanoid_copper":[128,32],"humanoid_leggings_copper":[192,32],"humanoid_gold":[0,64],"humanoid_leggings_gold":[64,64],"humanoid_diamond":[128,64],"humanoid_leggings_diamond":[192,64],"humanoid_netherite":[0,96],"humanoid_leggings_netherite":[64,96],"humanoid_leather_overlay":[128,96],"humanoid_leggings_leather_overlay":[192,96],"humanoid_turtle_scute":[0,128],"humanoid_elytra":[64,128],"slot_helmet":[176,704],"slot_chestplate":[192,704],"slot_leggings":[208,704],"slot_boots":[224,704],"slot_pickaxe":[240,704],"leather_helmet":[0,720],"leather_chestplate":[16,720],"leather_leggings":[32,720],"leather_boots":[48,720],"chainmail_helmet":[64,720],"chainmail_chestplate":[80,720],"chainmail_leggings":[96,720],"chainmail_boots":[112,720],"iron_helmet":[128,720],"iron_chestplate":[144,720],"iron_leggings":[160,720],"iron_boots":[176,720],"copper_helmet":[192,720],"copper_chestplate":[208,720],"copper_leggings":[224,720],"copper_boots":[240,720],"gold_helmet":[0,736],"gold_chestplate":[16,736],"gold_leggings":[32,736],"gold_boots":[48,736],"diamond_helmet":[64,736],"diamond_chestplate":[80,736],"diamond_leggings":[96,736],"diamond_boots":[112,736],"netherite_helmet":[128,736],"netherite_chestplate":[144,736],"netherite_leggings":[160,736],"netherite_boots":[176,736],"turtle_helmet":[192,736],"wooden_sword":[208,736],"stone_sword":[224,736],"copper_sword":[240,736],"iron_sword":[0,752],"golden_sword":[16,752],"diamond_sword":[32,752],"netherite_sword":[48,752],"wooden_pickaxe":[64,752],"stone_pickaxe":[80,752],"copper_pickaxe":[96,752],"iron_pickaxe":[112,752],"golden_pickaxe":[128,752],"diamond_pickaxe":[144,752],"netherite_pickaxe":[160,752],"wooden_shovel":[176,752],"stone_shovel":[192,752],"copper_shovel":[208,752],"iron_shovel":[224,752],"golden_shovel":[240,752],"diamond_shovel":[0,768],"netherite_shovel":[16,768],"wooden_axe":[32,768],"stone_axe":[48,768],"copper_axe":[64,768],"iron_axe":[80,768],"golden_axe":[96,768],"diamond_axe":[112,768],"netherite_axe":[128,768],"wooden_hoe":[144,768],"stone_hoe":[160,768],"copper_hoe":[176,768],"iron_hoe":[192,768],"golden_hoe":[208,768],"diamond_hoe":[224,768],"netherite_hoe":[240,768],"mace":[0,784],"bow":[16,784],"crossbow":[32,784],"ender_pearl":[48,784],"ender_eye":[64,784],"snowball":[80,784],"egg":[96,784],"totem_of_undying":[112,784],"blaze_rod":[128,784],"diamond":[144,784],"emerald":[160,784],"amethyst_shard":[176,784],"golden_carrot":[192,784],"carrot":[208,784],"bone":[224,784],"name_tag":[240,784],"wheat":[0,800],"honey_bottle":[16,800],"flint_and_steel":[32,800],"cooked_beef":[48,800],"potato":[64,800],"shears":[80,800],"brush":[96,800],"fishing_rod":[112,800],"spyglass":[128,800],"spyglass_model":[144,800],"compass_16":[160,800],"clock_00":[176,800],"lead":[192,800],"bucket":[208,800],"water_bucket":[224,800],"lava_bucket":[240,800],"milk_bucket":[0,816],"torch":[16,816],"lantern":[32,816],"book":[48,816],"apple":[64,816],"bread":[80,816],"cookie":[96,816],"melon_slice":[112,816],"poppy":[128,816],"firework_rocket":[144,816],"golden_apple":[160,816],"tropical_fish_bucket":[176,816],"music_disc_cat":[192,816],"end_crystal":[208,816],"experience_bottle":[224,816],"wind_charge":[240,816],"chorus_fruit":[0,832],"fire_charge":[16,832],"honeycomb":[32,832],"map":[48,832],"writable_book":[64,832],"paper":[80,832],"feather":[96,832],"pumpkin_pie":[112,832],"music_disc_otherside":[128,832],"music_disc_pigstep":[144,832],"glow_berries":[160,832],"sweet_berries":[176,832],"redstone":[192,832],"repeater":[208,832],"comparator":[224,832],"cooked_chicken":[240,832],"cooked_cod":[0,848],"rabbit_stew":[16,848],"music_disc_13":[32,848],"glow_ink_sac":[48,848],"tropical_fish":[64,848],"pufferfish":[80,848],"axolotl_bucket":[96,848],"carrot_on_a_stick":[112,848],"cod":[128,848],"redstone_torch":[144,848],"slime_ball":[160,848],"wheat_seeds":[176,848],"baked_potato":[192,848],"beetroot_soup":[208,848],"arrow":[224,848],"string":[240,848],"gunpowder":[0,864],"iron_ingot":[16,864],"gold_ingot":[32,864],"glint_armor":[0,256],"glint_item":[128,256],"trim_humanoid_bolt":[0,384],"trim_humanoid_coast":[64,384],"trim_humanoid_dune":[128,384],"trim_humanoid_eye":[192,384],"trim_humanoid_flow":[0,416],"trim_humanoid_host":[64,416],"trim_humanoid_raiser":[128,416],"trim_humanoid_rib":[192,416],"trim_humanoid_sentry":[0,448],"trim_humanoid_shaper":[64,448],"trim_humanoid_silence":[128,448],"trim_humanoid_snout":[192,448],"trim_humanoid_spire":[0,480],"trim_humanoid_tide":[64,480],"trim_humanoid_vex":[128,480],"trim_humanoid_ward":[192,480],"trim_humanoid_wayfinder":[0,512],"trim_humanoid_wild":[64,512],"trim_humanoid_leggings_bolt":[128,512],"trim_humanoid_leggings_coast":[192,512],"trim_humanoid_leggings_dune":[0,544],"trim_humanoid_leggings_eye":[64,544],"trim_humanoid_leggings_flow":[128,544],"trim_humanoid_leggings_host":[192,544],"trim_humanoid_leggings_raiser":[0,576],"trim_humanoid_leggings_rib":[64,576],"trim_humanoid_leggings_sentry":[128,576],"trim_humanoid_leggings_shaper":[192,576],"trim_humanoid_leggings_silence":[0,608],"trim_humanoid_leggings_snout":[64,608],"trim_humanoid_leggings_spire":[128,608],"trim_humanoid_leggings_tide":[192,608],"trim_humanoid_leggings_vex":[0,640],"trim_humanoid_leggings_ward":[64,640],"trim_humanoid_leggings_wayfinder":[128,640],"trim_humanoid_leggings_wild":[192,640],"swatch_amethyst":[0,672],"swatch_copper":[0,673],"swatch_copper_darker":[0,674],"swatch_diamond":[0,675],"swatch_diamond_darker":[0,676],"swatch_emerald":[0,677],"swatch_gold":[0,678],"swatch_gold_darker":[0,679],"swatch_iron":[0,680],"swatch_iron_darker":[0,681],"swatch_lapis":[0,682],"swatch_netherite":[0,683],"swatch_netherite_darker":[0,684],"swatch_quartz":[0,685],"swatch_redstone":[0,686],"swatch_resin":[0,687],"swatch_trim_palette":[0,688]},"atlas":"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"};
const equipmentSlots=[...kit.pieces,'right','left'];
const emptyGear=()=>({helmet:'',chestplate:'',leggings:'',boots:'',right:'',left:'',rightGrip:{},leftGrip:{},dye:'#a06540',enchanted:false,trim:'',inlay:'diamond',cape:true,opacity:100});
let gear=people.map(emptyGear),draftGear=null,gearSlot=0,kitPixels,kitImage;
const hasGear=outfit=>equipmentSlots.some(k=>outfit[k]);
const kitReady=picture('data:image/png;base64,'+kit.atlas).then(im=>{kitImage=im;kitPixels=pixels(im)});
async function unpackSetDepth(encoded){
 const data=new Uint16Array(await unpack(bytes(encoded),0));
 if(data.length!==1920*1080)throw Error('Bad room depth');
 for(let i=0;i<data.length;i+=1920)for(let j=i+1;j<i+1920;j++)data[j]+=data[j-1];
 return data
}
function shadeAt(player,x,y){
 const n=player.aw,ox=Math.floor((x+.5)*n/64),oy=Math.floor((y+.5)*n/64),i=4*(ox+oy*n);
 return player.atlas.subarray(i,i+3)
}
function kitPixel(name,x,y){
 const [u,v]=kit.offsets[name],k=4*(u+x+256*(v+y));
 return kitPixels[k+3]<100?null:[kitPixels[k],kitPixels[k+1],kitPixels[k+2]]
}
function armorTex(tier,legs,x,y,dye,pattern,inlay){
 const skin=legs?'humanoid_leggings_':'humanoid_';
 const base=kitPixel(skin+tier,x,y);
 if(base&&pattern){
  const pixel=kitPixel('trim_'+skin+pattern,x,y);
  if(pixel){
   const palette='swatch_'+inlay+(tier===inlay&&kit.offsets['swatch_'+inlay+'_darker']?'_darker':'');
   for(let n=0;n<8;n++){
    const original=kitPixel('swatch_trim_palette',n,0);
    if(original&&original.every((c,i)=>c===pixel[i]))return kitPixel(palette,n,0)
   }
  }
 }
 if(tier!=='leather')return base;
 const detail=kitPixel(skin+'leather_overlay',x,y);
 if(!base||detail)return detail;
 return base.map((c,i)=>Math.round(c*dye[i]/255))
}
// A placement override belongs to this scene and pose, not to every
// subsequent pose where the same player may have a different arm angle.
function gripKey(slot=gearSlot){
 return (pack[sceneIndex].gripIndex??sceneIndex)+'/'+take+'/'+now.players.find(p=>p.slot===slot).spot
}
const defaultGrip=[0,0,0,0,0,0];
function gripAt(eq,hand,slot=gearSlot){return eq[hand+'Grip'][gripKey(slot)]||defaultGrip}
function rotateXYZ(x,y,z){
 const d=Math.PI/180,cx=Math.cos(x*d),sx=Math.sin(x*d),cy=Math.cos(y*d),sy=Math.sin(y*d),cz=Math.cos(z*d),sz=Math.sin(z*d);
 return (a,b,c)=>{
  const h=cz*a-sz*b,k=sz*a+cz*b,l=cy*c-sy*h;
  return [cy*h+sy*c,cx*k-sx*l,sx*k+cx*l]
 }
}
function handPoint(name,left,grip){
 const [t,r,scale]=kit.held[name][+left],sign=left?-1:1;
 // Java ItemTransform reflects X translation and the Y and Z angles
 // for the left hand, including when the pack specifies a left transform.
 const model=rotateXYZ(r[0],r[1]*sign,r[2]*sign);
 const [side,forward,along,pitch,yaw,roll]=grip;
 const adjust=rotateXYZ(-pitch,-roll,yaw);
 // ItemInHandLayer translates by (+/-1,2,-10) after -90 X, 180 Y.
 // The exported frame is centered on the arm, 4 px below the shoulder.
 // Its X already includes Java's half-pixel correction for Slim.
 return (x,y,z)=>{
  const [a,b,c]=model((x-8)*scale[0],(y-8)*scale[1],(z-8)*scale[2]);
  const [i,j,k]=adjust(-a-t[0]*sign,-b-t[1],c+t[2]);
  return [i+side,j-2-forward,k-6+along]
 }
}
// Freeze the two Java glint textures at a fixed phase so PNG and preview agree.
function glintPixel(col,u,v,offset){
 const idx=4*(offset+(Math.floor(u)&127)+256*(256+(Math.floor(v)&127)));
 let out=0xff000000;
 for(let k=0;k<3;k++){
  const src=kitPixels[idx+k];
  out|=Math.min(255,((col>>>(k*8))&255)+Math.round(src*src/255))<<(k*8)
 }
 return out
}
const costumeIDs=new Set(['inventory','setpumpkin','setcrown','setfine','setbrew']);
const hasCostume=()=>costumeIDs.has(sceneKey());
const sceneCostume=()=>presetItems.checked&&hasCostume()?sceneKey():'';
function gearMesh(player,outfit,arm){
 const cape=outfit.cape&&people[player.slot].skin?.cape;
 const key=arm+!!now.rig.wings+sceneCostume()+JSON.stringify(outfit);
 if(player.gearCache?.key===key&&player.gearCache.cape===cape)return player.gearCache;
 const frames=now.rig.frames[player.spot],lens=now.rig.focal,verts=[],tris=[],colors=[],glint=[];
 const dye=outfit.dye.slice(1).match(/../g).map(h=>parseInt(h,16));
 const project=(ref,x,y,z)=>{
  const [o,a,b,c]=ref;
  const d=o[2]+a[2]*x+b[2]*y+c[2]*z,f=lens/d;
  return [1920+(o[0]+a[0]*x+b[0]*y+c[0]*z)*f,1080+(o[1]+a[1]*x+b[1]*y+c[1]*z)*f,(d-now.zMin)*now.zFactor]
 };
 function face(points,pixel,light,brightness,tx,ty,item=false,eligible=true){
  let at=verts.length/5;
  for(let j=0;j<4;j++){
   const v=points[j];
   let u=0,w=0;
   if(outfit.enchanted&&eligible){
    const x=(tx+(j===1||j===2?1:0))*(item?4:.32),y=(ty+(j>=2?1:0))*(item?4:.64);
    u=x*.98480775-y*.17364818;w=x*.17364818+y*.98480775
   }
   verts.push(v[0],v[1],v[2],u,w)
  }
  tris.push(at,at+1,at+2,at,at+2,at+3);
  if(outfit.enchanted){const layer=eligible?(item?128:0):255;glint.push(layer,layer)}
  let rgba=0xff000000;
  for(let k=0;k<3;k++){
   const channel=tone[(pixel[k]<<8)+light[k]]*brightness;
   rgba|=Math.min(255,Math.round(channel))<<(k*8)
  }
  colors.push(rgba,rgba)
 }
 // Each armor texel is a quad on an inflated cuboid. The inner and outer
 // sheets use different offsets so boots sit outside leggings at the ankle.
 function armor(part,slot,ref,uv,lightUV,w,d,h,inflate,mirror=false){
  const tier=outfit[slot];if(!tier)return;
  const slim=part==='arm'&&arm==='slim';
  const X=(slim?1.5:w/2)+inflate,Y=d/2+inflate,Z=h/2+inflate;
  function panel(a,b,c,cols,rows,du,dv,index){
   const rx=slim&&[0,1,4,5].includes(index)?3:cols;
   const u0=lightUV[0]+(slim?[d,d*2+3,0,d+3,d,d+3][index]:du);
   const at=(i,j)=>{
    const p=a.map((v,k)=>v+(b[k]-v)*i/cols+(c[k]-v)*j/rows);
    return project(ref,mirror?-p[0]:p[0],p[1],p[2])
   };
   for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const tex=armorTex(tier,slot==='leggings',uv[0]+du+i,uv[1]+dv+j,dye,outfit.trim,outfit.inlay);
    if(!tex)continue;
    const ij=mirror&&(index===0||index===1||index>3)?cols-i-1:i;
    const tx=mirror&&(index===2||index===3)?lightUV[0]+(index===2?d+(slim?3:w):0)+cols-i-1:u0+Math.floor((ij+.5)*rx/cols);
    const lit=shadeAt(player,tx,lightUV[1]+dv+j);
    face([at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1)],tex,lit,1.035,uv[0]+du+i,uv[1]+dv+j)
   }
  }
  panel([-X,-Y,Z],[X,-Y,Z],[-X,-Y,-Z],w,h,d,d,0);
  panel([X,Y,Z],[-X,Y,Z],[X,Y,-Z],w,h,2*d+w,d,1);
  panel([-X,Y,Z],[-X,-Y,Z],[-X,Y,-Z],d,h,0,d,2);
  panel([X,-Y,Z],[X,Y,Z],[X,-Y,-Z],d,h,d+w,d,3);
  panel([-X,Y,Z],[X,Y,Z],[-X,-Y,Z],w,d,d,0,4);
  panel([-X,-Y,-Z],[X,-Y,-Z],[-X,Y,-Z],w,d,d+w,0,5)
 }
 // Editor props are rigid attachments in the same pixel coordinates as armor.
 // Each face samples its own light from the skin bake, including the back.
 const costume=sceneCostume(),body=frames.Body,head=frames.Head;
 function box(ref,x,y,z,w,d,h,tex){
  const panel=(a,u,v,side)=>{
   const texture=Array.isArray(tex)&&typeof tex[0]==='string'?tex[side]||tex[1]:tex;
   const uv=ref===body?[[23,23],[35,23],[17,23],[29,23],[23,18],[31,18]]:[[11,11],[27,11],[4,11],[19,11],[11,4],[19,4]];
   // Skin faces hidden against the torso can bake nearly black. Their
   // attachments sit outside that contact shadow and receive room light.
   const baked=shadeAt(player,...uv[side]);
   const fill=shadeAt(player,11,11);
   const light=baked.map((v,i)=>Math.min(204,Math.round(.66*Math.max(116,v)+.34*Math.max(110,fill[i]))));
   const paint=typeof texture==='string',nx=paint?Math.min(16,Math.max(1,Math.round(Math.hypot(...u)))):1,ny=paint?Math.min(16,Math.max(1,Math.round(Math.hypot(...v)))):1;
   const point=(i,j)=>project(ref,...a.map((q,k)=>q+i*u[k]/nx+j*v[k]/ny));
   for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
    const tx=nx>10?Math.floor((i+.5)*16/nx):i,ty=ny>10?Math.floor((j+.5)*16/ny):j;
    const pixel=paint?kitPixel('prop_'+texture,tx,ty):texture;
    if(pixel)face([point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1)],pixel,light,[1,.97,.93,.94,1.06,.78][side],0,0,true,false)
   }
  };
  const X=x+w,Y=y+d,Z=z+h;
  panel([x,y,Z],[w,0,0],[0,0,-h],0);panel([X,Y,Z],[-w,0,0],[0,0,-h],1);
  panel([x,Y,Z],[0,-d,0],[0,0,-h],2);panel([X,y,Z],[0,d,0],[0,0,-h],3);
  panel([x,Y,Z],[w,0,0],[0,-d,0],4);panel([x,y,z],[w,0,0],[0,d,0],5)
 }
 const strap=[98,56,35],gold=[247,164,38],leather=[187,108,57];
 if(costume==='inventory'){
  box(body,-5,2.45,-6,10,6,13,'brown_wool');
  box(body,-4,8.45,-5,8,1.7,5,leather);
  box(body,-5,8.45,2,10,1,4,leather);
  for(const x of [-3.5,2.5]){
   box(body,x,-2.7,-4,1,.6,10,strap);box(body,x,9.5,0,1,.7,6,strap);box(body,x,10.21,.15,1,.6,1.45,gold)
  }
  box(body,-6,5.6,7,4,4,4,'cobblestone');box(body,-2,5.7,7,4,4,5,'oak_log');box(body,2,5.6,7,4,4,3,'spruce_planks');
  box(body,-6,9.6,5,12,3.6,3.6,'red_wool');
  for(const x of [-4,3])box(body,x,9.5,4.88,1,3.9,3.85,strap)
 }
 if(costume==='setpumpkin'&&!outfit.helmet)
  box(head,-7,-7,-6,14,14,14,['carved_pumpkin','pumpkin_side','pumpkin_side','pumpkin_side','pumpkin_top','pumpkin_top']);
 if(costume==='setcrown'&&!outfit.helmet){
  box(head,-5,-5,2,10,10,2,'gold_block');
  for(const x of [-5,-1,3])for(const y of [-5,3])box(head,x,y,4,2,2,x===-1?3:2,gold);
  box(head,-1,-5.4,2.5,2,.55,2,[27,216,233])
 }
 if(costume==='setfine'&&!outfit.helmet){
  box(head,-4.7,-4.7,4,9.4,9.4,.6,strap);box(head,-3,-3,4.6,6,6,2.3,leather);box(head,-3.05,-3.05,4.65,6.1,6.1,.68,[39,29,27])
 }
 if(costume==='setbrew'&&!outfit.chestplate){
  const cloth=[41,92,69];
  box(body,-3,-2.74,-6,6,.48,9,cloth);box(body,-4,-2.8,-6,8,.45,5,cloth);
  for(const x of [-3,2])box(body,x,-2.64,3,1,.42,3,leather);
  box(body,-1,-3.02,.2,2,.36,1.3,[248,212,161])
 }
 // The Java elytra is an attachment, so it follows slot edits and shares
 // the same depth buffer with skins, armor and the race gates.
 // Java's cape hangs from the back of the torso. Wings use the
 // equipped cape's elytra pixels in flight, on the same hinged mesh.
 const cloth=now.rig.wings||(costume!=='inventory'&&cape&&kit.cape.map(q=>q.map(([x,y,z,u,v])=>[-x,2.43-z+y*.32+(outfit.chestplate?1:0),6-y*.948,u*64,v*32])));
 if(cloth){
  const light=shadeAt(player,22,23);
  for(const q of cloth){
   const [o,a,,b]=q;
   const width=Math.round(Math.hypot(a[3]-o[3],a[4]-o[4]));
   const height=Math.round(Math.hypot(b[3]-o[3],b[4]-o[4]));
   if(!width||!height)continue;
   const at=(i,j,k)=>o[k]+(a[k]-o[k])*i/width+(b[k]-o[k])*j/height;
   const point=(i,j)=>project(frames.Body,at(i,j,0),at(i,j,1),at(i,j,2));
   for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const u=Math.floor(at(x+.5,y+.5,3)),v=Math.floor(at(x+.5,y+.5,4));
    const offset=4*(u+v*64);
    const px=cape&&cape[offset+3]>99?[cape[offset],cape[offset+1],cape[offset+2]]:now.rig.wings?kitPixel('humanoid_elytra',u,v):null;
    if(px)face([point(x,y),point(x+1,y),point(x+1,y+1),point(x,y+1)],px,light,width>4&&height>4?1.08:.74,u,v,false,!!now.rig.wings)
   }
  }
 }
 armor('head','helmet',frames.Head,[0,0],[0,0],8,8,8,1);
 armor('body','chestplate',frames.Body,[16,16],[16,16],8,4,12,1);
 armor('body','leggings',frames.Body,[16,16],[16,16],8,4,12,.51);
 for(const side of ['R','L']){
  const left=side==='L',a=frames['Arm.'+side+(arm==='slim'?'s':'')],leg=frames['Leg.'+side];
  const armUV=left?[32,48]:[40,16],legUV=left?[16,48]:[0,16];
  armor('arm','chestplate',a,[40,16],armUV,4,4,12,1,left);
  armor('leg','leggings',leg,[0,16],legUV,4,4,12,.54,left);
  armor('leg','boots',leg,[0,16],legUV,4,4,12,1,left);
  const hand=left?'left':'right',name=outfit[hand];if(!name)continue;
  const eligible=kit.glintItems.includes(name);
  const local=handPoint(name,left,gripAt(outfit,hand,player.slot));
  const point=(x,y,z)=>project(a,...local(x,y,z));
  const lit=shadeAt(player,armUV[0]+5,armUV[1]+13);
  if(name==='spyglass'){
   // The held spyglass uses two actual boxes. Its flat icon is GUI-only.
   for(const {lo,hi,faces} of kit.scope){
    const [x,y,z]=lo,[X,Y,Z]=hi;
    const panels={
     north:[[X,Y,z],[x,Y,z],[X,y,z]],south:[[x,Y,Z],[X,Y,Z],[x,y,Z]],
     east:[[X,Y,Z],[X,Y,z],[X,y,Z]],west:[[x,Y,z],[x,Y,Z],[x,y,z]],
     up:[[x,Y,z],[X,Y,z],[x,Y,Z]],down:[[x,y,Z],[X,y,Z],[x,y,z]]
    };
    for(const [key,[u,v,U,V]] of Object.entries(faces)){
     const [o,h,l]=panels[key];
     const at=(i,j)=>point(...o.map((e,k)=>e+(h[k]-e)*(i-u)/(U-u)+(l[k]-e)*(j-v)/(V-v)));
     for(let j=v;j<V;j++)for(let i=u;i<U;i++)
      face([at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1)],kitPixel('spyglass_model',i,j),lit,key==='down'?.72:1,i,j,true,eligible)
    }
   }
   continue
  }
  // Build separate front, back and stepped side surfaces on the Java pixel
  // grid. Keep the original third-person transform, left hand and grip offsets.
  const get=(x,y)=>x<0||x>=16||y<0||y>=16?null:kitPixel(name,x,y);
  const thick=/apple|snowball|egg|ender_|diamond$|emerald|potato|slime_ball|wind_charge|fire_charge|heart/.test(name);
  const pail=/bucket|lantern|stew|soup|bottle/.test(name);
  const tool=/_pickaxe|_axe|_shovel|_hoe|sword|rod|bow|shears|torch|mace|brush/.test(name);
  const disc=/music_disc|paper|map|feather|poppy/.test(name);
  const widths=new Float32Array(256);
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){
   if(!get(x,y))continue;
   let radius=1;
   while(radius<7&&get(x-radius,y)&&get(x+radius,y)&&get(x,y-radius)&&get(x,y+radius))radius++;
   const half=disc?.55:thick?Math.min(5,1+radius*.85):pail?(y<4?1.25:Math.min(4.5,1+Math.min(x,15-x))):
     name==='totem_of_undying'?(y<7?2.5:y<10?1.25:1.75):
     tool?(/sword/.test(name)&&x-y>0?.72:Math.min(1.85,.62+.36*radius)):
     name.includes('book')?1.7:Math.min(3,.65+.55*radius);
   widths[x+16*y]=half
  }
  if(name==='end_crystal'){
   // A rotated glass cage, a smaller inner cage and a lit core.
   function crystalBox(o,d,rgb,br,angle){
    const turn=rotateXYZ(35,angle,45);
    const q=(i,j,k)=>point(...turn(...[i,j,k].map((v,l)=>o[l]+d[l]*v)).map(v=>8+v));
    for(let axis=0;axis<3;axis++)for(const s of [-1,1]){
     const at=(u,v)=>{const p=[];p[axis]=s;p[(axis+1)%3]=u;p[(axis+2)%3]=v;return q(...p)};
     face([at(-1,-1),at(-1,1),at(1,1),at(1,-1)],rgb,lit,br*[.78,1,.93][axis],axis,1,true,eligible)
    }
   }
   crystalBox([0,0,0],[2.3,2.3,2.3],[251,101,202],1.35,16);
   for(const r of [3.4,4.8])for(let i=0;i<3;i++)for(const a of [-1,1])for(const b of [-1,1]){
    const o=[0,0,0],d=[.29,.29,.29];d[i]=r;o[(i+1)%3]=a*r;o[(i+2)%3]=b*r;
    crystalBox(o,d,r>4?[209,243,255]:[233,193,252],1.1,r>4?0:42)
   }
   continue
  }
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){
   const rgb=get(x,y);if(!rgb)continue;
   const radius=widths[x+16*y];
   const corners=[[x,y],[x+1,y],[x+1,y+1],[x,y+1]];
   const plane=z=>corners.map(([i,j])=>point(i,16-j,8+z));
   const front=plane(radius),back=plane(-radius);
   face(front,rgb,lit,1,x,y,true,eligible);face(back,rgb,lit,.96,x,y,true,eligible);
   for(let j=0;j<4;j++){
    const [dx,dy]=[[0,-1],[1,0],[0,1],[-1,0]][j];
    const near=get(x+dx,y+dy)?widths[(x+dx)+16*(y+dy)]:0;
    if(near>=radius)continue;
    const n=(j+1)%4,shade=[1.06,.82,.62,.9][j];
    const join=(a,b)=>face([a[j],a[n],b[n],b[j]],rgb,lit,shade,x,y,true,eligible);
    if(near){join(front,plane(near));join(plane(-near),back)}
    else join(front,back)
   }
  }
 }
 const data={key,cape,player,pos:new Float32Array(verts),tri:new Uint32Array(tris),paint:new Uint32Array(colors),glint:outfit.enchanted?new Uint8Array(glint):null,ranges:[[0,colors.length]]};
 player.gearCache=data;
 return data
}


const gearLabels={helmet:'Helmet',chestplate:'Chestplate',leggings:'Leggings',boots:'Boots',right:'Right hand',left:'Left hand',compass_16:'Compass',clock_00:'Clock',turtle_scute:'Turtle shell'};
function gearName(id){return gearLabels[id]||id.replaceAll('_',' ').replace(/^./,c=>c.toUpperCase())}
function armorIcon(tier,slot){
 if(!tier)return 'slot_'+slot;
 return tier==='turtle_scute'?'turtle_helmet':tier+'_'+slot
}
function gearIcon(c,id){
 const ctx=c.getContext('2d'),[x,y]=kit.offsets[id];ctx.clearRect(0,0,16,16);
 ctx.imageSmoothingEnabled=false;ctx.drawImage(kitImage,x,y,16,16,0,0,16,16)
}
function gearButton(i){
 const button=document.createElement('button'),icon=canvas(16,16),loadout=outfitFor(now.players.find(p=>p.slot===i),gear[i]);
 button.className='add key editGear';button.title=(now.rig?'Gear & opacity':'Opacity')+' for player '+(i+1);
 button.setAttribute('aria-label',button.title);button.setAttribute('aria-haspopup','dialog');
 const piece=kit.pieces.find(slot=>loadout[slot]);
 button.classList.toggle('equipped',hasGear(loadout));
 gearIcon(icon,loadout.right||loadout.left||(piece?armorIcon(loadout[piece],piece):'slot_chestplate'));
 button.append(icon);button.onclick=()=>openGear(i);
 return button
}
const gripAxes=['Side','Forward','Up arm','Pitch','Yaw','Roll'];
let gripHand=null;
function writeGrip(i,value,typing=false){
 const eq=draftGear[gearSlot],grip=gripAt(eq,gripHand).slice();
 grip[i]=value;
 eq[gripHand+'Grip'][gripKey()]=grip;
 $('gripRange'+i).value=value;if(!typing)$('gripNumber'+i).value=value;
 $('gripReset').disabled=!grip.some(Boolean);
 $('adjust-'+gripHand).classList.toggle('tuned',grip.some(Boolean));
 requestGearPreview()
}
function initGrip(){
 gripAxes.forEach((name,i)=>{
  const rot=i>=3,limit=rot?180:6,step=rot?1:.25;
  const field=document.createElement('div');field.className='gripField';
  const label=document.createElement('label');label.textContent=name;
  const slider=document.createElement('input'),num=document.createElement('input');
  slider.type='range';num.type='number';
  slider.id=label.htmlFor='gripRange'+i;num.id='gripNumber'+i;
  for(const input of [slider,num]){
   input.min=-limit;input.max=limit;input.step=step;
   input.setAttribute('aria-label',name+' in '+(rot?'degrees':'pixels'))
  }
  slider.oninput=()=>writeGrip(i,+slider.value);
  num.oninput=()=>{if(num.value&&num.validity.valid)writeGrip(i,+num.value,true)};
  num.onchange=()=>{slider.value=num.value||'0';writeGrip(i,+slider.value)};
  const unit=document.createElement('span');unit.textContent=rot?'°':'px';
  field.append(label,slider,num,unit);$(rot?'rotationAxes':'positionAxes').append(field)
 });
 $('gripReset').onclick=()=>{
  delete draftGear[gearSlot][gripHand+'Grip'][gripKey()];refreshGear()
 };
 $('gripDone').onclick=()=>{gripHand=null;refreshGrip()}
}
function refreshGrip(){
 const eq=outfitFor(now.players.find(p=>p.slot===gearSlot),draftGear[gearSlot]);
 if(!eq[gripHand])gripHand=null;
 for(const hand of ['right','left']){
  const b=$('adjust-'+hand);b.hidden=!eq[hand];
  b.setAttribute('aria-expanded',String(hand===gripHand));
  b.classList.toggle('tuned',gripAt(eq,hand).some(Boolean))
 }
 $('gripPanel').hidden=!gripHand;
 if(!gripHand)return;
 const grip=gripAt(eq,gripHand);
 $('gripTitle').textContent=gearName(gripHand)+' · '+gearName(eq[gripHand]);
 $('gripReset').disabled=!grip.some(Boolean);
 grip.forEach((val,i)=>{$('gripRange'+i).value=val;$('gripNumber'+i).value=val})
}
function buildGearControls(){
 initGrip();
 for(const [key,values] of [['trim',kit.patterns],['inlay',kit.inlays]]){
  for(const v of values)$(key).add(new Option(gearName(v),v));
  $(key).onchange=e=>{draftGear[gearSlot][key]=e.target.value;refreshGear()}
 }
 $('wearCape').onchange=e=>{draftGear[gearSlot].cape=e.target.checked;refreshGear()};
 const gearSets=$('gearSets');
 for(const tier of ['',...kit.armor]){
  const b=document.createElement('button'),icon=canvas(16,16);
  b.dataset.tier=tier;
  b.title=tier?'Equip full '+gearName(tier).toLowerCase()+' armor':'Remove armor';
  b.setAttribute('aria-label',b.title);
  gearIcon(icon,armorIcon(tier,'chestplate'));
  b.append(icon);
  b.onclick=()=>{
   for(const slot of kit.pieces)draftGear[gearSlot][slot]=tier;
   refreshGear()
  };
  gearSets.append(b)
 }
 for(const slot of equipmentSlots){
  const field=document.createElement('div'),title=document.createElement('label'),select=document.createElement('select');
  const hand=slot==='left'||slot==='right';
  field.className='gearField';
  select.id=title.htmlFor='gear-'+slot;
  title.textContent=gearName(slot);
  const icon=canvas(16,16);icon.id='icon-'+slot;
  const box=document.createElement('div');box.className='gearPick';box.append(icon,select);
  field.append(title,box);
  select.add(new Option(hand?'Scene default':'None',''));
  if(hand){
   select.add(new Option('Empty hand','none'));
   const tier=document.createElement('select');tier.id='tier-'+slot;
   tier.setAttribute('aria-label',gearName(slot)+' material');
   for(const m of kit.materials)tier.add(new Option(gearName(m),m));
   tier.value='diamond';
   const tools=document.createElement('optgroup');tools.label='Equipment';
   for(const kind of kit.tools)tools.append(new Option(gearName(kind),kind));
   const other=document.createElement('optgroup');other.label='Items';
   for(const item of kit.extra.slice().sort())other.append(new Option(gearName(item),item));
   select.append(tools,other);
   const quick=document.createElement('div');quick.className='handTools';
   for(const kind of kit.tools){
    const b=document.createElement('button'),sprite=canvas(16,16);
    b.type='button';b.dataset.kind=kind;b.title=gearName(kind);b.setAttribute('aria-label',gearName(slot)+' '+kind);
    b.append(sprite);b.onclick=()=>{select.value=kind;select.onchange()};quick.append(b)
   }
   field.append(quick,tier);
   tier.onchange=()=>select.onchange();
   const adjust=document.createElement('button');
   adjust.id='adjust-'+slot;adjust.className='adjustGrip';adjust.textContent='Position & rotation';
   adjust.setAttribute('aria-controls','gripPanel');
   adjust.setAttribute('aria-label',gearName(slot)+' position and rotation');
   adjust.onclick=()=>{
    gripHand=gripHand===slot?null:slot;refreshGrip();
    if(gripHand)$('gripPanel').scrollIntoView({block:'nearest'})
   };
   field.append(adjust)
  }else{
   for(const tier of kit.armor)select.add(new Option(gearName(tier),tier));
   if(slot==='helmet')select.add(new Option('Turtle shell','turtle_scute'))
  }
  select.onchange=()=>{
   const eq=draftGear[gearSlot];
   eq[slot]=hand&&kit.tools.includes(select.value)?$('tier-'+slot).value+'_'+select.value:select.value;
   refreshGear()
  };
  $(hand?'toolFields':'armorFields').append(field)
 }
}
let gearDraw=0;
function requestGearPreview(){
 if(gearDraw)return;
 gearDraw=requestAnimationFrame(()=>{gearDraw=0;if(draftGear)drawGearPreview()})
}
function drawGearPreview(){
 const subject=now.players.find(q=>q.slot===gearSlot);
 redraw();
 const mini=$('gearPreview'),ctx=mini.getContext('2d'),main=$('preview');
 // Center the crop on the actual pose, including airborne and seated players.
 const frames=now.rig?.frames[subject.spot],lens=now.rig?.focal;
 const eq=draftGear[gearSlot],scale=main.width/3840;
 let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
 if(!frames){
  for(const part of subject.parts){
   const [a,b]=part.tri_range;
   for(let t=a*3;t<b*3;t++){
    const v=5*now.tri[t],x=now.pos[v]*scale,y=now.pos[v+1]*scale;
    x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)
   }
  }
 }else for(const key of ['Head','Arm.R','Arm.L','Leg.R','Leg.L','Body']){
  const [x,y,z]=frames[key][0],r=key==='Head'?6.8:8;
  const f=lens/z*scale,cx=main.width/2+x*f,cy=main.height/2+y*f;
  x0=Math.min(x0,cx-r*f/16);x1=Math.max(x1,cx+r*f/16);y0=Math.min(y0,cy-r*f/16);y1=Math.max(y1,cy+r*f/16)
 }
 if(subject.gearCache&&eq.opacity>0&&(hasGear(outfitFor(subject,eq))||now.rig?.wings||eq.cape&&people[gearSlot].skin?.cape)){
  const pos=subject.gearCache.pos;
  for(let i=0;i<pos.length;i+=5){
   const x=pos[i]*scale,y=pos[i+1]*scale;
   x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)
  }
 }
 const ratio=mini.width/mini.height;
 let h=Math.max(y1-y0,(x1-x0)/ratio)*1.12;
 h=Math.min(h,main.height,main.width/ratio);
 const w=h*ratio,x=Math.max(0,Math.min(main.width-w,(x0+x1-w)/2)),y=Math.max(0,Math.min(main.height-h,(y0+y1-h)/2));
 ctx.drawImage(main,x,y,w,h,0,0,mini.width,mini.height)
}
function refreshGear(){
 const eq=draftGear[gearSlot];
 const player=now.players.find(p=>p.slot===gearSlot),equipped=outfitFor(player,eq);
 const defaults=presetItems.checked&&sceneKit()?.[player.spot];
 $('gearPlayer').value=String(gearSlot);
 $('opacity').value=eq.opacity;$('opacityReadout').textContent=eq.opacity+'%';
 for(const slot of equipmentSlots){
  $('gear-'+slot).value=eq[slot];
  const hand=slot==='left'||slot==='right';
  if(hand){
   const select=$('gear-'+slot),tier=$('tier-'+slot),item=equipped[slot];
   const kind=kit.tools.find(k=>item.endsWith('_'+k));
   select.options[0].textContent=defaults?.[slot]?'Scene · '+gearName(defaults[slot]):'Scene default';
   select.value=eq[slot]&&kind?kind:eq[slot];
   tier.hidden=!kind;
   if(kind){
    tier.value=item.split('_')[0];
    tier.onchange=()=>{select.value=kind;select.onchange()}
   }
   for(const b of select.closest('.gearField').querySelectorAll('[data-kind]')){
    b.setAttribute('aria-pressed',String(b.dataset.kind===kind));
    gearIcon(b.firstChild,tier.value+'_'+b.dataset.kind)
   }
  }
  gearIcon($('icon-'+slot),hand?equipped[slot]||'slot_pickaxe':armorIcon(eq[slot],slot));
  }
 refreshGrip();
 const same=kit.pieces.every(k=>eq[k]===eq.helmet);
 $('setName').textContent=same?(eq.helmet?gearName(eq.helmet)+' set':'No armor'):'Mixed armor';
 for(const b of $('gearSets').children)b.setAttribute('aria-pressed',String(same&&b.dataset.tier===eq.helmet));
 $('trim').value=eq.trim;$('inlay').value=eq.inlay;
 $('trim').disabled=!kit.pieces.some(k=>eq[k]);
 $('inlay').disabled=$('trim').disabled||!eq.trim;
 $('capeControl').hidden=!people[gearSlot].skin?.cape;
 $('wearCape').checked=eq.cape;
 const canEnchant=!!now.rig?.wings||kit.pieces.some(key=>!!eq[key])||[equipped.left,equipped.right].some(key=>kit.glintItems.includes(key));
 $('gearGlint').disabled=!canEnchant;
 $('gearGlint').checked=canEnchant&&eq.enchanted;
 $('gearGlint').parentElement.title=canEnchant?'Only enchantable equipment will glow.':'Equip enchantable gear to use the glint.';
 $('dyeControl').hidden=!kit.pieces.some(k=>eq[k]==='leather');
 $('leatherColor').value=eq.dye;
 $('swapTools').disabled=!equipped.right&&!equipped.left;
 $('clearGear').disabled=!hasGear(eq)&&!eq.enchanted&&!eq.trim&&eq.cape&&eq.opacity===100;
 $('gearHint').textContent=people[gearSlot].skin||people[gearSlot].name?'Gear and opacity stay with this player.':'Add a name or skin to include this player in your wallpaper.';
 requestGearPreview()
}
function openGear(i){
 if(!now||!kitPixels||i<0||people[i].off)return;
 if(!$('gearSets').children.length)buildGearControls();
 draftGear=structuredClone(gear);gearSlot=i;gripHand=null;
 const list=$('gearPlayer');list.replaceChildren();
 people.forEach((p,j)=>{if(slots().includes(j)&&!p.off)list.add(new Option('Player '+(j+1)+(p.tag?' · '+p.tag:''),String(j)))});
 $('gearDialog').classList.toggle('plainTemplate',!now.rig);
 $('gearTitle').textContent=now.rig?'Tools & armor':'Player opacity';
 $('gearDialog').showModal();$('gearDialog').scrollTop=0;refreshGear()
}
function closeGear(apply){
 if(!draftGear)return;
 if(apply)gear=draftGear;
 draftGear=null;$('gearDialog').close();refresh();
 if(apply)alertText('Equipment updated.')
}
$('opacity').oninput=e=>{
 draftGear[gearSlot].opacity=Number(e.target.value);$('opacityReadout').textContent=e.target.value+'%';
 $('clearGear').disabled=false;requestGearPreview()
};
$('gearPlayer').onchange=e=>{gearSlot=Number(e.target.value);refreshGear()};
$('gearGlint').onchange=e=>{draftGear[gearSlot].enchanted=e.target.checked;refreshGear()};
$('leatherColor').oninput=e=>{draftGear[gearSlot].dye=e.target.value;requestGearPreview()};
$('swapTools').onclick=()=>{
 const g=draftGear[gearSlot];
 const equipped=outfitFor(now.players.find(p=>p.slot===gearSlot),g);
 [g.left,g.right]=[equipped.right||'none',equipped.left||'none'];[g.leftGrip,g.rightGrip]=[g.rightGrip,g.leftGrip];
 if(gripHand)gripHand=gripHand==='right'?'left':'right';refreshGear()
};
$('clearGear').onclick=()=>{draftGear[gearSlot]=emptyGear();refreshGear()};
$('gearClose').onclick=$('cancelGear').onclick=()=>closeGear(false);
$('gearDialog').oncancel=e=>{e.preventDefault();closeGear(false)};
$('applyGear').onclick=()=>closeGear(true);

// Skin pixels are local browser data. Save normalized textures, never files,
// account responses, image URLs, canvas elements or renderer caches.
function restoredGear(saved){
 const result=emptyGear();
 if(!saved||typeof saved!=='object')return result;
 for(const slot of kit.pieces){
  const value=saved[slot];
  if(kit.armor.includes(value)||(slot==='helmet'&&value==='turtle_scute'))result[slot]=value
 }
 for(const hand of ['left','right']){
  if(saved[hand]==='none'||typeof saved[hand]==='string'&&Object.hasOwn(kit.held,saved[hand]))result[hand]=saved[hand];
  const key=hand+'Grip';
  for(const [pose,values] of Object.entries(saved[key]||{})){
   if(/^\d+\/(group|reaction|camera|rest)\/(?:\d|1\d)$/.test(pose)&&Array.isArray(values)&&values.length===6&&
      values.every((n,i)=>Number.isFinite(n)&&Math.abs(n)<=(i<3?6:180)))result[key][pose]=values
  }
 }
 if(typeof saved.dye==='string'&&/^#[\da-f]{6}$/i.test(saved.dye))result.dye=saved.dye;
 if(kit.patterns.includes(saved.trim))result.trim=saved.trim;
 if(kit.inlays.includes(saved.inlay))result.inlay=saved.inlay;
 result.opacity=Number.isFinite(saved.opacity)?Math.min(100,Math.max(0,saved.opacity)):100;
 result.cape=saved.cape!==false;
 result.enchanted=saved.enchanted===true;
 return result
}
function restoredSkin(record){
 if(!record)return null;
 const {size,rgba}=record;
 if(!Number.isInteger(size)||size<64||size>1024||size%64||
    !(rgba instanceof Uint8ClampedArray)||rgba.length!==size*size*4)return null;
 const surface=canvas(size,size);
 surface.getContext('2d').putImageData(new ImageData(rgba,size,size),0,0);
 const cape=record.cape instanceof Uint8ClampedArray&&record.cape.length===8192?record.cape:undefined;
 return {size,rgba,icon:skinIcon(surface),cape}
}
const playerMemory=(()=>{
 const toggle=$('rememberPlayers'),note=$('playerSaveState');
 let db=null,channel=null,snapshot='',textures=[],serial=0,ready=false;
 function status(text){
  if(note.textContent!==text)note.textContent=text
 }
 function report(){
  const filled=people.filter(p=>p.skin).length;
  if(!toggle.checked)status('Saving is off. Closing this tab clears these players.');
  else if(filled)status(filled===1?'1 skin saved in this browser.':filled+' skins saved in this browser.');
  else status('Skins and gear stay in this browser.')
 }
 function unavailable(message){
  channel?.close();channel=null;
  db?.close();db=null;toggle.disabled=true;toggle.checked=false;
  status(message)
 }
 function rows(){
  return people.map(({name,tag,off,arm},i)=>({name,tag,off,arm,gear:gear[i]}))
 }
 function restore(records){
  const saved=records.find(r=>r.id==='players');
  toggle.checked=saved?.remember!==false;
  if(toggle.checked&&Array.isArray(saved?.rows)){
   for(const [i,row] of saved.rows.slice(0,people.length).entries()){
    if(!row||typeof row!=='object')continue;
    const p=blank(row.off===true);
    p.skin=restoredSkin(records.find(r=>r.id===i));
    if(p.skin||row.name){
     p.name=typeof row.name==='string'?row.name.slice(0,255):'';
     p.tag=typeof row.tag==='string'?row.tag.slice(0,16):'';
     p.arm=row.arm==='slim'||(p.skin&&saved.armMapping!==3&&slimPadding(p.skin))?'slim':'classic'
    }
    people[i]=p;gear[i]=restoredGear(row.gear)
   }
  }
  snapshot=JSON.stringify(rows());textures=people.map(p=>p.skin);
  ready=true;toggle.disabled=false;report();
  // Never broadcast player data. Guard other open tabs from writing their
  // stale copy back after a player is forgotten or saving is switched off.
  try{
   channel=new BroadcastChannel('block-party-players');
   channel.onmessage=()=>unavailable('Players changed in another tab. Reload to use the updated list.')
  }catch{ /* Browser does not allow cross-tab notifications. */ }
 }
 const opened=new Promise(resolve=>{
  let settled=false;
  function fail(){
   if(settled)return;
   settled=true;clearTimeout(timer);
   unavailable('Browser storage is unavailable. Changes will last for this tab only.');
   resolve()
  }
  // A blocked database should not prevent the wallpaper editor from opening.
  const timer=setTimeout(fail,5000);
  try{
   const request=indexedDB.open('block-party-players',1);
   request.onupgradeneeded=()=>request.result.createObjectStore('roster',{keyPath:'id'});
   request.onblocked=request.onerror=fail;
   request.onsuccess=()=>{
    if(settled){request.result.close();return}
    db=request.result;
    db.onversionchange=()=>unavailable('Reload to use the updated player storage.');
    try{
     const read=db.transaction('roster').objectStore('roster').getAll();
     read.onerror=fail;
     read.onsuccess=()=>{
      if(settled)return;
      try{restore(read.result)}catch{fail();return}
      settled=true;clearTimeout(timer);resolve()
     }
    }catch{fail()}
   }
  }catch{fail()}
 });
 function save(force=false){
  if(!ready||!db||(!toggle.checked&&!force))return;
  const remember=toggle.checked;
  const state=remember?rows():[],json=JSON.stringify(state);
  const skins=remember?people.map(p=>p.skin):[];
  if(!force&&json===snapshot&&skins.every((s,i)=>s===textures[i]))return;
  const previous=textures,token=++serial;
  // Queue every write before returning from the input event. Do not put
  // them in a get() callback, which could be lost during an immediate reload.
  let tx;
  const failed=()=>unavailable('Couldn’t update saved players. Earlier saves may remain. Check your browser storage.');
  try{
   tx=db.transaction('roster','readwrite');
   const store=tx.objectStore('roster');
   if(force)store.clear();
   skins.forEach((s,i)=>{
    if(!force&&s===previous[i])return;
    if(s)store.put({id:i,size:s.size,rgba:s.rgba,...(s.cape?{cape:s.cape}:{})});
    else store.delete(i)
   });
   store.put({id:'players',remember,armMapping:3,rows:state});
   tx.oncomplete=()=>{
    if(!db||token!==serial)return;
    report();
    channel?.postMessage('changed')
   };
   tx.onabort=failed;
   tx.commit?.();
   snapshot=json;textures=skins
  }catch{
   try{tx?.abort()}catch{}
   failed()
  }
 }
 toggle.onchange=()=>save(true);
 return {opened,save}
})();

async function openScene(i,alternate=false,plate=null,data=pack[i]){
  let scene=alternate?data[alternate]:data,m=scene.manifest,src=alternate?{...data.files,...scene.files}:scene.files;
  if(alternate&&Object.hasOwn(scene.files,m.background))plate=null;
  function img(file){return picture('data:image/'+(file.endsWith('webp')?'webp':'png')+';base64,'+src[file])}
  const raw=bytes(src[m.mesh.file]),q=bytes(src[m.positions.file]),header=new DataView(q.buffer);
  const [bg,mf,pf]=await Promise.all([plate||img(m.background),unpack(raw,20),unpack(q,36)]);
  let n=m.mesh.welded,uv=new Uint16Array(mf,0,2*n),mapping=new Uint32Array(mf,4*n,n),tri=new Uint32Array(mf,8*n),xyz=new Int16Array(pf);
  if(tri.some(v=>v>=n)||mapping.some(v=>3*v+2>=xyz.length))throw Error('Invalid mesh');
  let pos=new Float32Array(n*5),sub=header.getFloat32(16,true);
  for(let k=0;k<n;k++){let v=3*mapping[k];pos.set([xyz[v]/sub,2160-xyz[v+1]/sub,xyz[v+2],uv[k*2]/65535,1-uv[k*2+1]/65535],k*5)}
  const players=await Promise.all(m.players.map(async p=>{
    let [a,b]=await Promise.all([img(p.atlas),img(p.shadow)]),slot=Number(p.label.slice(6))-1;
    let [l,r]=p.parts.find(q=>q.label==='hat').tri_range;
    let x0=3840,y0=2160,x1=0,y1=0;
    for(let t=l*3;t<r*3;t++){
      const x=pos[5*tri[t]],y=pos[5*tri[t]+1];
      x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)
    }
    const [start,end]=p.parts.find(q=>q.label==='body').tri_range;
    let sx=0,sy=0;
    for(let t=start*3;t<end*3;t++){sx+=pos[5*tri[t]];sy+=pos[5*tri[t]+1]}
    const pinX=end>start?sx/((end-start)*3):(x0+x1)/2,pinY=end>start?sy/((end-start)*3):y1+44;
    return {pinX,pinY,spot:slot,slot,parts:p.parts,atlas:pixels(a),aw:a.width,shadow:pixels(b),sw:b.width,sh:b.height,x:(x0+x1)/2,y:(y0+y1)/2,head:{x0,y0,x1,y1},role:'Player '+(slot+1)}
  }));
  const zMin=header.getFloat32(24,true),zFactor=header.getFloat32(32,true)/(header.getFloat32(28,true)-zMin);
  const setDepth=alternate&&scene.setDepth?await unpackSetDepth(scene.setDepth):null;
  return {bg,tri,pos,players,mapping,name:scene.name,rig:scene.rig?structuredClone(scene.rig):null,zMin,zFactor,setDepth}
}

// Match the four corners of a skin pixel across Blender's two UV layers.
// Each exposed edge gets a depth-tested quad, including borders across a cube seam.
// The underside of a Java arm runs from high V at the front to
// low V at the back. The exported mesh uses the opposite cap direction.
function skinRow(x,y,size,arm){
 const f=size/64,u=x/f,v=y/f,w=arm==='slim'?3:4;
 if(v<16||v%16>=4)return y;
 const start=(v>=48?(u>=48?48:32):40)+4+w;
 return u>=start&&u<start+w?(32*Math.floor(v/16)+4)*f-1-y:y
}
function skinWalls(player,tex,arm){
 const cache=player.walls;
 if(cache?.tex===tex&&cache.arm===arm)return cache;
 const {tri,pos,mapping}=player.rebuilt||now,N=tex.size,f=N/64;
 const active=player.parts.filter(p=>!p.variant||p.variant===arm);
 let vertices=[],indices=[],tones=[];
 function tiles(part){
  let cells=new Map();
  for(let t=part.tri_range[0]*3;t<part.tri_range[1]*3;t+=3){
   const ids=[tri[t],tri[t+1],tri[t+2]];
   const uv=ids.map(idx=>[pos[5*idx+3]*64,pos[5*idx+4]*64]);
   const x=Math.floor((uv[0][0]+uv[1][0]+uv[2][0])/3);
   const y=Math.floor((uv[0][1]+uv[1][1]+uv[2][1])/3);
   const key=x+64*y;
   if(!cells.has(key))cells.set(key,{x,y,v:[]});
   const q=cells.get(key);
   for(let i=0;i<3;i++){
    const dx=uv[i][0]-x,dy=uv[i][1]-y,ix=Math.round(dx),iy=Math.round(dy);
    if(Math.abs(dx-ix)<.002&&Math.abs(dy-iy)<.002)q.v[ix+2*iy]=ids[i]
   }
  }
  return cells
 }
 const opaque=(x,y)=>tex.rgba[4*(skinRow(x,y,N,arm)*N+x)+3]>=100;
 const point=i=>[pos[5*i],pos[5*i+1],pos[5*i+2]];
 const interp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
 function quad(a,b,c,d,x,y,shade){
  const idx=vertices.length/5;
  for(let v of [a,b,c,d])vertices.push(v[0],v[1],v[2],(x+.5)/N,(y+.5)/N);
  indices.push(idx,idx+1,idx+2,idx,idx+2,idx+3);tones.push(shade,shade)
 }
 for(const layer of active.filter(p=>p.overlay)){
  const name=layer.label,baseName=name.replace('hat','head').replace('jacket','body').replace('sleeve','arm').replace('pant','leg');
  const paired=active.find(p=>p.label===baseName);
  if(!paired)continue;
  const base=tiles(paired),tops=tiles(layer),seams=new Map();
  let offset=name==='hat'?-32:name==='pant_left'?16:name.startsWith('sleeve_left')?-16:-16*64;
  for(let [key,tile] of tops){
   let under=base.get(key+offset);
   if(!under||![0,1,2,3].every(j=>tile.v[j]!==undefined&&under.v[j]!==undefined))continue;
   let u=tile.x*f,v=tile.y*f;
   // Along the boundaries, the same welded corner IDs also link adjacent UV faces.
   for(let [i,j,dx,dy,sx,sy,shade] of [[0,1,0,0,1,0,.91],[2,3,0,f-1,1,0,.59],[0,2,0,0,0,1,.73],[1,3,f-1,0,0,1,.79]]){
    const first=mapping[tile.v[i]],last=mapping[tile.v[j]],forward=first<last;
    const line=Math.min(first,last)*65536+Math.max(first,last);
    let edge=seams.get(line);
    if(!edge){seams.set(line,{u:u+dx,v:v+dy,sx,sy,forward,shade});continue}
    seams.delete(line);
    for(let m=0;m<f;m++){
     const t=forward===edge.forward?m:f-1-m,x=u+dx+m*sx,y=v+dy+m*sy,x2=edge.u+t*edge.sx,y2=edge.v+t*edge.sy;
     const own=opaque(x,y),other=opaque(x2,y2);
     if(own===other)continue;
     const a=point(tile.v[i]),b=point(tile.v[j]),c=point(under.v[i]),d=point(under.v[j]);
     quad(interp(a,b,m/f),interp(a,b,(m+1)/f),interp(c,d,(m+1)/f),interp(c,d,m/f),own?x:x2,own?y:y2,own?shade:edge.shade)
    }
   }
   if(f===1)continue;
   function at(q,x,y){return interp(interp(point(q.v[0]),point(q.v[1]),x/f),interp(point(q.v[2]),point(q.v[3]),x/f),y/f)}
   for(let j=0;j<f;j++)for(let i=0;i<f;i++){
    const x=u+i,y=v+j,on=opaque(x,y);
    if(i+1<f&&on!==opaque(x+1,y))
      quad(at(tile,i+1,j),at(tile,i+1,j+1),at(under,i+1,j+1),at(under,i+1,j),on?x:x+1,y,on?.79:.73);
    if(j+1<f&&on!==opaque(x,y+1))
      quad(at(tile,i,j+1),at(tile,i+1,j+1),at(under,i+1,j+1),at(under,i,j+1),x,on?y:y+1,on?.59:.91)
   }
  }
 }
 player.walls={player,tex,arm,tri:new Uint32Array(indices),pos:new Float32Array(vertices),ranges:[[0,indices.length/3]],tones:new Float32Array(tones)};
 return player.walls
}

// Rasterize the exported Nova Skin triangles in tiles. Depth is shared across players.
const tone=new Uint8ClampedArray(65536);
for(let c=0;c<256;c++)for(let a=0;a<256;a++){
 let v=c*(Math.max(3,a)/186.1);
 tone[(c<<8)+a]=v>218?218+37*(1-Math.exp((218-v)/37)):v;
}
function opacityOf(p){return ((draftGear||gear)[p.slot].opacity??100)/100}
function drawStage(target,save=false){
 const {bg,tri,pos,players}=now;
 const W=target.width,H=target.height,scale=save?2:1,F=W*scale/3840,sw=W*scale;
 const ctx=target.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(bg,0,0,W,H);
 const shown=players.filter(p=>!people[p.slot].off&&opacityOf(p)>0&&(people[p.slot].skin||people[p.slot].name||(!save&&($('guides').checked||poseDraft||draftGear&&gearSlot===p.slot))));
 const outline=canShowHud()&&$('clientView').checked?new Uint8Array(W*H):null;
 if(!save)hitmap=new Uint8Array(W*H);
 if(!shown.length)return;
 for(const h of now.hulls||[]){
  if(shown.some(p=>p.spot===h.slot))ctx.drawImage(h.img,h.x*W/3840,h.y*H/2160,h.img.width*W/3840,h.img.height*H/2160)
 }
 let map=canvas(shown[0].sw,shown[0].sh),gc=map.getContext('2d'),mins=gc.createImageData(map.width,map.height);
 let md=mins.data;md.fill(255);
 for(const p of shown){
  const changes=(poseDraft||poseData())?.[take]?.[p.spot];
  if(changes?.Move||changes?.Turn||changes?.['Leg.L']||changes?.['Leg.R'])continue;
  const alpha=opacityOf(p);
  for(let k=0;k<md.length;k+=4){let v=255-(255-p.shadow[k])*alpha;if(v<md[k])md[k]=md[k+1]=md[k+2]=v}
 }
 gc.putImageData(mins,0,0);
 ctx.globalCompositeOperation='multiply';ctx.drawImage(map,0,0,W,H);ctx.globalCompositeOperation='source-over';
 let bucket=save?180:H;
 const layer=$('outer').checked;
 const fields=shown.map(player=>{
  const user=people[player.slot],tex=user.skin;
  let ranges=player.parts.filter(p=>(!p.variant||p.variant===user.arm)&&(!p.overlay||(tex&&layer))).map(p=>p.tri_range);
  return {player,user,tex,ranges,tri:player.rebuilt?.tri||tri,pos:player.rebuilt?.pos||pos}
 });
 if(layer&&$('depth').checked)for(const p of shown){
  const user=people[p.slot];
  if(user.skin)fields.push(skinWalls(p,user.skin,user.arm))
 }
 const outfits=draftGear||gear;
 for(const p of shown){
  const eq=outfitFor(p,outfits[p.slot]);
  if(now.rig&&(now.rig.wings||sceneCostume()||hasGear(eq)||people[p.slot].skin?.cape))fields.push(gearMesh(p,eq,people[p.slot].arm))
 }
 const {setDepth,zMin,zFactor}=now;
 let zbuf=new Float32Array(sw*bucket*scale),block=new Uint32Array(sw*bucket*scale);
 // Resolve each translucent player as one object, including their gear
 // and outer skin. Blending triangles separately would reveal inner faces.
 const passes=[{alpha:1,fields:fields.filter(f=>opacityOf(f.player)===1)}];
 const depthOf=p=>now.rig?.frames[p.spot].Body[0][2]??0;
 for(const p of shown.filter(p=>opacityOf(p)<1).sort((a,b)=>depthOf(b)-depthOf(a))){
  passes.push({alpha:opacityOf(p),fields:fields.filter(f=>f.player===p)})
 }
 const under=passes.length>1?new Uint32Array(block.length):null;
 for(let start=0;start<H;start+=bucket){
  let hh=Math.min(bucket,H-start)*scale;zbuf.fill(Infinity);block.fill(0);
  const dst=ctx.getImageData(0,start,W,hh/scale),px=new Uint32Array(dst.data.buffer);
  for(const pass of passes){
   if(pass.alpha<1){under.set(block);block.fill(0)}
  for(let {player:p,tex,ranges,tri,pos,tones,paint,glint} of pass.fields){
   const light=p.atlas,A=p.aw,edge=tex?tex.size:64,sd=tex?.rgba;
   for(let [startTri,endTri] of ranges)for(let t=startTri*3;t<endTri*3;t+=3){
    let a=5*tri[t],b=5*tri[t+1],c=5*tri[t+2];
    let ya=pos[a+1]*F-start*scale,yb=pos[b+1]*F-start*scale,yc=pos[c+1]*F-start*scale;
    let loY=Math.max(0,Math.ceil(Math.min(ya,yb,yc)-.5)),hiY=Math.min(hh-1,Math.floor(Math.max(ya,yb,yc)-.5));
    if(loY>hiY)continue;
    let xa=pos[a]*F,xb=pos[b]*F,xc=pos[c]*F;
    let loX=Math.max(0,Math.ceil(Math.min(xa,xb,xc)-.5)),hiX=Math.min(sw-1,Math.floor(Math.max(xa,xb,xc)-.5));
    let dx=xb-xa,dy=yb-ya,ex=xc-xa,ey=yc-ya,det=dx*ey-dy*ex;
    if(Math.abs(det)<.000001)continue;
    let inv=1/det;
    for(let y=loY;y<=hiY;y++)for(let x=loX;x<=hiX;x++){
     let x1=x+.5-xa,y1=y+.5-ya,u=(x1*ey-y1*ex)*inv,v=(dx*y1-dy*x1)*inv,w=1-u-v;
     if(u<-.000005||v<-.000005||w<-.000005)continue;
     let pix=y*sw+x,z=w*pos[a+2]+u*pos[b+2]+v*pos[c+2];if(z>=zbuf[pix])continue;
     if((paint||p.rebuilt)&&setDepth){
      const dx=Math.floor((x+.5)/(2*F)),dy=Math.floor((y+start*scale+.5)/(2*F));
      if(setDepth[dy*1920+dx]/512+.002<zMin+z/zFactor)continue;
     }
     if(paint){
      block[pix]=glint&&glint[t/3]!==255?glintPixel(paint[t/3],w*pos[a+3]+u*pos[b+3]+v*pos[c+3],w*pos[a+4]+u*pos[b+4]+v*pos[c+4],glint[t/3]):paint[t/3];zbuf[pix]=z;
      if(!save)hitmap[pix]=p.slot+1;
      continue
     }
     let su=Math.max(0,Math.min(.9999999,w*pos[a+3]+u*pos[b+3]+v*pos[c+3])),sv=Math.max(0,Math.min(.9999999,w*pos[a+4]+u*pos[b+4]+v*pos[c+4]));
     let sx=su*edge|0,idx=4*(sx+skinRow(sx,sv*edge|0,edge,people[p.slot].arm)*edge);
     if(tex&&sd[idx+3]<100)continue;
     // The light atlas is baked on a four-wide arm. Sample the same
     // face on it, keeping the actual skin UVs three-wide for Slim.
     let lu=su;
     if(people[p.slot].arm==='slim'){
      let x=su*64,y=sv*64,base=y>=48?(x>=48?48:32):40;
      if(y>=16&&x>=base&&x<base+14){
       let a=x-base,cap=(y%16)<4;
       if(a>=4)lu=(base+(a<7?4+(a-4)*4/3:cap?8+(a-7)*4/3:a<11?a+1:12+(a-11)*4/3))/64
      }
     }
     let li=4*((lu*A|0)+(sv*A|0)*A);
     let r=tex?sd[idx]:197,g=tex?sd[idx+1]:207,blue=tex?sd[idx+2]:222;
     // The blank preview gets two tiny orientation marks in the head's front UV.
     if(!tex){
      const fx=Math.floor(su*64),fy=Math.floor(sv*64);
      if((fy===11||fy===12)&&(fx===10||fx===13)){r=39;g=49;blue=69}
     }
     let cr=tone[(r<<8)+light[li]],cg=tone[(g<<8)+light[li+1]],cb=tone[(blue<<8)+light[li+2]];
     if(tones){let brightness=tones[t/3];cr*=brightness;cg*=brightness;cb*=brightness}
     block[pix]=0xff000000|(cb<<16)|(cg<<8)|cr;zbuf[pix]=z;
     if(!save)hitmap[pix]=p.slot+1;
    }
   }
  }
   if(pass.alpha<1){
    const a=pass.alpha,b=1-a;
    for(let j=0;j<sw*hh;j++){
     const top=block[j];
     if(!top){block[j]=under[j];continue}
     const base=under[j]||px[Math.floor(j/sw/scale)*W+Math.floor(j%sw/scale)];
     const r=Math.round(a*(top&255)+b*(base&255));
     const g=Math.round(a*((top>>>8)&255)+b*((base>>>8)&255));
     const blue=Math.round(a*((top>>>16)&255)+b*((base>>>16)&255));
     block[j]=0xff000000|(blue<<16)|(g<<8)|r
    }
   }
  }
  if(!save){for(let o=0;o<px.length;o++)if(block[o])px[o]=block[o]}
  else{
   for(let y=0;y<hh/2;y++)for(let x=0;x<W;x++){
    let o=x+y*W,j=2*x+2*y*sw,back=px[o],q=block[j]||back,r=block[j+1]||back,s=block[j+sw]||back,t=block[j+sw+1]||back;
    if(q===r&&q===s&&q===t){px[o]=q;continue}
    let rb=((q&0xff00ff)+(r&0xff00ff)+(s&0xff00ff)+(t&0xff00ff)+0x20002)>>>2;
    let gg=((q&0xff00)+(r&0xff00)+(s&0xff00)+(t&0xff00)+512)>>>2;
    px[o]=0xff000000|(rb&0xff00ff)|(gg&0xff00);
   }
  }
  if(outline)for(let y=0;y<hh;y+=scale)for(let x=0;x<sw;x+=scale){
   if(block[y*sw+x])outline[(start+y/scale)*W+x/scale]=1
  }
  ctx.putImageData(dst,0,start)
 }
 if(outline)paintClient(ctx,outline);
 drawHearts(ctx,shown);
 if(sceneKey()==='setomega')paintAppleEffects(ctx,shown,outfits);
 const reactions=$('comicMarks').checked&&reactionMarks();
 if($('tags').checked||reactions)drawNames(ctx,shown,reactions)
}
function drawNames(ctx,shown,reactions){
 const factor=ctx.canvas.width/3840;
 const blocked=[...shown.map(p=>p.head)],placed=[];
 const overlaps=(a,b)=>a.x0<b.x1+9&&a.x1>b.x0-9&&a.y0<b.y1+9&&a.y1>b.y0-9;
 for(const comic of [true,false])for(const p of [...shown].sort((a,b)=>a.y-b.y)){
  const name=comic?reactions?.[p.spot+1]:$('tags').checked&&people[p.slot].tag?.trim();
  if(!name)continue;ctx.globalAlpha=opacityOf(p);
  const glyphs=Array.from(name,c=>letters[c]||letters['?']);
  const columns=glyphs.reduce((n,g)=>n+g[0]+1,0)+3;
  const size=comic?Math.min(15,Math.max(8,(p.head.y1-p.head.y0)/23)):now.players.length>10?Math.min(3.6,Math.max(2.75,(p.head.y1-p.head.y0)/39)):Math.min(6.4,Math.max(4.4,(p.head.y1-p.head.y0)/44));
  let best,score=Infinity;
  for(let zoom of [1,.89,.77,.67]){
   const unit=size*zoom,w=columns*unit,h=11*unit;
   for(let delta of [0,-1,1,-2,2,-3,3,-4,4,-5,5,-6,6,-7,7,-9,9,-12,12]){
    for(let level of [0,1,2,3,4]){
     const x=Math.min(3840-w-12,Math.max(12,p.x-w/2+delta*.15*w));
     const side=comic&&p.head.y0-19-h<7;
     if(side&&x<p.head.x1+10&&x+w>p.head.x0-10)continue;
     const y=side?Math.max(8,p.head.y0+level*(h+5)):p.head.y0-19-h-level*(h+10);if(y+h>2150)continue;
     if(y<7)continue;
     const box={x0:x,y0:y,x1:x+w,y1:y+h};
     const cost=blocked.filter(b=>overlaps(box,b)).length*6000+placed.filter(b=>overlaps(box,b)).length*4800+
         (1-zoom)*270+Math.abs(x+w/2-p.x)*.7+level*(h+15);
     if(cost<score){best={x,y,w,h,unit,box};score=cost}
    }
   }
  }
  if(!best)continue;
  let {x,y,w,h,unit,box}=best;placed.push(box);
  const px=q=>Math.round(q*factor);
  if(comic){
   const shade=name.includes('#')?'#ff7457':name==='?'?'#8be7ff':'#ffe654';
   // Draw the silhouette first, then fill the glyphs to avoid dark seams.
   for(const edge of [true,false]){
    ctx.fillStyle=edge?'#190e22':shade;
    let col=2;
    for(const [width,...rows] of glyphs){
     rows.forEach((bits,j)=>{
      for(let i=0;i<width;i++)if(bits&(1<<i)){
       const pad=edge ? .48 : 0,ax=x+(col+i)*unit,ay=y+(j+1)*unit;
       const l=px(ax-pad*unit),t=px(ay-pad*unit);
       ctx.fillRect(l,t,px(ax+(1+pad)*unit)-l,px(ay+(1+pad)*unit)-t)
      }
     });
     col+=width+1
    }
   }
   continue
  }
  ctx.fillStyle='rgba(8,7,13,.57)';ctx.fillRect(px(x),px(y),px(w),px(h));
  for(let offset of [1,0]){
   let col=2+offset;ctx.fillStyle=offset?'rgba(27,25,28,.87)':'#fff';
   for(const g of glyphs){
    for(let j=0;j<8;j++)for(let i=0;i<g[0];i++)if(g[j+1]&(1<<i)){
     let ax=x+(col+i)*unit,ay=y+(j+1+offset)*unit;
     ctx.fillRect(px(ax),px(ay),px(ax+unit)-px(ax),px(ay+unit)-px(ay))
    }
    col+=g[0]+1
   }
  }
 }
 ctx.globalAlpha=1
}
function skinIcon(c){
 const f=c.width/64;
 let icon=canvas(32,32),ic=icon.getContext('2d');ic.imageSmoothingEnabled=false;
 ic.drawImage(c,8*f,8*f,8*f,8*f,0,0,32,32);ic.drawImage(c,40*f,8*f,8*f,8*f,0,0,32,32);
 return icon
}
// Slim skins leave two strips on each arm unused. Some services fill those
// strips with opaque black. Check both arms and their caps, never the name.
function slimPadding({size:n,rgba:p}){
 const f=n/64;
 for(const [x,y] of [[40,16],[32,48]]){
  let colored=false;
  for(let j=0;j<16*f;j++){
   const edge=(x+(j<4*f?10:14))*f;
   for(let i=edge;i<edge+2*f;i++){
    let k=4*((y*f+j)*n+i);
    if(p[k+3]>=128&&(p[k]||p[k+1]||p[k+2]))return false
   }
   let k=4*((y*f+j)*n+edge-1);
   if(p[k+3]>=128&&(p[k]||p[k+1]||p[k+2]))colored=true
  }
  if(!colored)return false
 }
 return true
}
async function readSkin(file){
 const b=new Uint8Array(await file.slice(0,24).arrayBuffer());
 if(b.length!==24||b[0]!==137||b[1]!==80||b[2]!==78||b[3]!==71)throw Error('Choose a PNG skin file.');
 const head=new DataView(b.buffer),n=head.getUint32(16),h=head.getUint32(20);
 if(n<64||n%64||n>1024||(h!==n&&h*2!==n))throw Error('Use a Minecraft skin PNG, 64 × 64, 64 × 32 or an HD multiple up to 1024 pixels wide.');
 let url=URL.createObjectURL(file),im;
 try{im=await picture(url)}finally{URL.revokeObjectURL(url)}
 let c=canvas(n,n),g=c.getContext('2d'),f=n/64;g.imageSmoothingEnabled=false;g.drawImage(im,0,0);
 if(n===h*2){
  function mirror(x,y,dx,dy,w,ht){g.save();g.translate((dx+w)*f,dy*f);g.scale(-1,1);g.drawImage(im,x*f,y*f,w*f,ht*f,0,0,w*f,ht*f);g.restore()}
  for(let [x,dx] of [[0,16],[40,32]]){
   mirror(x+4,16,dx+4,48,4,4);mirror(x+8,16,dx+8,48,4,4);
   for(let [from,to] of [[0,8],[4,4],[8,0],[12,12]])mirror(x+from,20,dx+to,52,4,12)
  }
 }
 const data=g.getImageData(0,0,n,n).data;
 let opaque=0,slim=0;
 for(let i=3;i<data.length;i+=4)if(data[i]>127)opaque++;
 if(!opaque)throw Error('This PNG is entirely transparent.');
 if(opaque===n*n)for(let [x,y,w,ht] of [[32,0,32,16],[0,32,64,16],[0,48,16,16],[48,48,16,16]])g.clearRect(x*f,y*f,w*f,ht*f);
 for(let j=20*f;j<32*f;j++)if(data[(j*n+54*f)*4+3]<128)slim++;
 const icon=skinIcon(c);
 const tag=(file.name||'').replace(/\.png$/i,'').replace(/[^ -~]/g,'').trim().slice(0,16);
 return {skin:{rgba:g.getImageData(0,0,n,n).data,size:n,icon},name:file.name,tag,off:false,arm:h===n&&(slim>9*f||slimPadding({size:n,rgba:data}))?'slim':'classic'}
}
function chooseFile(i){slotIndex=i;let input=$('file');input.value='';input.multiple=i<0;input.click()}
let lookupRequest=null;
function stopLookup(){
 lookupRequest?.abort();lookupRequest=null;
 $('target').disabled=$('skinSearch').disabled=$('find').disabled=false;
 $('find').textContent='Search'
}
function closePicker(){stopLookup();$('skinDialog').close()}
function choose(i){
 if(i<0)return chooseFile(i);
 if(!now)return;
 stopLookup();$('target').value=i;
 $('skinTitle').textContent='Player '+(i+1);
 $('skinSearch').value='';clearChoice();listNames();
 $('skinDialog').showModal();$('skinSearch').focus()
}
let candidate=null;
function clearChoice(){
 candidate=null;$('lookupMessage').textContent='';
 $('applyPlayer').disabled=true;$('identityPreview').hidden=true;
 $('nameOnly').disabled=!$('skinSearch').value.trim()
}
function offer(record,number=null,note=''){
 stopLookup();
 const slot=Number($('target').value);
 const switching=number!==null&&number!==slot&&slots().includes(number);
 candidate={record,number,slot};
 const label=record.tag||record.name.replace(/\.png$/i,'')||'Player '+(number+1);
 const display=$('identityPreview');display.replaceChildren();
 if(record.skin){
  const copy=canvas(32,32),ctx=copy.getContext('2d');ctx.imageSmoothingEnabled=false;
  ctx.drawImage(record.skin.icon,0,0,32,32);display.append(copy)
 }
 const verb=switching?'Swap with player '+(number+1):'Use for player '+(slot+1);
 display.append(document.createTextNode(verb+' · '+label+(record.skin?'':' (no skin)')));
 $('lookupMessage').textContent=note;
 display.hidden=false;$('applyPlayer').disabled=false;
 $('applyPlayer').textContent=switching?'Confirm swap':'Apply';
 $('applyPlayer').focus()
}
function listNames(){
 const search=$('skinSearch').value.trim().toLowerCase(),box=$('savedNames');
 box.replaceChildren();
 people.forEach((r,i)=>{
  if(!(r.skin||r.name)||!((r.name+' '+r.tag).toLowerCase().includes(search)))return;
  const b=document.createElement('button');b.type='button';b.className='savedChoice';
  b.textContent=String(i+1).padStart(2,'0')+'   '+(r.tag||r.name.replace(/\.png$/i,''))+(r.off?' (hidden)':'');
  b.onclick=()=>offer(r,i);box.append(b)
 });
 box.hidden=!box.children.length
}
$('newName').onclick=()=>{stopLookup();$('skinSearch').value='';clearChoice();$('savedNames').hidden=true;$('skinSearch').focus()};
$('applyPlayer').onclick=()=>{
 if(!candidate)return;
 const {slot,number,record}=candidate;
 if(number===null)people[slot]=record;
 else{
  const order=now.players.slice().sort((a,b)=>a.spot-b.spot).map(p=>p.slot);
  const at=order.indexOf(slot),other=order.indexOf(number);
  if(other>=0)order[other]=slot;
  order[at]=number;
  if(order.length>2)seating.set(sceneIndex,order);else lineup[order.length]=order;
  people[number].off=false
 }
 closePicker();refresh();alertText(number===null?'Player updated.':'Lineup updated.')
};
function noSkin(note=''){
 const name=$('skinSearch').value.trim();
 if(name)offer({...blank(),name,tag:name},null,note)
}
$('nameOnly').onclick=()=>noSkin();
$('dismiss').onclick=closePicker;
$('skinDialog').oncancel=stopLookup;
$('skinDialog').onclick=e=>{if(e.target===e.currentTarget){const b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closePicker()}};
$('png').onclick=()=>{stopLookup();chooseFile(Number($('target').value))};
$('skinSearch').oninput=()=>{clearChoice();listNames()};
cleanInput($('skinSearch'));
$('skinSearch').onkeydown=e=>{
 if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('find').click()}
};
$('find').onclick=async e=>{
 e.preventDefault();
 if(lookupRequest)return;
 const name=$('skinSearch').value.trim(),slot=Number($('target').value),msg=$('lookupMessage');
 if(!name){msg.textContent='Enter a name or choose a saved player.';return}
 if(!/^[A-Za-z0-9_]{1,16}$/.test(name)){noSkin('This name can be used without a Java skin.');return}
 clearChoice();
 const request=new AbortController();lookupRequest=request;
 const timer=setTimeout(()=>request.abort(),18000);
 const options={cache:'no-store',signal:request.signal,credentials:'omit',referrerPolicy:'no-referrer'};
 $('target').disabled=$('skinSearch').disabled=$('find').disabled=true;
 $('find').textContent='Finding…';msg.textContent='Looking up '+name+'…';
 try{
  const profile=await fetch('https://playerdb.co/api/player/minecraft/'+encodeURIComponent(name),options);
  if(profile.status===429)throw Error('Too many searches. Wait a moment or choose a skin PNG.');
  if(profile.status>=500)throw Error('The lookup service is unavailable. Try again or choose a skin PNG.');
  const account=await profile.json(),p=account.data?.player;
  if(account.code==='minecraft.invalid_username'||profile.status===404)throw Error('No Java player found. Check the spelling or choose a skin PNG.');
  const id=(p?.raw_id||p?.id||'').replaceAll('-','');
  if(!profile.ok||!account.success||!p||p.username?.toLowerCase()!==name.toLowerCase()||!/^[a-f0-9]{32}$/i.test(id))throw Error('Could not verify that username. Try again or choose a skin PNG.');
  msg.textContent='Loading '+p.username+'’s skin…';
  const hash=/^https?:\/\/textures\.minecraft\.net\/texture\/([a-f0-9]{56,64})$/i.exec(p.skin_texture||'')?.[1];
  const reply=await fetch('https://mc-heads.net/skin/'+(hash||id),options);
  if(!reply.ok)throw Error('Could not get this skin. Try again or choose a skin PNG.');
  const skin=await reply.blob();
  if(skin.size>2097152)throw Error('Unexpected skin size. Choose a skin PNG instead.');
  const result=await readSkin(skin);result.name=result.tag=p.username;
  try{
   const texture=p.properties.find(q=>q.name==='textures');
   const {SKIN:details,CAPE}=JSON.parse(atob(texture.value)).textures;
   if(details)result.arm=details.metadata?.model==='slim'?'slim':'classic';
   const capeId=/^https?:\/\/textures\.minecraft\.net\/texture\/([a-f0-9]{56,64})$/i.exec(CAPE?.url||'')?.[1];
   if(capeId){
    const cloth=await fetch('https://textures.minecraft.net/texture/'+capeId,{...options,signal:AbortSignal.any([request.signal,AbortSignal.timeout(3500)])});
    if(cloth.ok){
     const blob=await cloth.blob();
     if(blob.size<131072){
      const bitmap=await createImageBitmap(blob);
      if(bitmap.width===64&&bitmap.height===32||bitmap.width===22&&bitmap.height===17){
       const ctx=canvas(64,32).getContext('2d');
       ctx.drawImage(bitmap,0,0);result.skin.cape=ctx.getImageData(0,0,64,32).data
      }
      bitmap.close()
     }
    }
   }
  }catch{}
  if(lookupRequest!==request||request.signal.aborted)return;
  offer(result)
 }catch(err){
  if(lookupRequest!==request)return;
  noSkin(request.signal.aborted?'Search timed out. You can still keep this name.':err instanceof TypeError?'Unable to connect. You can still keep this name.':err.message)
 }finally{clearTimeout(timer);if(lookupRequest===request){stopLookup();$('skinSearch').focus()}}
};
async function add(files,i){
 let list=Array.from(files),targets=i<0?slots().filter(j=>!people[j].skin&&!people[j].name&&!people[j].off):[i],issues=[];
 if(i>=0&&list.length){
  if(!$('skinDialog').open)choose(i);
  try{
   const v=await readSkin(list[0]);
   const custom=$('skinSearch').value.trim()||(!people[i].skin&&people[i].name);
   if(custom)v.name=v.tag=custom;
   if($('skinDialog').open&&Number($('target').value)===i)offer(v)
  }catch(e){clearChoice();$('lookupMessage').textContent=e.message}
  return
 }
 if(i<0&&list.length>targets.length)issues.push('Only empty slots were filled. Click a player to replace their skin.');
 for(let j=0;j<Math.min(list.length,targets.length);j++){
  try{people[targets[j]]=await readSkin(list[j])}catch(err){issues.push(list[j].name+' — '+err.message)}
 }
 alertText(issues.join(' '));refresh()
}
function highlight(i){
 if(i===hot)return;hot=i;
 const p=now?.players.find(p=>p.slot===i);
 $('hint').textContent=p?p.role+(people[p.slot].tag?' · '+people[p.slot].tag:''):'Click a player or drop a PNG onto them.';
 for(let el of document.querySelectorAll('[data-slot]'))el.classList.toggle('hot',Number(el.dataset.slot)===i)
}
function findSlot(e){
 let pin=e.target.closest('.pin');if(pin)return Number(pin.dataset.slot);
 let rect=$('preview').getBoundingClientRect(),x=Math.floor((e.clientX-rect.left)*1600/rect.width),y=Math.floor((e.clientY-rect.top)*900/rect.height);
 return (hitmap?.[x+y*1600]||0)-1
}
function redraw(){if(now)drawStage($('preview'))}
function refresh(){
 if(!layouts)return;
 playerMemory.save();
 applyLayout();updateProjectBar();
 let count=castHere().filter(p=>(p.skin||p.name)&&!p.off).length;
 $('count').textContent=count+' / '+slots().length+' filled';$('clear').disabled=!castHere().some(p=>p.skin||p.name||p.off)&&!slots().some(i=>hasGear(gear[i]));$('many').disabled=!castHere().some(p=>!p.off&&!p.skin&&!p.name);
 $('restoreAll').hidden=!castHere().some(p=>p.off);
 $('roster').replaceChildren();$('pins').replaceChildren();
 syncLineup();

 now.players.slice().sort((a,b)=>a.spot-b.spot).forEach(({slot:i})=>{
  const user=people[i];
  let p=now.players.find(x=>x.slot===i),row=document.createElement('div');row.className='slot';row.dataset.slot=i;
  const named=user.skin||user.name;
  const pick=document.createElement('button');pick.className='slotname';
  pick.setAttribute('aria-label','Choose name for player '+(i+1));pick.setAttribute('aria-haspopup','dialog');
  pick.onclick=()=>choose(i);
  const num=document.createElement('span');num.className='num';num.append(user.skin?user.skin.icon:String(i+1).padStart(2,'0'));
  const title=document.createElement('span');title.className='nameBox';
  title.textContent=named?user.name.replace(/\.png$/i,'')||user.tag:'Add name';
  pick.title=title.textContent;pick.append(num,title);row.append(pick);
  if(user.off){
   row.classList.add('inactive');
   let restore=document.createElement('button');restore.className='restore';restore.textContent='Restore';
   restore.setAttribute('aria-label','Restore '+p.role);
   restore.onclick=()=>{user.off=false;alertText('');refresh()};row.append(restore);
   if(named||hasGear(gear[i])){
    const forget=document.createElement('button');forget.className='smallbtn forget';forget.textContent='Forget';
    forget.setAttribute('aria-label','Forget player '+(i+1)+' and their gear');
    forget.onclick=()=>clearPlayers(i);row.append(forget)
   }
  }else{
   let upload=document.createElement('button');upload.className='add key uploadOne';upload.textContent='PNG';
   upload.title='Upload skin for player '+(i+1);upload.setAttribute('aria-label',upload.title);
   upload.onclick=()=>chooseFile(i);row.append(upload);
   row.append(gearButton(i));
   let hide=document.createElement('button');hide.className='add key remove';hide.textContent='×';
   hide.title='Hide '+p.role;hide.setAttribute('aria-label',hide.title);hide.onclick=()=>{user.off=true;alertText('');refresh()};row.append(hide);
   if(named){
    row.classList.add('filled');
    const details=document.createElement('div'),tag=document.createElement('input');
    details.className='details';tag.id='tag-'+i;tag.setAttribute('aria-label','Name tag for '+p.role);
    tag.value=user.tag;tag.maxLength=16;tag.className='tagname';tag.placeholder='Name tag';cleanInput(tag);
    tag.oninput=()=>{user.tag=tag.value;playerMemory.save();requestAnimationFrame(redraw)};
    tag.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();tag.blur();redraw()}};
    details.append(tag);
    if(user.skin){
     let sel=document.createElement('select');sel.className='armStyle';sel.setAttribute('aria-label','Arm style for player '+(i+1));
     sel.add(new Option('Classic','classic'));sel.add(new Option('Slim','slim'));sel.value=user.arm;
     sel.onchange=()=>{user.arm=sel.value;playerMemory.save();redraw()};details.append(sel)
    }else{details.append('No skin')}
    row.append(details)
   }
   row.append(reactionControl(p));
  }
  row.onpointerenter=()=>highlight(i);row.onpointerleave=()=>highlight(-1);
  row.ondragover=e=>{e.preventDefault();highlight(i)};row.ondragleave=()=>highlight(-1);
  row.ondrop=e=>{e.preventDefault();highlight(-1);add(e.dataTransfer.files,i)};
  $('roster').append(row);
  if(!user.off&&!user.skin&&!user.name&&gear[i].opacity>0&&$('guides').checked){
   let pin=document.createElement('button');pin.className='pin';pin.dataset.slot=i;pin.textContent=i+1;
   pin.style.left=p.pinX/38.4+'%';pin.style.top=p.pinY/21.6+'%';pin.title=p.role+(people[p.slot].tag?' · '+people[p.slot].tag:'');pin.setAttribute('aria-label','Choose a skin for '+p.role);$('pins').append(pin)
  }
 });
 hot=-2;highlight(-1);redraw()
}


async function loadSceneData(entry){
 if(entry.local&&!entry.files)return projectIO('read',entry.id);
 if(!entry.file)return entry;
 const response=await fetch(entry.file);
 if(!response.ok)throw Error('Scene unavailable');
 const body=response.body.pipeThrough(new DecompressionStream('gzip'));
 return new Response(body).json()
}
async function switchScene(i,focus=false,extra=false){
 const n=++seq;
 $('wait').hidden=false;$('wait').textContent='Opening '+pack[i].name+'…';$('save').disabled=true;
 try{
  const [data]=await Promise.all([loadSceneData(pack[i]),kitReady,playerMemory.opened,clientReady]);
  if(n!==seq)return;
  const [result,room]=await Promise.all([openScene(i,false,null,data),data.setDepth?unpackSetDepth(data.setDepth):null]);
  result.setDepth=room;
  const hulls=await Promise.all((data.hulls||[]).map(async h=>({...h,img:await picture('data:image/webp;base64,'+h.src)})));
  const [reaction,camera]=await Promise.all(['reaction','camera'].map(key=>data[key]?openScene(i,key,result.bg,data):null));
  if(n!==seq)return;
  const rest=data.rest&&(extra||!pack[i].extra||poseAdded(pack[i]))?await openScene(i,'rest',result.bg,data):null;
  if(n!==seq)return;
  for(const scene of [result,reaction,camera,rest].filter(Boolean)){scene.hulls=hulls;scene.setDepth??=room}
  if(draftGear)closeGear(false);
  if(poseDraft){poseDraft=null;dragActor=null;workbench.close()}
  layouts={group:result,reaction,camera,rest};sceneIndex=i;
  for(const b of takeButtons)b.hidden=!layouts[b.dataset.take];
  $('restChoice').textContent=pack[i].extra?'Extra':'Take 4';
  $('poseChoices').style.setProperty('--choices',takeButtons.filter(b=>!b.hidden).length);
  $('poseChoices').hidden=!reaction&&!camera&&!rest;
  if(rest&&extra){rememberPose(pack[i]);poseHistory.set(i,'rest')}
  if(!layouts[poseHistory.get(i)])poseHistory.delete(i);
  take=poseHistory.get(i)||'group';now=layouts[take];
  lastScene.set(sceneCapacity(pack[i]),i);showRail(i);
  if(pack[i].local||location.hash||location.search||pack[i].file&&i){
    try{history.replaceState(history.state,'',location.pathname+sceneHash(pack[i]))}catch{}
  }
  document.querySelectorAll('.card').forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',i===j)});
  alertText('');refresh();$('sceneName').textContent=pack[i].name;$('wait').hidden=true;$('save').disabled=false;
  if(focus)presentStage();return true
 }catch(err){
  if(n!==seq)return;
  const msg=navigator.onLine?'Couldn’t load '+pack[i].name+'. Select the scene to try again.':'That scene is offline. Choose one you’ve opened before or reconnect to download it.';
  if(now){$('wait').hidden=true;$('save').disabled=false;$('hint').textContent=msg}
  else {$('wait').textContent=msg}
  alertText(msg);return false
 }
}
$('file').onchange=e=>add(e.target.files,slotIndex);
$('guides').onchange=refresh;$('depth').onchange=$('tags').onchange=redraw;
$('outer').onchange=()=>{$('depth').disabled=!$('outer').checked;redraw()};
$('restoreAll').textContent='Restore all players';
$('restoreAll').onclick=()=>{castHere().forEach(p=>p.off=false);alertText('');refresh()};
function clearPlayers(slot=null){
 const old=people.slice(),oldGear=gear.slice(),affected=slot===null?slots().slice():[slot];
 people.forEach((p,i)=>{
  if(affected.includes(i)){people[i]=blank();gear[i]=emptyGear()}
 });
 refresh();alertText(slot===null?'Selected skins and gear cleared. ':'Player '+(slot+1)+' forgotten. ');
 const undo=document.createElement('button');undo.textContent='Undo';undo.className='smallbtn';
 undo.onclick=()=>{
  old.forEach((p,i)=>{if(affected.includes(i)){gear[i]=oldGear[i];people[i]=p}});
  alertText('');refresh()
 };
 $('status').append(undo)
}
$('clear').onclick=()=>clearPlayers();
$('many').onclick=()=>{if(now)choose(-1)};
$('stage').onclick=e=>{if(!now)return;let i=findSlot(e);if(i>=0)choose(i)};
$('stage').onpointermove=e=>{let i=findSlot(e);$('stage').style.cursor=i<0?'default':'pointer';highlight(i)};
$('stage').onpointerleave=()=>highlight(-1);
$('stage').ondragover=e=>{e.preventDefault();$('stage').classList.add('drag');highlight(findSlot(e))};
$('stage').ondragleave=()=>{$('stage').classList.remove('drag');highlight(-1)};
$('stage').ondrop=e=>{e.preventDefault();if(!now)return;$('stage').classList.remove('drag');let i=findSlot(e);highlight(-1);add(e.dataTransfer.files,e.dataTransfer.files.length>1?-1:i)};
for(let t of ['dragover','drop'])document.addEventListener(t,e=>e.preventDefault());
$('save').onclick=async()=>{
 if(!now)return;
 let b=$('save'),label=b.innerHTML;
 b.disabled=true;b.textContent='Saving…';
 try{
  await new Promise(ok=>setTimeout(ok,50));
  let c=canvas(3840,2160);drawStage(c,true);
  let filename=now.name.replaceAll(' ','-')+(take==='group'?'':'-'+take)+'-4K.png';
  const blob=await new Promise(ok=>c.toBlob(ok,'image/png'));
  if(!blob)throw Error('PNG export failed. Try another browser.');
  const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=filename;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),45000);
  c.width=1;alertText('Saved '+filename+' with '+castHere().filter(p=>(p.skin||p.name)&&!p.off).length+' of '+slots().length+' players.')
 }catch(err){alertText(err.message)}
 finally{b.disabled=false;b.innerHTML=label}
};
function addCard(s,i){
 let b=document.createElement('button');b.className='card';let image=document.createElement('img');image.alt='';image.src=s.cover||'data:image/webp;base64,'+s.thumb;
 let name=document.createElement('span');name.textContent=s.name;b.append(image,name);b.onclick=()=>switchScene(i,true);$('themes').append(b)
}
pack.forEach(addCard);
function sceneHash(scene){if(scene.local)return '#'+scene.id;return '#'+ scene.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')}
function openLinkedScene(){
 const index=location.hash?pack.findIndex(scene=>sceneHash(scene)===location.hash.toLowerCase()):pack.findIndex(scene=>scene.id===jsonRead('bp.last.2').id);
 const shot=new URLSearchParams(location.search).get('take');
 if(index>=0&&['group','reaction','camera','rest'].includes(shot))poseHistory.set(index,shot);
 if(pack.length){showRail(Math.max(0,index));switchScene(Math.max(0,index))}
}
addEventListener('hashchange',openLinkedScene);
openProjects();

// Keep the editor and reusable templates offline. Skins stay in this window.
let installPrompt;
const installButton=$('install');
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
installButton.hidden=!!standalone();
window.addEventListener('beforeinstallprompt',e=>{
 e.preventDefault();installPrompt=e;installButton.hidden=false;
});
window.addEventListener('appinstalled',()=>{installButton.hidden=true;installPrompt=null;$('installHelp').close()});
installButton.onclick=async()=>{
 if(!installPrompt){$('installHelp').showModal();return}
 const prompt=installPrompt;installPrompt=null;
 await prompt.prompt();await prompt.userChoice;
};
$('closeHelp').onclick=()=>$('installHelp').close();
if('serviceWorker' in navigator&&isSecureContext){
 navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{})
}
