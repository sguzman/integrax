# Continuation state — IntegraX

Updated 2026-12-04 UTC. Read [AGENTS.md](AGENTS.md) and this file first; no chat export is needed.

## Mission and constraints
C20 investigates rigorous arithmetic descriptions for large integers, especially enwik9. Run computation locally with Rust and Nix as currently directed; do not dispatch additional GitHub Actions runs. No spending, external submission, access or mission changes without owner approval. Preserve the competition-restricted development license and historical MIT grants. See [C20](research/CAMPAIGN-20.md), [registry](research/README.md), [frontier](benchmarks/FRONTIER.md), and [hosted CI](docs/HOSTED-CI.md).

## Accepted evidence and limits
- E0119–E0144: inventory/closure/index controls; product-tree 2.83× slower (E0142); all-children saved 0.63% of checks and ran ~7× slower (E0143).
- E0147–E0149 completed the XML candidate census for enwik9: 243,426 pages, 2,686,415 XML starts, 379,135,343 candidate nodes. E0152 brings indexed coverage to 373,146/379,135,343 (0.09842%); census complete, factoring sparse.
- E0145–E0150: sparse residual refinement and a noncausal width association; E0150 cumulative research JSON was 717,953,786 B, not an archive.
- E0151: flat/tree matched on 1,766 residuals; tree 2.68× slower.
- E0152–E0154 ([records](experiments/records/E0152.json), [E0153](experiments/records/E0153.json), [E0154](experiments/records/E0154.json)): at 65–80 KiB, E0152 had 40.40% full-index hits; product-tree controls matched but ran 4.85× slower. E0153 improved 262/56,414 residuals (4,531 overlapping bits); E0154 tree was 3.89× slower than flat. Research JSON was 95.37% of corpus at E0152, not an archive.
- E0155 [record](experiments/records/E0155.json): exhaustive 64-subset pricing selected no factorized roots; exact standalone decode passed. Archive 1,000,000,024 B (+24 B), decoder source 2,553 B separately.
- Reuse is measurable but sparse and does not establish rising hit density or compression. Hierarchical bit savings overlap; factor rows, residuals, identifiers, framing and decoder costs must be charged.

## Resume here
E0156 [record](experiments/records/E0156.json): 131–160 KiB pages, 185,591 nodes, 37.95% full-index hits (below E0152), tree 8.27× slower, no archive gain; 355,751 child-stage bits overlap across objects. E0157 [record](experiments/records/E0157.json): 558,737 objects, 597 refinements, 590 parent improvements, 11,017 overlapping bits removed; cumulative research JSON 149.37% of corpus. E0158 [run](https://github.com/sguzman/integrax/actions/runs/47376299060) was canceled on the owner's local-execution direction.

Local Nix runs: E0158 [record](experiments/records/E0158-local.json) matched flat/tree on 1,853 residuals; tree 6.23× slower. E0159 [record](experiments/records/E0159.json) priced 512 nine-root subsets; best was raw, archive +24 B, standalone decode exact. E0165 [preflight](experiments/records/E0165-E0156-preflight.json) sampled 28,479 edges/4,199 strata; 94,734 congruence predictions matched exact divisibility (35,639 hits, 37.62%; 26.59% excluding whole-span pairs). E0166 [preflight](experiments/records/E0166-E0156-preflight.json) tested 8,651 distinct tail factors across 39 over-cap parents; its sole 13-bit hit was already in `inventory-gcd`, adding no final factor. The corrected local E0164 run was interrupted by the owner pause before emitting a result; rerun from the committed source is required. E0160 and full E0165/E0166 remain gated on E0164 and its generated inventory. [Campaign](research/CAMPAIGN-20.md); [literature](research/LITERATURE-2026-12-04.md).

## On-demand context
Prior checkpoints and complete history remain in [STATE history](docs/history/STATE-through-E0133.md), [through E0128](docs/history/STATE-through-E0128.md), and [through E0117](docs/history/STATE-through-E0117.md). Dashboard deployment is unverified.
