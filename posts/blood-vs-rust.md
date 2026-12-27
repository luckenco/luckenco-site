---
title: "Blood vs. Rust on a $25 budget"
description: "Rust scanned 37 GB of my agent traces twice as fast as Blood. Could a coding agent close the gap for $25?"
category: engineering
socialImage: ../src/assets/writing/blood-vs-rust.png
publishingDate: 2026-12-27
published: true
---

Now that I got [blood](https://blood-lang.org/) on my hands, here's an anecdotal, unscientific and vibe-based "benchmark" against Rust.

## 37 GB of agent traces

The task: I have an agent-breakdown command. It sifts through all my agent traces and gives me a breakdown of my LLM tokens used and the API-equivalent pricing (from both API credits and subscriptions).

This includes 37 GB of real traces across 6 harnesses and 5700+ sessions over the last year.

I've found this to be a good private benchmark. It's a small and simple task but messy enough to exercise some real-world programming concerns at once: recursively walking directories, decompressing .zst files, reading SQLite DBs, parsing different JSON schemas...

Step 1: The starting point is an ESM JavaScript version that uses the Kitty Graphics Protocol to visualize the data in Rex. It took around 7 seconds on every launch on my M5 Max. You can be sure it was unoptimized and had a ton of trivial bottlenecks.

<a href="/img/blood-vs-rust/starting-point.png"><img src="/img/blood-vs-rust/starting-point.png" width="1262" height="456" loading="lazy" alt="JavaScript took 7.1 seconds per run with single-core JSON.parse, one zstd process per archive and no general file cache."></a>

## Rust takes an early lead

The Pre-Hillclimb baselines:

Both implementations were built by multi-agent swarms in Antigravity (Gemini Neon + Helium workers). Each had to survive 3 independent code reviews by a fresh-context Astra 6.3 xhigh agent in omp.

The Rust TUI used battle-tested crates like ratatui, crossterm, rayon, serde_json among others resulting in a 3.61 MiB binary.

The Blood stack was 100% first-party pure-Blood packages resulting in a 4.64 MiB binary.

Both implementations expectedly demolished the ~7s JS script. Roughly 6–12x faster on cold starts and 130x+ faster on warm starts.

Rust comfortably won the speed baseline. Blood, however, already used less than half the memory on warm starts.

The Rust implementation was leaning heavily on established libs and also benefitting from a decade of Rust being in the pre-training data.

<a href="/img/blood-vs-rust/baselines.png"><img src="/img/blood-vs-rust/baselines.png" width="1262" height="904" loading="lazy" alt="Before optimization, Rust vs. Blood: 564 vs. 1,197 ms cold, 46 vs. 54 ms warm, geometric mean of 161.2 vs. 254.1 ms, and 70 vs. 30 MiB of warm RAM."></a>

## How much speed can $25 buy?

I was trying to measure the optimization ceiling per dollar spent. That's why I ran two Astra 6.3 xhigh hillclimbs with $25 API-eq each and no time limitation.

Every round was gated by unit tests + exact output parity against the original script + a `≥1.5%` geomean speedup.

Cutting friction in the agent's inner loop is one of the biggest differentiators in productive agentic coding. Slow builds, opaque errors, mismatched dependencies, subtle footguns results in wasted turns, higher token usage and a more frustrating experience for the programmer.

Blood clearly won this stage. Across 18 iterations, 13 were kept. This was significantly more than the 8 kept iterations for the 21 rounds of Rusts optimization loop.

Blood hit productive optimizations nearly twice as often per round and finished 35 minutes faster. Blood also used more tokens. I am not decided yet if I would score this as a benefit.

One could argue that with cached context reads being cheap, and stalls in the agent loop being quite expensive, Blood achieved nearly 2x higher token throughput per minute for the same $25.

This needs more context and also we can't really extrapolate anything from an experiment with one run each, but it's definitely interesting.

All in all Blood won the hillclimb in terms of optimization velocity.

<a href="/img/blood-vs-rust/hillclimb.png"><img src="/img/blood-vs-rust/hillclimb.png" width="1262" height="588" loading="lazy" alt="Rust spent $25 in 124 minutes and improved its score 2.34×. Blood spent $24.98 in 89 minutes and improved its score 3.68×."></a>

## What makes a language good for an LLM?

To make this as fair as possible:

- both runs were unattended without any interfering work (sequentially)
- fresh empty context per round
- web access: I was trying to mitigate the decade of Rust in model weights by giving both runs access to omp's web_search

<a href="/img/blood-vs-rust/scoreboard.png"><img src="/img/blood-vs-rust/scoreboard.png" width="1262" height="632" loading="lazy" alt="Final scoreboard: Blood won cold scans and Rust won warm starts. Blood’s disk cache was 1.6 MiB vs. Rust’s 16.2 MiB. The diff audit flagged two items for Rust and none for Blood."></a>

The initial implementation roll in Rust was a better one-shot because Blood isn't in the pre-training weights. The Blood agent made more conservative choices upfront, leaving more low-hanging fruit for the later hillclimbing.

Another interesting angle is the reliance on ecosystem crates in Rust vs. Blood's first-party stdlib that's easy to iterate on.

The JSON parsing example that's part of the agent-breakdown is interesting: An agent being able to efficiently use an existing abstraction vs. giving it a bunch of relatively straightforward code that it can read, understand and modify directly.

I wonder how much of what we've traditionally considered an advantage in programming languages changes when the primary user is an LLM.

As a PL enjoyer (not expert) I love how the general wisdom of LLMs freezing Python, TypeScript and Rust as the de facto solutions seems to be proven wrong.

A language with no representation in the model's pre-training data managed to erase Rust's initial performance advantage with $25, access to documentation and about 90 minutes of autonomous tinkering.

Languages designed for tight verification loops have a future and can amplify AI agents dramatically.
