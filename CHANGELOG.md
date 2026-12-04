# Changelog

## 2026-12-04 — E0156 child-hit heterogeneity
All 185,591 rows show child-source hits only on parents: per-parent rates were 5.81%, 6.45%, and 36.66% across the three pages. Conditional on actual child-factor trials, paragraph hit rates were 29.46%, 70.59%, and 99.71%; phrase rates were 3.84%, 3.03%, and 37.41%. Gross child-stage reductions total 355,751 overlapping bits; the third page contributes 325,167. Observed differences persist beyond candidate availability; causes remain unknown. A 185,039-edge preflight supports E0165 source-page/parent-kind/parent-width/child-width/position strata (2,217 maximum sample pairs at quota 20). [Campaign analysis](research/CAMPAIGN-20.md).

Local E0165 preflight against the E0156 inventory sampled 28,479 edges across 4,199 strata and checked 94,734 child-factor congruences against authentic bytes. Formula predictions matched direct divisibility on every check; 35,639 comparisons hit (37.62%), falling to 26.59% when whole-span pairs are excluded. Hit rates varied with factor size. This is descriptive, stratified sample evidence, not a population-wide estimate. Full E0165 remains pending the E0160 inventory. [Record](experiments/records/E0165-E0156-preflight.json).

The three newest E0156 pages had four parents above the 64-candidate cap (4,631 tail terms), none with a top-64 child hit. The whole-index E0166 preflight found 39 over-cap parents and tested 8,651 distinct tail factors: one hit removed 13 residual bits, but that factor was already in `inventory-gcd`, so the final factor inventory gained nothing. Tail checks were 3.47× the baseline top-64 checks. [Record](experiments/records/E0166-E0156-preflight.json). The full E0160 audit remains pending.

E0157 completed exact residual refinement over 558,737 indexed objects: 597 cofactor refinements, including 590 parent improvements, removed 11,017 overlapping bits and completed eight decompositions. Cumulative research JSON reached 1,493,718,084 bytes (149.37% of the corpus), so these refinements do not establish a compressed archive. The follow-on E0158 hosted run was canceled when execution direction changed to local CI.

Local E0158 tested 1,853 deterministically stratified residuals against 78,746 indexed factors. Flat scan and product tree returned identical factors and residuals for every row; product-tree queries took 3,873,589 ms versus 621,280 ms flat (6.23× slower), plus 115 ms tree construction. Runtime was 4,501 s, peak RSS 416,108 KiB. [Full record](experiments/records/E0158-local.json); no archive claim follows from this index benchmark.

Local E0159 priced all 512 subsets of nine non-overlapping XML page roots and selected none. Archive size was 1,000,000,024 B (+24 B); the standalone decoder matched every input byte and SHA-256. The record includes all subset costs, root factorization details, command, Nix/Node versions, and source/script hashes. [Full record](experiments/records/E0159.json).

## 2026-12-04 — E0156 verified; E0157 residual closure underway
E0156's hosted retry and publisher completed exact byte/hash, factor/cofactor, child-partition, frozen-control, and snapshot verification. The 131–160 KiB pages produced 185,591 nodes and 78,746 factors, with full-inventory hits on 37.95% of nodes versus 40.40% at E0152; this does not show hit density rising with scale. Product-tree snapshots matched flat snapshots but were 8.27× slower. Research JSON is side information, not an archive; no compression gain is established. E0157's 90-minute run timed out and its partial output (597 improved residuals, 11,017 bits) is preserved as unverified; an extended retry is running. See [campaign analysis](research/CAMPAIGN-20.md) and [E0157 partial artifact](experiments/records/E0157-run-47297628423-partial/). The Dec 4 targeted scan adds a formal negative result and adjacent prior art in [literature notes](research/LITERATURE-2026-12-04.md).

## 2026-12-03 — E0160/E0164 resilient acquisition
The later gated E0160 measurement, retry, publication and E0164 comparison workflows now retry transient corpus transfers and resume mirror-specific partial ZIPs. All four workflow files pass local `wrkflw validate`.

## 2026-12-03 — E0159 automated chain gate
Fixed the E0159 readback predicate to match the exact round-trip wording emitted by its record, which otherwise would have blocked E0164 dispatch. Added resumable enwik9 acquisition. Workflow, Node syntax, and representative `jq` predicate checks pass.

## 2026-12-03 — E0157 resilient acquisition
The gated E0157 workflows now retry transient corpus transfers, resume mirror-specific partial ZIPs, and correctly run the retry job on manual dispatch. Its publisher records the exact command from `/usr/bin/time` output instead of a stale hardcoded command. Node syntax and local `wrkflw validate` pass; E0157 remains gated on exact E0156 publication.

## 2026-12-03 — E0156 page batching
Reworked timed-out E0156 into three deterministic single-page matrix jobs, each using the same verified pre-E0156 inventory while retaining bottom-up discoveries within a page. Added a streaming artifact merger and changed publication to process page JSONL separately to bound peak memory. Automatic retries reuse completed page artifacts and recompute only missing pages. Local `wrkflw validate`, Node syntax checks, a synthetic three-artifact merge, Rust tests/build, and dashboard check pass. Hosted acceptance and exact publication are pending; E0157 remains gated.

## 2026-12-03 — Local CI and E0156 timeout diagnosis
Nix resolved `wrkflw 0.8.0`; local `cargo test --locked`, `cargo build --release --locked`, and the dashboard check completed. An extra `cargo fmt --check` failed on existing formatting (not a hosted-CI gate). Parsed E0156 retry run 46196354635's 48.5 MB artifact: one 134,900 B page emitted 59,588 rows; the next 151,684 B page emitted 67,972 rows before the 14,400 s timeout; third page not started. Peak RSS 1,842,800 KiB. No publisher verification; telemetry preserved at [E0156 retry record](experiments/records/E0156-retry-46196354635.md). Resumable batching required before E0157. Targeted literature scan and LPPIE collision analysis: [research note](research/LITERATURE-2026-12-03.md).

## 2026-11-27 — E0137 factor reuse; E0138 closure verified
E0137 added 30,964 nested objects / 4,980 net factors on three 25,143–27,457-byte pages. The 33,701-factor inventory improved 12,507 objects and removed 332,140 overlapping residual bits. Paired flat/tree outputs matched; flat took 39.76 s vs. 101.65 s. Cumulative inventory JSON reached 401,879,209 B. E0138 screened 27,104 partials, with 113 refinements / 81 values, four complete, 2,055 overlapping bits; exact publication validated all refinements and persisted 402,518,851 B cumulative JSON. [E0137 record](experiments/records/E0137.json), [E0138 record](experiments/records/E0138.json).

## 2026-11-27 — E0139 larger index comparison
On 1,618 deterministic stratified partials (400 per band where available), flat scans and product-tree GCDs matched exactly and found zero factors. Flat queries took 94.18 s vs. 287.25 s (3.05×), using 53,150,244 divisibility tests vs. 1,618 GCD calls; tree build was 42 ms. The run covered the post-E0138 population of 27,100 partial objects and 33,701 known factors. Zero hits are sample-specific: E0138 had found 113 population-wide refinements. [E0139 record](experiments/records/E0139.json), [run](https://github.com/sguzman/integrax/actions/runs/46043317930).

## 2026-11-27 — E0140 next held-out scale
Three 27,951–29,633-byte pages added 34,957 nested objects and 4,373 new factors (38,074 total). Child/global/full inventory stages removed 58,194 / 81,771 / 391,820 overlapping residual bits. The full inventory improved 14,009 rows. Same-residual flat/tree snapshots matched; flat took 55.45 s vs. 135.38 s. New object/index JSON was 91,641,125 B; cumulative inventory JSON reached 496,707,565 B. Publication validated all 17 frozen controls through E0137, products, byte hashes, child reconstruction and snapshots. [E0140 record](experiments/records/E0140.json), [measurement](https://github.com/sguzman/integrax/actions/runs/46046140033), [publication](https://github.com/sguzman/integrax/actions/runs/46051453568).

## 2026-11-27 — E0134–E0135 next-scale reuse
E0134 added 26,721 nested nodes / 3,913 net factors across three 22,379–24,323-byte pages; child/global/full stages removed 13,725 / 52,503 / 308,457 residual bits. Paired same-residual flat scans and product-tree GCDs agreed exactly; flat took 29.41 s vs. 81.12 s (2.76×). The 251,462,279 flat divisibility checks took less query time than 419,922 tree GCD calls. New object/index JSON was 66,697,701 B; cumulative research inventory JSON reached 320,460,512 B. E0135 then improved 75 parent rows / 51 values by 1,191 bits, completing none; cumulative JSON is 320,574,848 B. E0136 sampled 1,557/22,970 partials across five width bands: exact equivalence, no hits, and flat query time 82.12 s vs. 248.21 s (3.02×). All reductions are overlapping residual counts and research metadata, not archive compression. The E0135 publication now dispatches E0136 with a scoped token to cross GitHub's three-level workflow_run cap. [E0134 record](experiments/records/E0134.json), [E0135 record](experiments/records/E0135.json), [E0136 record](experiments/records/E0136.json).

## 2026-11-26 — E0127 factor propagation closure
Hosted closure propagated E0126 factors across 80,082 objects: 42 parent refinements / 30 distinct values, all witnessed in the new pages, removing 639 overlapping residual bits. Historical objects gained 526 bits of reduction, E0126 objects 113; no article gain, one 19-bit page/root value. Persisted 42 exact rows and provenance after independent product and witness checks. No archive compression claim.

## 2026-11-26 — E0128 and E0129 hosted chain
Three fresh 16,385–18,432-byte pages added 19,173 nodes and 3,346 factors (99,255 objects / 22,124 factors total). On the pages, child/global/full-inventory stages removed 27,518 / 43,051 / 213,702 residual bits incrementally; article savings were 34 bits and page savings zero. Automatic E0129 closure refined 45 parent rows / 35 values across historical and new objects, completed one cofactor, and removed 770 residual bits. Runtime 730.44 s for E0128 and 133.15 s for E0129; peak RSS 1,297,884 / 1,513,748 KiB. Cumulative research inventory JSON is 205,728,852 B (20.57% of corpus), not an archive.

## 2026-11-26 — E0130 factor-index comparison
First dispatch failed before measurement: 26,282 historical shard entries represented 22,124 unique factors. Deduplicated by factor value, then reran on 200 SHA-256-sorted residuals stratified across five object-width bands. Product-tree GCD and flat scans matched exactly; neither found a factor. On this sample flat scans took 11.59 s vs. 40.53 s for tree queries, despite 4,341,574 exact divisibility checks. The index JSON was 8,795,397 B. The result is a small one-run algorithm benchmark, not a full-population claim. [Record](experiments/records/E0130.json), [run](https://github.com/sguzman/integrax/actions/runs/45912716043).

## 2026-11-27 — E0131–E0133 scale and algorithm chain
E0131 added 19,547 nodes / 2,684 net factors at the 19,295–20,635-byte scale; child/global/full-index stages removed 14,360 / 59,992 / 204,273 bits. E0132 propagated factors across the 118,802-object inventory: 50 rows / 36 values, one cofactor completed, 895 bits removed. E0133 compared exact outputs on 913 stratified residuals: flat scan was 2.84× faster than product-tree GCD in one hosted run; neither found factors in the sample. Cumulative inventory JSON is 251,907,951 B (25.19% of corpus), not an archive. E0134–E0136 test direct scans and product trees on paired residuals at the next held-out scale, close newly found factors and repeat the comparison.

## 2026-11-26 — E0125 inventory saturation control
Hosted replay and rescreen of all 62,823 indexed objects using 16,081 factors found zero further refinements or residual bits removed after E0124 overlays; one cofactor had completed. Persisted the stratified summary. No compression result claimed.

## 2026-11-26 — E0126 page scale and inventory publication
Hosted expansion added 17,259 objects and 2,697 factors from three fresh 14,337–16,384-byte pages. Full-inventory reuse removed 186,263 residual bits across overlapping rows, with 20 article bits and zero page bits improved. Published 173 object shards, factor-index deltas, snapshots, and storage accounting after independent byte, factor-product, parent, snapshot, and index checks. No archive compression result claimed.

## 2026-11-26 — E0124 cumulative inventory closure
Hosted closure screened 9,826 partial objects, improving 29 parent rows (21 distinct values) and removing 515 residual bits across overlapping nodes; one cofactor completed. Persisted all 29 exact refinements and summary. Article residuals were unchanged; no compression result claimed.

## 2026-11-26 — E0123 larger held-out inventory scale
Hosted enwik9 run added 16,276 nested objects across three larger pages and 2,448 new factors. Published and verified the 62,823-object / 16,081-factor inventory. Frozen article/page residuals did not change; E0124 cumulative closure started automatically. No compression result claimed.

## 2026-11-26 UTC — F0013 accepted; C14/C15 closed
Hosted E0085 full isolated reconstruction: 232,493,451 B. Independent E0087 confirmed N=32Q with no prime <=997 dividing Q. C16 nontrivial factorization feasibility selected.

## 2026-11-25 — Return to public development and hosted CI
Owner authorized restoring the prior competition-restricted license and public GitHub Actions; prior MIT rights preserved. Prepared hosted E0085 workflow; repository settings and execution pending verification. Local tooling/cache retained as optional fallback.

## 2026-11-25 — Private development and local CI
Owner made repository private, restored MIT, and authorized local wrkflw/Nix CI using existing GitHub App. E0083 passed; E0084 independent replay selected for first local job.

## 2026-11-25 — F0012 accepted, C13 closed
Hierarchical IXB2 217,045,597 B, verified full isolated reconstruction; corrected verification script reproduced identical archive digest.

## 2026-11-25 — Development license changed
Owner-authorized source-available competition restriction; earlier MIT grants and third-party terms preserved. Separate eligible licensing required before Hutter Prize submission.

## 2026-11-25 — F0011 blockwise frontier
Accepted E0074/V0014 (220,113,320 B), isolated full reconstruction. Selected final C13 hierarchical blockwise candidate E0082.

## 2026-11-25 — C05 closed, C06 opened
C03 multiplicative and C05 rational controls showed no authentic slice savings; closed both with reproducible records. Opened finite-field recurrence campaign.

## 2026-11-25 — C04 closed, C03 opened
Accepted F0001/F0002 after isolated enwik9 reconstruction; conditional IX05 reduces archive to 487,166,368 bytes. Closed C04 and opened multiplicative structure campaign.

## 2026-11-25 — C02 closed, C04 opened
IX03 geometric templates, sparse corrections, exact cost/coverage bounds, 30 measured controls (E0003), negative authentic results and C02 closure. Opened mixed-radix/entropy-rank campaign. Full-corpus acquisition and baseline workflow launched.

## 2026-11-25 — C01 closed, C02 opened
Authentic Wikipedia slice controls (E0002), independently verified IX02 synthetic controls, C01 closure, C02 geometric-sum framework.

## 2026-11-25 — C01 first measurements
E0001 synthetic controls, IX02 oracle, format, density bound, independent Rust codec and acquisition scripts.

## 2026-11-25 — Bootstrap
Research ontology, campaigns, foundations, experiment protocols, frontier ledger, paper prospectus, IX01, CI and dashboard.
