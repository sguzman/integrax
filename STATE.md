# Continuation state — IntegraX

Updated 2026-11-28 UTC. Read [AGENTS.md](AGENTS.md) and this file first; no chat export is needed.

## Mission and constraints
C20 investigates rigorous arithmetic descriptions for large integers, especially enwik9. Use free standard GitHub Actions runners for computation and Nix for reproducibility. No spending, external submission, access or mission changes without owner approval. Preserve the competition-restricted development license and historical MIT grants. See [C20](research/CAMPAIGN-20.md), [registry](research/README.md), [frontier](benchmarks/FRONTIER.md), and [hosted CI](docs/HOSTED-CI.md).

## Accepted evidence and limits
- E0119–E0144: repeated multi-scale inventory expansion, closure and index controls; E0142 product-tree search was 2.83× slower; E0143's all-children rule avoided only 0.63% of checks and ran ~7× slower. Details and records are linked from C20.
- E0147–E0149 completed the XML candidate census for enwik9: 243,426 pages, 2,686,415 XML starts, 379,135,343 candidate nodes. E0152 brings indexed coverage to 373,146/379,135,343 (0.09842%); census complete, factoring sparse.
- E0145–E0150: sparse residual refinement and a noncausal width association; E0150 cumulative research JSON was 717,953,786 B, not an archive.
- E0151 exact flat/tree match on 1,766 residuals; tree 2.68× slower.
- E0152 [measurement](https://github.com/sguzman/integrax/actions/runs/46153944736), verified [publisher](https://github.com/sguzman/integrax/actions/runs/46170829304), [record](experiments/records/E0152.json), read back at [commit 9742b65a](https://github.com/sguzman/integrax/commit/9742b65a144496ade1c405cbc279fc739e48455b): three held-out 65–80 KiB pages yielded 82,966 nodes (71,166 complete; 11,800 partial), 33,523 full-inventory hits (40.40%), 957 child hits, 13,900 global hits, and +11,015 factors (47,547→58,562). Twenty nested flat/tree controls matched at 13,714,728 snapshot bits; tree took 784,278 ms vs 161,686 ms flat. Runtime 11,485 s; peak RSS 1,600,188 KiB. Cumulative research JSON reached 953,703,882 B (95.37% of corpus), not an archive.
- E0153 [measurement](https://github.com/sguzman/integrax/actions/runs/46170955372), verified [publisher](https://github.com/sguzman/integrax/actions/runs/46173849015), [record](experiments/records/E0153.json), and [readback commit 5bb599b7](https://github.com/sguzman/integrax/commit/5bb599b74c014d835cf61015824a43226d5956b7): replay over 56,414 partial rows improved 262 (four completed), removing 4,531 overlapping bits. The E0152 cohort improved 28/11,800 rows (575 bits; 0.2373%) vs historical 234/44,614 (3,956 bits; 0.5245%). New refinement JSON is 397,247 B; cumulative research JSON is 954,101,129 B (95.41% of corpus), not an archive.
- E0154 [run](https://github.com/sguzman/integrax/actions/runs/46177619778), [record](experiments/records/E0154.json), read back at [commit 337b2c83](https://github.com/sguzman/integrax/commit/337b2c8316701f551f2af8f6f8270384919d52c5): exact agreement on 1,838 width-stratified residuals; tree query 1,364,236 ms vs flat 350,612 ms (3.89× slower), 77 ms build; runtime 1,719 s and peak RSS 327,144 KiB.
- E0155 [run](https://github.com/sguzman/integrax/actions/runs/46180215779), [record](experiments/records/E0155.json), remotely committed at [2cc6b772](https://github.com/sguzman/integrax/commit/2cc6b772d51b14367644ba462bc5d015bce445ec): exhaustive 64-subset pricing selected no factorized roots; standalone decode matched all bytes and SHA-256. Archive 1,000,000,024 B (+24 B); decoder source 2,553 B separately.
- Reuse is measurable but sparse and does not establish rising hit density or compression. Hierarchical bit savings overlap; factor rows, residuals, identifiers, framing and decoder costs must be charged.

## Resume here
E0156 [run 46180781976](https://github.com/sguzman/integrax/actions/runs/46180781976) is dispatched for 131–164 KiB pages after the E0155 readback-gate fix; E0157–E0165 continue closure, index controls, archive pricing and child-factor congruence. E0155 is a verified negative archive result (+24 B, decoder source separate). Full plan and limits: [C20](research/CAMPAIGN-20.md). No compression win is verified; no human action is required.

## On-demand context
Prior checkpoints and complete history remain in [STATE history](docs/history/STATE-through-E0133.md), [through E0128](docs/history/STATE-through-E0128.md), and [through E0117](docs/history/STATE-through-E0117.md). Dashboard deployment is unverified.
