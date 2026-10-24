---
title: "Structured Output Saved My Sanity"
description: "Stop parsing LLM text with regex. Ask for a schema, validate it, and treat the model like any other unreliable API."
date: 2026-02-11
tags: ["ai", "llm", "laravel"]
---

My first AI feature extracted data from invoices. Upload a PDF, get back the vendor, the date, the total and the line items. The prompt ended with "Respond in JSON."

It worked about 90% of the time. The other 10% was a nightmare.

Sometimes the JSON was wrapped in a markdown code block. Sometimes there was a friendly sentence before it, "Here's the extracted data:". Sometimes the total was `"1.234,56"` and sometimes `1234.56` and once it was `"about 1200"`. Sometimes a field I needed just wasn't there. I wrote a parser that stripped code fences, found the first `{`, found the last `}`, and hoped. It got longer every week.

Then I switched to structured output, and most of that code went away.

**Ask for a schema, not for JSON.** Every serious model API now lets you pass a [JSON schema](https://json-schema.org/), either directly or as a [tool definition](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) the model has to call. The model's output is constrained to match it. No preamble, no code fences, no missing required fields. The response is just data.

The schema does a lot of the prompt's work too. A field called `total_amount` with type `number` and a description saying "Total including tax, as a decimal number, no currency symbol" is clearer than a paragraph of instructions.

**Still validate.** Structured output guarantees the shape, not the truth. The JSON will parse, the types will be right, and the total can still be wrong. I run every response through a [Laravel validator](https://laravel.com/docs/validation), same as a form request. Dates must be real dates. Line items must add up to the subtotal, within a cent. If validation fails, I retry once with the error message included (same idea as [feeding tool errors back to an agent](/blog/the-agent-pattern-nobody-writes-down)), then give up and flag it for a human.

That retry with the error included is surprisingly effective. "Line items sum to 1180.00 but total is 1234.56" is usually all the model needs to look again.

**Use enums everywhere you can.** If a field can only be `invoice`, `receipt` or `credit_note`, make it an enum in the schema. Free text is where models get creative, and you don't want creativity in your data.

**Let the model say "I don't know."** Make fields nullable when the information might genuinely be missing. If every field is required, the model will invent a value rather than leave it empty. A `null` you can handle. A confident wrong date you'll find three months later.

**Keep the schema next to the code.** I define it as a PHP array in the same class that handles the response, so the schema and the validation rules sit side by side. When one changes, the other is right there.

The bigger lesson: an LLM is an API that sometimes returns garbage. Every other API in my app gets a contract, validation and error handling. The model deserves the same treatment. Once I started treating it that way, the AI features stopped being the scary part of the codebase.

They're just another integration now. Slower and weirder than most, but an integration.
