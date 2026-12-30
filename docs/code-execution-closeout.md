# Code execution research closeout

The 01–03E programme is closed. No further research campaigns, recovery/staging admission, 04 delegation or 05 routing are opened by this closeout.

Confirmed examples release/integration target: main at `5be314fb4feb44ba4f702a4ae06900d0717113be` on 2026-12-30. This repository does not publish the CLI package; main drives the examples workflow. That workflow was not run because it executes external missions. The cleanup branch preserves its existing package/configuration, missions and unrelated scripts.

Research scripts, experimental example missions, local dependency links and experimental README advertising were never on main. They remain in the preserved research working tree and archive, rather than being copied into the release tree. This branch adds only closeout documentation.

The sanitized recoverable archive is at `research-archives/code-execution-closeout-20261230/archive.tar.gz` in the shared workspace, with an inventory, per-file SHA-256 manifest, extracted sibling trees and archive-reference.json. Bundle SHA-256:

`478f0270e3c6d02c4fa5cb4f05189f5d4476535a82827f69ccafc9c7c523d8e3`

All 15,000 captured files were verified after extraction. This includes the 01–03E documentation, frozen plans, failed attempts, raw traces, source snapshots, analyzer versions and verification manifests. Local credentials, authentication state, runtime output outside the research fixtures and node_modules are excluded. All sealed evidence remains byte-identical. Current-source references in historical manifests resolve against the extracted research trees; they must not be rewritten to describe the production release tree. Storage is local; off-host replication is not performed.

The companion CLI cleanup starts at main `7f4c5b17eaff8cc5d2e48eeeca9ccc11085bbbed`. It adds explicit rejection of retired execution settings while preserving ordinary tools, browser permission controls, mission anchors, click fixes, human/managed execution and separately reviewed shared telemetry. Main already lacks the experimental runtime and QuickJS. The working research trees are not release branches and remain unchanged.

No package/version/dependency edits, benchmark runs, external example missions, commits, merges, publication or deployment were performed as part of this preparation. Review the CLI patch and archive integrity before any later merge decision.
