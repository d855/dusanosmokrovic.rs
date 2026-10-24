---
title: "Why My Site Looks Like a Terminal"
description: "I redesigned this site and deleted almost everything. Notes on taste, minimalism, and building a personal site with an AI pair."
date: 2026-10-20
tags: ["design", "astro", "meta"]
---

The old version of this site had a lot going on. A big serif headline. Floating shapes that moved away from your cursor. A custom cursor. Grain textures. Soft orange glows in the corners. It looked nice in screenshots.

It also didn't look like me. It looked like a portfolio template trying hard to look like it wasn't a template.

So I deleted almost all of it.

**What's left.** Monospace type, [Geist Mono](https://vercel.com/font). One accent color. A faint grid at the top that fades out. A blinking cursor after my name. Navigation that looks like `./blog`. That's basically the whole design.

I spend most of my day in [a terminal and an editor](/uses). Monospace is what my work actually looks like. The site should feel like that, not like a design agency.

**Minimal isn't the same as empty.** The hard part of a minimal design isn't removing things, it's deciding what stays. Every detail that's left has to work harder. The `$ whoami` prompt above my name is doing a lot: it says "developer" and sets the tone without a single word of explanation. The date format is `2026-10-20` because that's how I write dates in code and how they sort correctly.

**Little things for people who look closely.** The footer shows the git commit this version was built from. The header shows what I'm listening to on Spotify, when I'm listening. The theme toggle says `[light]` or `[dark]` like a flag. None of these are necessary. All of them make me smile, which for a personal site is a good enough reason.

**Built with an AI pair.** I did this redesign with [Claude Code](https://claude.com/claude-code), and it was a good example of [how I work now](/blog/my-workflow-in-2026). I described the direction: minimal, modern, a bit geeky. It made a first pass. Then most of the work was taste. Too big, too clever, wrong color, translation sounds robotic, the theme button should show the theme you'd switch to, not the current one.

None of those were hard to fix. All of them needed someone to notice them. The model is fast at producing options. Deciding which one is right, and noticing when something is off, is still on me. That's true for client work too, it's just easier to see on your own site.

**It's also in Serbian now.** I'm from Belgrade and a lot of people I work with read Serbian first. Switch with the `en / sr` toggle in the header. The first draft of the translation was correct and completely lifeless, so I rewrote the voice until it sounded like something I'd actually say.

**Fast by default.** [Astro](https://astro.build) builds static HTML. No framework runs in the browser. The only JavaScript is the theme toggle, the clock and the now-playing widget. The page is basically text, which is what a blog should be.

I don't know how long I'll keep this design. Probably until I get bored of it, which is how personal sites are supposed to work. But for now it feels like mine, and that's the whole point.
