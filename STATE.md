# Continuation state — IntegraX

Updated 2026-11-28 UTC. Read [AGENTS.md](AGENTS.md) and this file first; no chat export is needed.

## Mission and constraints
C20 is active: investigate rigorous arithmetic descriptions for large integers, especially enwik9. Use free standard GitHub Actions runners for computation and Nix for reproducibility. No spending, external submission, access or mission changes without owner approval. Preserve the competition-restricted development license and historical MIT grants. See [C20](research/CAMPAIGN-20.md), [registry](research/README.md), [frontier](benchmarks/FRONTIER.md), and [hosted CI](docs/HOSTED-CI.md).

## Accepted evidence and limits
- E0119–E0144: repeated multi-scale inventory expansion, closure and index controls; E0142 tree search was 2.83× slower; E0143's all-children rule avoided only 0.63% of checks and ran ~7× slower. Details and records are linked from C20.
- E0147–E0149 census/index audit: 243,426 pages, 2,686,415 XML starts, 379,135,343 candidate nodes; 290,180 indexed (0.07654%), so XML enumeration/factorization is not complete.
- E0145–E0150: sparse residual refinement and increasing but noncausal width association; cumulative research JSON was 717,953,786 B at E0150, not an archive.
- E0151 flat and product-tree factors matched on 1,766 residuals; tree was 2.68× slower.
- E0152 [measurement](https://github.com/sguzman/integrax/actions/runs/46153944736), verified [publisher](https://github.com/sguzman/integrax/actions/runs/46170829304), [record](experiments/records/E0152.json), and [remote readback commit](https://github.com/sguzman/integrax/commit/9742b65a144496ade1c405cbc279fc739e48455b): three held-out 65,536–81,920-byte pages produced 82,966 nodes (71,166 complete; 11,800 partial), 33,523 full-inventory hits (40.40%), 957 child hits, 13,900 global hits, and +11,015 distinct factors (47,547→58,562). The 20 nested flat/tree controls agreed at 13,714,728 snapshot bits; tree took 784,278 ms vs 161,686 ms flat (~4.85× slower). Runtime 11,485 s; peak RSS 1,600,188 KiB. Cumulative research JSON is 953,703,882 B (95.37% of the 1 GB corpus), not an archive. Reuse is present at this scale, but its rate did not improve over prior tested widths; no lossless compression result exists.

## Resume here
E0153 [run 46170955372](https://github.com/sguzman/integrax/actions/runs/46170955372) is active, replaying the verified E0152 factors over accumulated residuals. A second E0152 publisher check [46170961355](https://github.com/sguzman/integrax/actions/runs/46170961355) is pending. E0154 compares stratified flat/tree scans after E0153 publication; E0155 then exhaustively prices 64 root subsets and requires a standalone exact decoder. E0156–E0159 scale to 131–164 KiB and nine roots; E0160–E0164 extend to 196–229 KiB and twelve roots, with E0164 gating fused tree queries. E0165 audits the child-factor congruence. Full plan and mathematical limits: [C20](research/CAMPAIGN-20.md). E0152's publisher verified exact byte hashes, factor/cofactor products, radix-256 child synthesis, frozen controls, and cumulative index. No archive or compression result has been verified; human action is not currently required.

## On-demand context
Prior checkpoints and complete history remain archived in [STATE history](docs/history/STATE-through-E0133.md), [through E0128](docs/history/STATE-through-E0128.md), and [through E0117](docs/history/STATE-through-E0117.md). Dashboard deployment is unverified.
