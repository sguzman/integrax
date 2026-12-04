# Continuation state — IntegraX

Updated 2026-12-04 UTC. Read [AGENTS.md](AGENTS.md) and this file first; no chat export is needed.

## Mission and constraints
C20 investigates rigorous arithmetic descriptions for large integers, especially enwik9. Use free standard GitHub Actions runners for computation and Nix for reproducibility. No spending, external submission, access or mission changes without owner approval. Preserve the competition-restricted development license and historical MIT grants. See [C20](research/CAMPAIGN-20.md), [registry](research/README.md), [frontier](benchmarks/FRONTIER.md), and [hosted CI](docs/HOSTED-CI.md).

## Accepted evidence and limits
- E0119–E0144: inventory/closure/index controls; product-tree 2.83× slower (E0142); all-children saved 0.63% of checks and ran ~7× slower (E0143).
- E0147–E0149 completed the XML candidate census for enwik9: 243,426 pages, 2,686,415 XML starts, 379,135,343 candidate nodes. E0152 brings indexed coverage to 373,146/379,135,343 (0.09842%); census complete, factoring sparse.
- E0145–E0150: sparse residual refinement and a noncausal width association; E0150 cumulative research JSON was 717,953,786 B, not an archive.
- E0151: flat/tree matched on 1,766 residuals; tree 2.68× slower.
- E0152 [measurement](https://github.com/sguzman/integrax/actions/runs/46153944736), [publisher](https://github.com/sguzman/integrax/actions/runs/46170829304), [record](experiments/records/E0152.json), [readback](https://github.com/sguzman/integrax/commit/9742b65a144496ade1c405cbc279fc739e48455b): three 65–80 KiB pages, 82,966 nodes; 33,523 full hits (40.40%), 957 child, 13,900 global; +11,015 factors. Twenty controls matched; tree 784,278 ms vs flat 161,686 ms. Runtime 11,485 s, peak RSS 1,600,188 KiB. Research JSON 953,703,882 B (95.37% corpus), not an archive.
- E0153 [measurement](https://github.com/sguzman/integrax/actions/runs/46170955372), [publisher](https://github.com/sguzman/integrax/actions/runs/46173849015), [record](experiments/records/E0153.json), [readback](https://github.com/sguzman/integrax/commit/5bb599b74c014d835cf61015824a43226d5956b7): 262/56,414 partial rows improved; four completed; 4,531 overlapping bits removed. E0152 cohort: 28/11,800 improved (575 bits, 0.2373%); historical: 234/44,614 (3,956 bits, 0.5245%). Research JSON 954,101,129 B (95.41% corpus), not an archive.
- E0154 [run](https://github.com/sguzman/integrax/actions/runs/46177619778), [record](experiments/records/E0154.json), [readback](https://github.com/sguzman/integrax/commit/337b2c8316701f551f2af8f6f8270384919d52c5): exact on 1,838 residuals; tree 1,364,236 ms vs flat 350,612 ms (3.89× slower); runtime 1,719 s, peak RSS 327,144 KiB.
- E0155 [run](https://github.com/sguzman/integrax/actions/runs/46180215779), [record](experiments/records/E0155.json), remotely committed at [2cc6b772](https://github.com/sguzman/integrax/commit/2cc6b772d51b14367644ba462bc5d015bce445ec): exhaustive 64-subset pricing selected no factorized roots; standalone decode matched all bytes and SHA-256. Archive 1,000,000,024 B (+24 B); decoder source 2,553 B separately.
- Reuse is measurable but sparse and does not establish rising hit density or compression. Hierarchical bit savings overlap; factor rows, residuals, identifiers, framing and decoder costs must be charged.

## Resume here
E0156 [record](experiments/records/E0156.json), [measurement](https://github.com/sguzman/integrax/actions/runs/47272206815), [publisher](https://github.com/sguzman/integrax/actions/runs/47297373217): three 131–160 KiB pages, 185,591 nodes and 78,746 factors. Full-index hits 37.95%, below E0152; tree 8.27× slower; no archive gain. Conditional child-trial paragraph hits were 29.46%, 70.59%, 99.71%; phrase hits 3.84%, 3.03%, 37.41%. Gross child-stage savings 355,751 overlapping bits. E0157 retry [47356372616](https://github.com/sguzman/integrax/actions/runs/47356372616) is active; initial attempt timed out and its partial data remains unverified. E0165 stratifies by source page, parent kind, child width and position. [Campaign analysis](research/CAMPAIGN-20.md); [literature](research/LITERATURE-2026-12-04.md); no archive win verified.

## On-demand context
Prior checkpoints and complete history remain in [STATE history](docs/history/STATE-through-E0133.md), [through E0128](docs/history/STATE-through-E0128.md), and [through E0117](docs/history/STATE-through-E0117.md). Dashboard deployment is unverified.
