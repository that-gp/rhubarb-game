# Rhubarb

A side-scrolling space adventure starring Rhubarb, a pink alien with broccoli hair. Made by Evie and Grant.

**Play:** open `index.html` in a browser, or visit the GitHub Pages site once it's turned on.

## Playing offline on an iPad
1. While online, open the game's GitHub Pages address in **Safari**.
2. Tap **Share**, then **Add to Home Screen**.
3. Open Rhubarb from the home screen. After the first open it works with no internet.

When the game changes, bump `VERSION` in `sw.js` so devices pick up the new copy next time they're online.

## Controls
- Move: the joystick in the bottom-right corner (push up to jump), or the arrow keys
- Jump: push the joystick up, or press Space or Up
- Action buttons in the bottom-left corner: Woof (B), Spin (X), Cartwheel (C), Punch / kick (Z), Rhubarb bomb (F), Asparagus (A)
- Music on or off: the ♪ button in the top-right corner, or M

## Easy mode
Turn it on from the title screen or the "Oh no!" screen (or press E). With easy mode on, running out of hearts sends you back to the checkpoint with full hearts instead of starting the level again. The game also remembers if you reached the checkpoint, so you carry on from there next time.

## Saving
The game remembers the level you're up to and your gems. The title screen then shows **Carry on** (or Enter) and **New game** (or N). New game needs a second tap so it can't wipe your progress by accident. The save lives in the browser on that device, so it doesn't follow you between devices, and clearing Safari's website data wipes it.

## Levels
Every level has 10 treasure chests. Smash them with a punch, kick, spin, cartwheel, bomb or asparagus spear. 2 hold a mega heart that fills your hearts back up, and the rest hold a gem. Finish a level and Rhubarb does a victory dance.

Levels 1–3 are made by hand. After that the game makes new levels as you go, taking turns through Mermaid Island, Fairy Land, Let It Snow, Firework Sparkles and Birthday Party. Every 3rd level ends with a boss fight against Captain Gloop. Each theme has its own tune, made in the browser with no sound files.

## Credits
Font: [Fredoka](https://fonts.google.com/specimen/Fredoka), SIL Open Font License 1.1.

## Claude app theme
`.claude/skills/rhubarb-look` holds a pink and purple look for the Claude app when working on this project. In a new session, ask Claude to "turn on the Rhubarb theme".
