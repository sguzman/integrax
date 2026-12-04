# Literature scan — 2026-12-04

Scope: targeted search for prior and adjacent work on arithmetic-expression compression, hierarchical reuse, and exact lossless coding. This is not a systematic review.

## Direct mathematical negative

Armando B. Matos, [“Kolmogorov complexity in multiplicative arithmetic”](https://www.dcc.fc.up.pt/~acm/mrel.pdf), technical report, July 2005. The paper studies minimum expression length in arithmetic systems, including multiplication-only expressions and unary integer representations. It states that when integers use binary (or another positional) representation, expressions using only addition and multiplication are never shorter than the integer itself; unary representation admits different behavior, and the paper derives the value of grouping factors in its formal language. It also gives examples where locally valid or greatest-gain multiplication choices fail to yield a shortest expression.

This is a strong warning against treating factor count or mathematical expression depth as compression. It does not settle IntegraX: its expression language and cost model are not the retained-width big-endian byte-span model used here. The implication for C20 is to keep measuring exact serialized cost, residuals, factor codes, tree framing, and decoder size; no novelty claim follows from this comparison.

## Established adjacent work

- Dominik Kempa and Nicola Prezza, [“At the Roots of Dictionary Compression: String Attractors”](https://arxiv.org/abs/1710.10964), arXiv:1710.10964 (2017; later published in *Journal of Discrete Algorithms* 57, 2019). It relates dictionary compressors including LZ77, straight-line programs, and grammar-based schemes to small sets of text positions capturing substrings, and proves hardness and approximation results for attractor variants. This makes recursive structural/dictionary reuse established prior art. Its substring occurrences are not arithmetic divisors of the big-endian integer values of XML spans, so it is a novelty-boundary reference rather than a replacement method.
- Emiel Hoogeboom, Jorn W. T. Peters, Rianne van den Berg, and Max Welling, [“Integer Discrete Flows and Lossless Compression”](https://arxiv.org/abs/1905.07376), 2019. The paper reports learned bijective integer transforms plus entropy coding for lossless image compression and uses an escape path when encoding would enlarge an input. It is not factor-inventory reuse, but reinforces the need to include a complete code and an explicit raw fallback when evaluating any representation.
- [“Sketching and Streaming for Dictionary Compression”](https://arxiv.org/abs/2310.17980) studies estimating output sizes of LZ77, run-length BWT, and grammar compressors. This may inform future controls for estimating non-arithmetic baselines, but does not provide evidence for arithmetic object-subsumption factorization.

## Consequence for the campaign

The scan supports a negative prior for factorization as a stand-alone binary compressor and a clear requirement to compare against complete serialized costs. It does not refute the narrower empirical question of whether accumulated factors transfer between nested XML byte objects often enough to pay for their index and encoding. Continue that experiment; do not claim compression or novelty from factor reuse counts alone.

## Evidence limits

Primary paper pages or author-hosted PDFs/abstracts were inspected on 2026-12-04. The search was targeted, not exhaustive. Matos’s formal result is not directly transferred to IntegraX's byte-span encoding, and the adjacent dictionary or learned-coding results are not experimental controls on enwik9. No paper result is treated as a reproduction.
