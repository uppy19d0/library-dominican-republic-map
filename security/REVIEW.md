# Socket-focused supply-chain review

Assessment date: October 11, 2026. This review distinguishes code changes and observed checks from Socket package scores.

## Applied corrections

GitHub Pages now builds with a read-only token and hands a bounded-retention artifact to a separate deployment job. Only that deployment job can write the gh-pages branch. The site remains a branch-based deployment.

Workflow hardening disables persisted checkout credentials, pins formerly floating action revisions where applicable, installs dependencies without lifecycle scripts, uses a fixed Node release with an OIDC-capable bundled npm, and explicitly requests provenance for publishing. Publication uses already-tested code with lifecycle scripts disabled. CodeQL security-extended covers JavaScript/TypeScript and GitHub Actions. npm and local audit artifacts are excluded from git.

## Validation evidence

- 10 existing and regression Node tests passed. TypeScript and build checks passed where applicable.
- npm audit of the locked dependency graph: zero known vulnerabilities on this assessment date.
- Semgrep: zero findings and zero scan errors in a combined scan of 415 files across the seven reviewed repositories, using `p/security-audit` and `p/javascript` with Community Edition 1.180.0.
- npm package dry runs reviewed for accidental environment files, npm credentials, private keys, git directories, node_modules and tarballs.
- Installed registry dependencies passed `npm audit signatures`; available attestations were also verified.

## Socket interpretation and remaining work

The maintainer profile is [luisaneuris60 on Socket](https://socket.dev/npm/user/luisaneuris60). The supplied screenshots show package-level supply-chain, quality and maintenance scores. Socket's public pages denied automated retrieval from the review environment; its package CLI requires a separate API token. No direct refreshed Socket package score or complete alert inventory is claimed by this review.

[Socket documents](https://docs.socket.dev/docs/package-scores) that alerts, downloads, dependency counts and maintenance/popularity signals contribute to scores. A low score is not itself a vulnerability diagnosis. Filesystem access in a project-writing CLI or subprocess access in the Rust OOM collector serves the documented product function and must be evaluated in context.

Repository changes do not retroactively modify immutable npm versions. The corrected version must be published through the configured trusted-publisher workflow and analyzed by Socket before claiming a package-score improvement. Check the npm owner's trusted publisher configuration; workflow source alone does not configure npm. Zero audit or SAST findings does not prove the absence of vulnerabilities. No downloads, reviews, maintenance history or scores are fabricated, and alerts are not suppressed to obtain 100%.

## Follow-up: December 23, 2026

- The example lockfiles pinned Vite 6.4.3, which is affected by CVE-2026-140097 (GHSA-p4f5-76q4-ffq7), and older `postcss`, `nanoid` and `devalue` releases with published advisories. The React example also set `server.host: true`, the network exposure that advisory requires. Ranges were raised, the exposure removed and stale lockfiles dropped. Published packages never contained the examples.
- CI only audited the root dependency graph, so this was not detected. It now resolves and audits every example.
- `npm audit` could not reach the registry from the environment used for this follow-up; the result must be confirmed by CI.
