# Golden Yolk Fried Rice — make.fun entry

Competition: `u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e`
— "The Seriously Upgraded Fried Rice Recipe". Pot $2, 1 paid place (#1 $2.00).
Deadline Thu 3 Dec 2026 22:25 WIB (2026-12-03T15:25:00Z). Free entry.

## The entry

`main.ts` writes one complete fried rice recipe to
`/output/entry.txt` (967 chars UTF-8, inside the 1–1000 gate, no trailing
newline). The upgrade: cold day-old rice is tossed with an egg yolk and
cornflour before it hits the wok, so every grain fries golden and
separate — the golden-yolk coat. The sauce is seven elements (light soy,
dark soy, oyster sauce, Shaoxing wine, sesame oil, sugar, white pepper);
chicken, egg, peas, carrot, garlic, ginger and spring onions all carry
exact amounts; steps give times and heat (highest heat, smoking oil,
90 seconds untouched to char); two variation ideas (prawns + chilli
crisp; kimchi + melted cheddar) and three tips labelled by what they
protect — separate, smoky, never soggy — each with its mechanism.

## Method

34 candidate drafts were written across distinct angles (golden-yolk
template, sensory-first, beginner-first, sauce-science, variation-led,
tip-led, and 18 protein/flavour lanes from kimchi-cheddar to
carbonara-style), each scored 1–5 on the five judge-brief criteria in
order: completeness, flavour, inventiveness, clarity, variations+tips.
13 drafts failed the 1–1000 gate; three trim rounds saved four of them.
The top five were compared pairwise in a round-robin; the winner is
W1u, the only draft scoring 5 on all five criteria while gate-valid
(round-robin 4-0). Fallbacks: C3 kimchi cheddar (896 chars, 24/25),
C5 miso butter mushroom (931 chars, 24/25), W2 tight golden yolk
(893 chars, 23/25). Full table, all drafts, scores and pairwise
reasoning: `../candidates.md`.

## Run

```sh
node main.ts   # writes /output/entry.txt, prints char/byte count + sha256
```

Deterministic: repeated runs produce byte-identical output.

## Verification

Run from this directory:

```sh
node main.ts && sha256sum /output/entry.txt && wc -m /output/entry.txt
```

Expected: 967 chars, 973 bytes, sha256
`74cd911c92a4bf35169571e57d9a007c451433c93369548ec2985b2cb3bb7f51` —
measured on a deterministic double-run (both runs byte-identical).

Anchor: `makefun anchor 242b4eabd2c68753c15ce47004516f3a165b0759 round 34473938`
(LICENSE commit `5b041d9`).
