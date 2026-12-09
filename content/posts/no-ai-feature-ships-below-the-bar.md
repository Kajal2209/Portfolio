---
title: "No AI Feature Ships Below the Bar: Gating Releases With an Eval Set"
date: "2026-11-20"
excerpt: "At SkillBrew.AI, nothing in AI interviews, voice screening or candidate reports shipped until it passed a 200+ case eval set at 90%+ scoring accuracy. Why a hiring product needs a hard gate, and how to make one a team will actually respect."
tags: ["AI / LLM", "Evals", "Product Craft"]
readTime: "6 min read"
---

In most products, a bad release is an annoyance. In an AI hiring product, a bad release scores a real candidate wrong. That person never sees the bug report. They just don't get the call back.

That is why, when I owned the AI evaluation roadmap at SkillBrew.AI, the rule was simple: **no AI feature shipped until it passed a 200+ case eval set at 90%+ scoring accuracy.** It covered AI interviews, voice screening and candidate reports. No exceptions for deadlines, demos or "it looked fine when I tried it".

## Why "it looked fine" is not a test

LLM features fail quietly. A prompt change that makes ten answers better can make three others worse, and nobody notices because nobody reads those three. A manual spot check tells you the feature *can* work. It does not tell you how often it does.

An eval set turns "seems good" into a number you can argue with. Once the number exists, the conversation changes from "do we like it?" to "did it clear the bar?". That is a much shorter meeting.

## What goes into the set

The set is a product artifact, not an engineering one, so I treat it like a PRD:

- **Real shapes of input.** Cases look like what candidates and recruiters actually send: short answers, long answers, off-topic answers, answers in a different language.
- **An expected score for each case,** written down before the model ever sees it, so the target can't drift toward whatever the model produced.
- **The awkward cases on purpose.** The ones where a human reviewer would hesitate are the ones that matter most, because that is where a model is most confidently wrong.

Two hundred cases is not a magic number. It is enough that one lucky answer can't carry the result, and small enough that the team can still read the failures.

## Where the bar comes from

90% scoring accuracy was the line we agreed on before building, not after. Setting the bar after you see the results is how a bar turns into a formality. Agreeing on it first means that when a release misses, there is nothing to negotiate: you fix it, re-run, and try again.

## Reading the failures, not just the score

The score decides *whether* something ships. The failures decide *what to do next*. When a run misses, I sort the failing cases into groups: a prompt problem, a rubric problem, a data problem, or a case where the expected answer itself was wrong. Each group has a different owner and a different fix. A single accuracy number hides all of that.

## What it bought us

The gate made AI releases boring in the best way. BrewVoice, our multilingual voice screening agent, went from PRD to production in 12+ languages and has screened 5,000+ candidates, halving first-round screening time. The interview report replaced raw transcripts with a scoring rubric, a competency radar and cited evidence. Both went through the same gate.

## If you're starting from zero

1. **Write ten cases before you write the prompt.** If you can't say what a good output looks like for ten inputs, you aren't ready to build.
2. **Agree on the bar with engineering and the business before the first run.** Put it in the PRD.
3. **Make the eval run part of release, not a side project.** If it's optional, it will be skipped exactly when it matters.
4. **Grow the set from production.** Every surprising real-world output becomes a new case.

The eval set is the most honest spec an AI product has. It says, in examples, what "working" means, and it says it before anyone has a reason to fudge it.
