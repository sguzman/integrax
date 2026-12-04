# E0156 page-900 partial artifact

GitHub Actions run: [47248677404](https://github.com/sguzman/integrax/actions/runs/47248677404). This job failed before producing a page row or completion marker. The downloaded output is retained as incomplete evidence; it is not a verified factor inventory and must not be merged or published.

The current run's exact job log was not retrieved before pausing. Do not attribute the previously observed `bounded page selection` assertion to this run without its log. In run 47181625914, the exact log did confirm that assertion at `factor-inventory-e0152.mjs:358`; a subsequent local scan found no qualifying unindexed page beyond 900M. These are distinct observations.

## Captured files

| File | Bytes | SHA-256 |
|---|---:|---|
| `E0156.jsonl` | 2,074 | `bcf949e77f22e66e46e8ce81260ef0c12c080cce93b3f89b456dcf31ef53c512` |
| `E0156.time` | 928 | `aa98ef075d264f28cf7f8ae762105f70caef455c86ab92324a0995deb3cc0c41` |
| `E0156.nix-version` | 17 | `d22514800ea3dd8c4be9e25d5ba9c2e521b32449724bbeba6b849c7cb7aae91b` |
| `E0156.node-version` | 9 | `4409d3bfa08b82f385bd424eeda65fc63b756129f0e89e82df77f1fecafccc14` |

Recorded environment: Nix 2.35.6, Node v24.22.3. Timing reports exit status 1, 14.68 seconds elapsed, 1,274,264 KiB peak RSS. JSONL has seed, resume (373,146 imported factors; 58,562 factors), and frozen-inventory output only through E0119; it has no `FACTOR_PAGE` or completion record. Recompute hashes with `sha256sum *` in this directory.
