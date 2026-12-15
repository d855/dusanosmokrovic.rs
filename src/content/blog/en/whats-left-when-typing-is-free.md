---
title: "What's Left When Typing Is Free"
description: "AI writes most of my code now. So what exactly is the client paying for? Short answer: the same thing as before, it's just easier to see."
date: 2026-12-15
tags: ["ai", "career", "product"]
---

There's a question hanging over every software project right now, and sooner or later a client is going to say it out loud: "If AI writes the code, why does this still cost money?"

It's a fair question. [Most of my code starts as a model's draft](/blog/reviewing-code-you-didnt-write) these days. Something that used to take an afternoon of typing can take ten minutes. Pretending otherwise would be silly, and clients can tell.

So I'd rather answer it properly. If typing is close to free, what's left?

**Figuring out what to build.** A client says "we need an approval step for orders." A model will happily build that in minutes. But who approves? What happens when that person is on vacation? Does changing the quantity after approval send it back? Can a salesperson approve their own order?

None of that is in the request. The model will either ask, if you're lucky, or pick an answer and move on without telling you. The client often doesn't know the answers either, because until now it was handled by someone walking over to someone else's desk.

Getting those answers out of people's heads is the job. It always was. It used to be hidden behind two weeks of coding, so it looked like a small part of the work.

**Knowing the business.** Two companies can both ask for "discounts" and mean completely different things. One has a percentage per customer. The other has a price list, a volume discount, a handshake deal from years ago, and an unwritten rule about which one wins.

A model knows how discounts work in general. It doesn't know how they work *here*, unless somebody tells it. That somebody has to have sat in the meetings, asked the annoying questions, and remembered the answers. You can write a lot of it down, and you should. But someone has to learn it first.

**Choosing what not to do.** When building was expensive, the price did some of the filtering. Half the ideas died on their own because nobody wanted to pay for them. Now almost any idea can be a working demo by the end of the day.

A demo isn't a product, though. Every feature still has to be supported, explained, secured, and changed later when the business changes. Cheap to build, same price to own. So somebody has to look at a working demo and say "nice, but [no](/blog/saying-no)." That's harder than it was when the demo didn't exist.

**Knowing when it's wrong.** Generated code rarely looks broken. It looks clean, it has tests, and it might round the tax differently than the accountant does. To catch that, you have to know what the right answer looks like before you see the wrong one.

That's the part you can't skip by being fast. If anything, speed makes it worse. More code comes in, and the number of people who truly understand it stays the same.

**Being the one who answers.** This is the big one for me. When an import goes wrong at the end of the month and the invoices are off, the client isn't going to call the model. They call me.

They need someone who picks up, knows the system, finds the problem, fixes it, and tells them honestly what happened. Someone who made the decisions and stands behind them. "The AI wrote that part" isn't an answer. I shipped it, so it's mine.

You can generate code. You can't generate someone to be responsible for it.

**So what does this do to the price?** I think it makes charging for hours of typing harder to defend, and that's fine. Hours were always a strange way to measure this. The better you got, the less you earned for the same result.

Some work really should get cheaper. A simple CRUD screen, a one-off script, a landing page. If your whole offer was turning a clear spec into code, that's an uncomfortable place to be right now, and I don't think it helps to pretend it isn't.

But most specs aren't clear. Most of the risk in a project sits in the misunderstandings: the thing nobody mentioned, the rule everyone assumed you knew. That part didn't get cheaper. And when code comes this fast, a misunderstanding turns into a finished feature before anyone notices.

**What I'd tell a client.** You're not paying me to type. You're paying for someone who'll understand your business well enough to build the right thing, tell you when an idea isn't worth it, and still be around when something breaks. AI means you get there sooner, and more of the budget goes to the parts that matter.

**What I'd tell another developer.** Get closer to the business. Sit in on the calls. Ask why the process works the way it does. Learn what the accountant does with that export after you ship it. None of it feels like coding, and it's the part that's getting more valuable.

And keep your technical skills sharp, because judgment has to come from somewhere. You can't tell a good answer from a bad one in a field you don't understand.

I like this version of the job, to be honest. I got into it because I like building things that work for somebody. Typing was just how you got there.
