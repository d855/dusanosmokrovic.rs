---
title: "Reviewing Code You Didn't Write"
description: "When the model writes the first draft, review becomes the actual job. Here's what I look for and what I've learned to distrust."
date: 2026-07-15
tags: ["ai", "code-review", "workflow"]
---

Most of the code in my projects now [starts as a model's draft](/blog/my-workflow-in-2026). Which means most of my day is spent reviewing code I didn't write, from an author who never gets tired, never pushes back, and is sometimes confidently wrong.

That's a different skill from reviewing a colleague's PR. A colleague has context, makes consistent mistakes, and will tell you when they weren't sure. A model gives you the same polished confidence whether the code is perfect or quietly broken.

Here's what I've learned to look for.

**Read the diff, not the summary.** The model will tell you what it did. That description is a summary of its intent, not a description of the code. I've had "added validation for the email field" come with a diff where the validation rule was there but never actually applied. Always read the code.

**Look for what's missing.** Generated code is usually good at what's on screen and bad at what's not. The happy path is fine. What about an empty list? A null relation? A user without permission? Two requests at the same time? The model rarely gets these wrong on purpose. It just doesn't think about them unless you ask.

**Watch out for code that's too reasonable.** Models love extra abstractions. A service class with an interface for something that's called once. A config option nobody asked for. A try/catch that swallows an error and returns `null`, which looks defensive and hides the bug you'll spend an hour hunting later. If I wouldn't have written it, I ask whether it needs to exist.

**Check it against the codebase, not against the internet.** Models write code that's correct for the average project. My project isn't average. We have a helper for that. We don't use that package. We always scope queries by tenant. Code can be perfectly valid Laravel and still wrong for this specific app.

**Be suspicious of tests the model wrote for its own code.** If the same model writes the code and the test, the test usually checks what the code does, not what it should do. Same blind spot on both sides. I write the important test cases myself, or at least describe them, before I let the model fill in the rest.

**Run it.** It sounds obvious. Click the button, submit the form, look at the query log. A shocking number of bugs I've caught weren't visible in the diff at all. They only showed up when the thing actually ran.

**Know when to throw it away.** Sometimes the draft is wrong at the root. The wrong data shape, the wrong place in the app. Patching it is more work than starting over with a better description. The sunk cost is a few seconds of generation time. Throw it away without guilt.

The uncomfortable truth is that reviewing is harder than writing. When I wrote everything myself, I understood it because I'd built it. Now I have to understand code I didn't build, quickly, every day. It's tiring in a different way.

But it's also made me a better reviewer of human code. Turns out the questions are the same. They just matter more when nobody on the other side is going to push back.
