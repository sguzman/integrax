# Literature scan — 2026-12-03

Scope: prior and adjacent work relevant to exact arithmetic descriptions, factor reuse across nested XML objects, recursive structured-data compression, and factor-index algorithms. This is a targeted scan, not a systematic review. Queries included “arithmetic compression integer factorization hierarchical dictionary exact lossless compression”, “integer factorization based compression hierarchical factors”, and “recursive object factor reuse compression arithmetic factorization”.

## Claimed method with a fatal issue as specified

Vasileios Alevizos et al., “A Logarithmic Compression Method for Magnitude-Rich Data: The LPPIE Approach,” *Technologies* 13(7), 278 (2025), DOI [10.3390/technologies13070278](https://doi.org/10.3390/technologies13070278), [full text](https://www.mdpi.com/2227-7080/13/7/278).

The paper converts a byte string to a big-endian base-256 integer, partitions its decimal representation, applies repeated base-10 logarithms, and says it stores only `(d,r)`, where `d=floor(X_r)` and `X_r<10`. Its decoder initializes `X_r=d` and reverses with exponentiation. This representation is not injective as stated: `X=10` and `X=11` both stop after one logarithm and produce `(d,r)=(1,1)`, although the inputs differ. The discarded fractional part of `log10(X)` is necessary to invert the transform. The same omission appears in the pseudocode. This disproves the stated bijection for the described encoding; it does not rule out a different scheme that stores sufficient interval/fraction information, but that information would need to be counted and shown to preserve the reported sizes.

The paper claims a median ratio of 0.013 against approximately 0.754 for Zstandard/Brotli, but the presented method and decoder do not establish exact losslessness. Its discussion also acknowledges finite-precision reconstruction concerns. Treat those ratios as unverified claims, not evidence for or against IntegraX. The collision is an exact counterexample to the published `(d,r)` map as written.

## Established adjacent work

- Naoki Kobayashi, Kazutaka Matsuda, and Ayumi Shinohara, “Functional Programs as Compressed Data,” PEPM 2012, [author-hosted paper](https://www.kb.ecei.tohoku.ac.jp/~koba/papers/pepm2012-full.pdf). Represents tree data as functional programs and proves correctness of compression/manipulation transformations. This is close prior art for recursive structured-object descriptions. It does not, from the inspected abstract, establish arithmetic factor inventories or reuse of numerical divisors across XML parent/child values. Any novelty claim must account for this program/tree-compression literature.
- Arnaud Lefebvre and Thierry Lecroq, “Compror: On-line lossless data compression with a factor oracle,” *Information Processing Letters* 83(1), 2002, DOI [10.1016/S0020-0190(01)00308-8](https://doi.org/10.1016/S0020-0190(01)00308-8). The abstract claims linear-time, linear-space lossless compression using a factor oracle and repeated suffix lengths. This concerns string factors/repetitions, not integer divisors; it is an algorithmic comparison candidate only if useful while retaining the arithmetic-factorization question.
- Liefke and Suciu, “XMill: An Efficient Compressor for XML Data,” SIGMOD 2000, already cited in [C20](CAMPAIGN-20.md). XML-aware compression is established prior art; C20's question is narrower: exact arithmetic factors, transfer conditions, and all-in cost of reused inventories within an XML hierarchy.

## Consequence for C20

Keep object-subsumption arithmetic factorization central. The LPPIE paper motivates a mathematical audit, not adopting logarithmic transforms. Recursive tree/program compression and XML compressors strengthen the need for direct matched baselines and careful novelty boundaries. No alternative algorithm in this scan supersedes the active factor-inventory/reuse experiments. Next algorithm work should remain limited to factor indexes and exact residual/GCD searches.

## Evidence and limitations

Source texts/abstracts were inspected on 2026-12-03 through linked publisher or author pages. The LPPIE collision is a derivation from its stated algorithm, not an independent implementation or reproduction. The scan did not inspect all cited datasets/code or establish whether an undocumented side channel exists. No paper benchmark is accepted without a reproducible decoder, exact-byte round trip, and complete side-information accounting.
