# EU AI Act × ISO/IEC 42001 Crosswalk

An open, versioned, machine-readable mapping between **ISO/IEC 42001:2023** (AI management systems) and the **EU AI Act** (Regulation (EU) 2024/1689) — alignments scored, gaps explicit.

Maintained by [AEGIS](https://aegis-eu.com), an independent, non-profit EU AI governance observatory. This dataset is the open reference behind the AEGIS Compliance Bridge, regenerated from its source-verified mappings.

## The premise

**ISO/IEC 42001 certification is not AI Act compliance.**

The standard is a management-system framework; the regulation is product law. Parts of the regulation are genuinely supported by a well-run management system — risk management, data governance, transparency, human oversight. Others — conformity assessment, CE marking, EU database registration, post-market monitoring, serious-incident reporting — have **no ISO/IEC 42001 equivalent at all**. Vendors selling certification as compliance are selling the first half and hiding the second. This dataset makes both halves inspectable, mapping by mapping, with sources.

## What's inside

| Path | Content |
|---|---|
| `data/crosswalk.json` | The dataset: 11 entries — 4 high alignments, 2 partial, 5 confirmed gaps |
| `schema/crosswalk.schema.json` | JSON Schema (draft-07) the dataset validates against, including the invariant `gap ⇔ no ISO node` |
| `CITATION.cff` | Citation metadata (GitHub renders a "Cite this repository" button) |
| `CHANGELOG.md` | Versioned history of every mapping change |

## Data model

Each entry carries:

- `id` — stable identifier, verbatim from the AEGIS source (`m_risk`, `m_conformity`, ...)
- `iso` — ISO/IEC 42001 clause or Annex A control (`ref`, `title`), or `null` where the AI Act obligation has no ISO 42001 equivalent
- `ai_act` — article reference (including combined refs such as `Art. 11 + Annex IV` and `Art. 49 + 71`), title, and the **regulation version(s)** the mapping is verified against (`2024/1689` baseline; `omnibus-2026-05` reserved)
- `alignment` — `high` | `partial` | `gap`
- `note` — the source-verified analysis: why the mapping holds, and precisely where it stops
- `status`, `last_review` — every mapping is dated; regulations move, so does this file

Sources are declared at dataset level: the ISO/IEC 42001:2023 clause and Annex A structure, the primary AI Act text on EUR-Lex, and published control-by-control crosswalks (Glacis, Modulos, prEN 18286 Annex D). Verified June 2026.

## Alignment scale

- **high** — the ISO 42001 clause/control directly supports the obligation; enhancements may still be required
- **partial** — the clause/control supports the obligation but not its specific format, content or technical requirements
- **gap** — no ISO/IEC 42001 clause or control addresses the obligation

## Version awareness

The AI Act is a moving target. Each mapping is pinned to the regulation version it was verified against. The `omnibus_impact` field (reserved, v1.1) will flag entries affected by the Digital Omnibus provisional agreement of 7 May 2026 — `none`, `amended`, `timeline`, or `under-review`.

## Validate

```
npm install
npm run validate
```

## Cite

See `CITATION.cff`, or use GitHub's **Cite this repository** button. If this crosswalk informs your gap analysis, audit prep or research, a citation keeps the reference maintained.

## Contributing

Corrections and additions are welcome **with primary sources**. A pull request that changes a mapping must state which article/clause text supports the change. Assertions without sources are closed.

## Scope and disclaimers

> ISO/IEC 42001 certification does not by itself establish EU AI Act conformity. The two are complementary: ISO 42001 covers organisational AI management processes; the AI Act imposes product-level obligations, conformity assessment and enforcement. This mapping reflects published crosswalk analysis and must be validated against the current legal text before reliance.

- This is a reference dataset, not legal advice.
- ISO/IEC 42001 text is copyrighted by ISO/IEC; this dataset references clause numbers and titles only and reproduces no normative text. Obtain the standard from [ISO](https://www.iso.org/standard/81230.html).
- AI Act references point to the [EUR-Lex consolidated text](https://eur-lex.europa.eu/eli/reg/2024/1689/oj).

## License

Dataset and documentation: [CC BY 4.0](LICENSE). Reuse freely, with attribution.
