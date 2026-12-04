# E0157 residual-closure timeout artifact

GitHub Actions [run 47297628423](https://github.com/sguzman/integrax/actions/runs/47297628423), source revision `ccd9251051cd5bbba13f5b39741bbdc3a502bf0d` (the verified E0156 inventory publication). The 5,400-second measurement timeout expired with exit 124. No `COFACTOR_SUMMARY` or completion marker was emitted; this artifact is incomplete and was not published as a verified result.

The JSONL contains 597 `COFACTOR_REFINEMENT` rows, summing to 11,017 fewer residual bits over those emitted rows (2,750,812 old bits to 2,739,795 remaining). These rows are only the logged improvements: the script emits no row for an unchanged residual, so 597 is not a count of all rows processed. This is partial, unverified run output, not a compression measurement.

`E0157.time` records 1:30:00 elapsed, exit 124, and 3,351,756 KiB maximum RSS. Environment: Nix 2.35.6, Node v24.22.3. Corpus SHA-256: `159b85351e5f76e60cbe32e04c677847a9ecba3adc79addab6f4c6c7aa3744bc`.

| File | Bytes | SHA-256 |
|---|---:|---|
| `E0157.jsonl` | 2,957,556 | `3cce7769f344f6e2470548b5e604418ca8184d2e4e3ae366a9060fe1f0f8f987` |
| `E0157.time` | 942 | `717c4700ad60426050c5b606588b71f8c5b0d47c8dc119ccb6cdb0aa8377b650` |
| `E0157.nix-version` | 17 | `d22514800ea3dd8c4be9e25d5ba9c2e521b32449724bbeba6b849c7cb7aae91b` |
| `E0157.node-version` | 9 | `4409d3bfa08b82f385bd424eeda65fc63b756129f0e89e82df77f1fecafccc14` |

An extended retry, run 47356372616, was dispatched against the same source and is being tracked separately. The partial artifact is retained and must not be merged into a complete publication.

## Commands and provenance

Both attempts used revision `ccd9251051cd5bbba13f5b39741bbdc3a502bf0d`, corpus file `data/enwik9` with SHA-256 above, and the published E0156 index/refinement manifest. Nix and Node versions are captured in the files above.

Initial measurement command (the 5,400-second timeout):

```sh
/usr/bin/time -v -o data/E0157.time timeout --kill-after=10s 5400s nix develop --no-update-lock-file --command node --max-old-space-size=5120 experiments/xml/inventory-scale-closure.mjs data/enwik9 > data/E0157.jsonl
```

The extended retry uses the same command with `9000s` in place of `5400s`; its workflow is `.github/workflows/retry-inventory-closure-e0157.yml`. The run logs only changed residuals, so this partial output cannot show how many unchanged residuals were examined before timeout.
