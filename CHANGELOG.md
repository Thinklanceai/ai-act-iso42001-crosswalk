# Changelog

## 1.0.0 — 2026-07-18

Initial public release.

- 11 entries regenerated verbatim from the AEGIS Compliance Bridge source (`mappings.ts`, state of 2026-07-18): 4 high alignments (Clause 6.1 -> Art. 9, Clause 6.2 + Annex B -> Art. 10, Annex A.8 -> Art. 13, Annex A.9 -> Art. 14), 2 partial (Clause 7.5 -> Art. 11 + Annex IV, Clause 9.1 -> Art. 12), 5 confirmed gaps (Art. 43, 48, 49 + 71, 72, 73).
- Notes, references and coverage disclaimer verbatim from source; sources declared at dataset level (ISO/IEC 42001:2023 structure, EU AI Act primary text, published crosswalks: Glacis, Modulos, prEN 18286 Annex D — verified June 2026).
- Schema enforces the invariant: alignment `gap` if and only if no ISO node.
- `omnibus_impact` field reserved in schema; per-article Digital Omnibus tracking planned for v1.1.
