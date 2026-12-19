---
name: rhubarb-look
description: Turn on the pink and purple Rhubarb theme for the Claude app in this project. Use when the person asks for the Rhubarb theme, the project colours, or a pink and purple look.
---
# Rhubarb theme

This folder is a mod that sets a pink and purple look (blush pink in light mode, deep space purple in dark mode) using the Rhubarb game's colours. The look is set in `hooks/register.ts`.

To turn it on in a session where it is not already showing:

1. Load the `plugin-authoring` skill. It names this session's mods folder and starts watching it.
2. Copy this folder's `.claude-plugin/` and `hooks/` into `<mods folder>/rhubarb-look/` (leave out this `SKILL.md`).
3. Run `claude plugin validate <mods folder>/rhubarb-look`. The mod loads when the turn ends.

To change the colours, edit the anchors and roles in `hooks/register.ts` and keep every color six-digit hex.
