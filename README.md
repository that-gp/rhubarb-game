# Rhubarb

A side-scrolling space adventure starring Rhubarb, a pink alien with broccoli hair. Made by Evie and Grant.

**Play:** open `index.html` in a browser, or visit the GitHub Pages site once it's turned on.

## Playing offline on an iPad
1. While online, open the game's GitHub Pages address in **Safari**.
2. Tap **Share**, then **Add to Home Screen**.
3. Open Rhubarb from the home screen. After the first open it works with no internet.

When the game changes, bump `VERSION` in `sw.js` so devices pick up the new copy next time they're online.

## Controls
- Move: the joystick in the bottom-right corner, or the arrow keys
- Jump: the big Jump button (hold it for a higher jump), push the joystick up, or press Space or Up
- Shield: hold the joystick down, or hold the Down arrow. Rhubarb stands still and nothing can hurt him except spikes and falling. He can't attack while it's up.
- Action buttons in the bottom-left corner: Woof (B), Spin (X), Cartwheel (C), Punch / kick (Z), Rhubarb bomb (F), Asparagus (A)
- Cartwheel: a flipping jump that zooms forward. It has a 1.5 second cooldown (the button fades and its bar fills until it's ready). Press Spin in the middle of a cartwheel to spin out of it and float a lot further.
- Bombs and asparagus spears run out and recharge one at a time. The number on the button is how many you've got, and the bar along the bottom fills as the next one comes back.
- Menu: the ⌂ button in the top-right corner (tap it twice)
- Music on or off: the ♪ button in the top-right corner, or M

## Easy and hard
Pick one on the title screen (or press E or H). Each keeps its own progress, and each has a **Start over** button (tap twice).

| | Easy | Hard |
|---|---|---|
| Run out of hearts | Back to the checkpoint with full hearts | Start the level again |
| Made-up levels (4 onwards) | Gentle | As tough as level 3 |
| Rhubarb bombs | Hold 2, one back every 10 seconds | Hold 1, back after 30 seconds |
| Asparagus spears | Hold 3, one back every 1.7 seconds | Hold 1, back after 10 seconds |
| Woof | Bad guys run for 2.5 seconds | Bad guys run for 2 seconds |

Saves live in the browser on that device, so they don't follow you between devices, and clearing Safari's website data wipes them.

## Levels
Every level has 10 treasure chests. Smash them with a punch, kick, spin, cartwheel, bomb or asparagus spear. 2 hold a mega heart that fills your hearts back up, and the rest hold a gem. Finish a level and Rhubarb does a victory dance.

Levels 1–3 are made by hand. After that the game makes new levels as you go, taking turns through all 8 themes: Mermaid Island, Fairy Land, Let It Snow, Firework Sparkles, Birthday Party, Purple Planet, Crystal Caves and Moon Base. Every 3rd level ends with a boss fight. Woof makes the boss run away for a second, and a rhubarb bomb leaves him dizzy for a second, so he can't move or hurt you: that's your chance to punch him.

Each theme has its own tune (made in the browser with no sound files), its own costume for Rhubarb, its own kind of bad guy, and its own boss:

| Theme | Rhubarb wears | Bad guys | Boss (throws) |
|---|---|---|---|
| Purple Planet | His normal look | Plain | General Grumble (space rocks) |
| Crystal Caves | Headlamp | Hard hats and pickaxes | The Crystal King (crystals) |
| Moon Base | Space helmet and air tank | Space helmets | Captain Gloop (goo) |
| Mermaid Island | Snorkel and swim ring | Pirates | Captain Hookbeard (cannonballs) |
| Fairy Land | Fairy wings and a wand | Goblins, with bat wings for flyers | The Goblin King (magic sparks) |
| Let It Snow | Scarf and earmuffs | Beanies and puffer jackets | The Snow Grump (snowballs) |
| Firework Sparkles | Star sunglasses and a cape | Ninjas, flyers ride rockets | Master Kaboom (firecrackers) |
| Birthday Party | Party hat and blower | Tuxedos, flyers hang off balloons | The Party Crasher King (cake) |

## Credits
Font: [Fredoka](https://fonts.google.com/specimen/Fredoka), SIL Open Font License 1.1.

## Claude app theme
`.claude/skills/rhubarb-look` holds a pink and purple look for the Claude app when working on this project. In a new session, ask Claude to "turn on the Rhubarb theme".
