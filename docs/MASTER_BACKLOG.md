# Mavwu Games — Master Backlog (CURRENT)
Updated: 1 January 2027 (CAT)

## Direction
One browser-first launcher at **play.mavwu.com**, with independent games and a shared visual identity. Play immediately as guest; no account or download required. The platform is deliberately small; features are added when they make play better.
- Hub: `mavwu/Mavwu-Games`.
- First game: `mavwu/Happy-New-Year-Game-Release-Decompress-2027`, mounted at `/decompress`.
- Preserve each game's independent release and data storage. Do not require Firebase or any third-party login for a game to start.
- Typography: Bricolage Grotesque headings and Host Grotesk UI, self-hosted. The game arena retains its own visual style.

## Completed implementation — 31 December 2026
| ID | Work | Evidence / qualification |
|---|---|---|
| MG-001 | Public game launcher and independent game routes | Hub code and proxy examples; public deployment reported by owner; verify both public routes and TLS following each configuration change. |
| MG-002 | Decompress Chaos and Zen | Deterministic client/server scoring, guest nickname, SQLite persistence, replay validation; local automated tests. |
| MG-003 | Power-ups and more approachable opening | Shield, Repair, Overdrive, Nova, Hyper Ricochet, Shockwave (10s), Phantom (9s), Magnet (7s); safe start, waves, wall ricochet; Hyper in Chaos and Zen upgraded to six rebounds in v1.4.0, over twice the previous speed and no hit-stop during Hyper. Mobile tap-to-dash and hold-to-move approved by Alfy after actual playtesting. |
| MG-004 | Rush obstacle-course time trial | Eight sectors, spikes, gears, destructible blocks, Hyper pickup, optional checkpoint practice; one-life ranked completion-time board. Dedicated course version and server replay. **Parked** after playtest; public menu and new ranked starts disabled, existing code and scores retained. |
| MG-005 | Consistent hub/game UI and fonts | Shared flat dark shell and type; responsive visual quality still requires device testing. |
| MG-006 | Ranked persistence and versioning | One combined public Chaos board across both orientations, current ruleset 5 only. Historical rulesets are preserved in SQLite but no longer exposed in the UI or leaderboard endpoint; Rush course 1 separate and parked. No existing scores deleted. 34 local tests passed for v1.5.4. |

| MG-014 | Share my score | Completed Chaos runs share score and canonical game link through native share, clipboard, or manual copy fallback. Three dedicated tests passed. Approved share artwork integrated in v1.5.3. |

## Completed implementation — 1 January 2027
- [x] MG-016 — Fullscreen toggle with custom Mavwu SVG icon, compact expanded fallback, safe-area-aware layout, and standalone Home Screen manifest/icon. Existing run and scores remain intact; two fullscreen interaction tests and mounted manifest tests passed. Actual device fullscreen and standalone guest storage behavior still require playtesting.

## Open backlog (order matters)
### P0 — release readiness
- [ ] MG-007 — Physical gameplay QA: desktop keyboard/mouse and mobile touch; check controls, difficulty, regular and Hyper rebounds, pickup visibility, hit feedback. Tap-to-dash received positive mobile feedback; Rush is parked for a separate design pass.
- [ ] MG-008 — Verify actual public paths, TLS, mounted assets, Chaos API responses and parked Rush start rejection; complete a legitimate run and verify the leaderboard; confirm persistent SQLite survives a redeploy. Never remove the volume.
- [ ] MG-009 — Confirm the hub's game descriptions and modes match the deployed release. Avoid fake score examples, repetitive promotional copy or generic landing page design.

- [x] MG-015 — Approved 1200 × 630 JPEG (149 KB) integrated as Open Graph/Twitter share cover; mounted HTTP image and metadata tests passed. Hub shows same cover and matching restrained charcoal/lime/violet/pink accents. Live redeploy and actual social-client preview pending.

### P1 — player identity and optional progress saving (later)
- [ ] **MG-010 — Keep my progress:** optional account recovery and cross-device saved scores. Guests can immediately play and rank without signing in, with an existing guest cookie and nickname.
  - Preferred design for consideration: **Firebase Authentication with Google sign-in as the first provider**; alternative: verified email one-time link. No password requirement or manually remembered recovery code.
  - Build shared Mavwu Games identity, not a mandatory per-game sign-in. Use a separate Firebase project for Mavwu Games if selected.
  - After a run, offer a small “Keep my progress” action; verify token and project/provider server-side, then associate the verified UID with a stable internal player ID. Never treat email input alone as identity.
  - Preserve existing guest scores: require possession of the current guest session plus the verified account to link it. If a verified identity already has scores, design explicit safe merge/claim rules and avoid duplicate or stolen profiles.
  - Restore same nickname and leaderboard identity on new devices after verified login; keep email private. Game stats remain on the VPS, not Firestore by default. Choose a shared identity mapping and a clear deletion/unlink flow; don't collect unnecessary personal data.
  - Acceptance: guest flow unchanged; secure link/restore; same player across browsers and games; cross-account/invalid token/replay/revocation tests; no verified identity leaks; retained scores and no accidental account merging.
  - **Status: discussed, not implemented.** Alfy prefers to wait until accounts serve real value through unlocks or prize competitions (e.g., K50 airtime); before prizes, establish stronger anti-cheat, verified identities, transparent eligibility and reward rules. No prizes or authentication approved yet.

### P2 — future improvement
- [ ] MG-011 — **Rush redesign (parked):** rethink momentum, directional movement, hazards and instant-death frustration before public reactivation. Retain Course 01 implementation and leaderboard. Test preview locally and version any changed course/physics; add further courses only after the first one is fun.
- [ ] MG-012 — Review mobile accessibility and performance (reduced flashes, screen shake, lightweight rendering), sound responsiveness, and UI consistency.
- [ ] MG-013 — Introduce more original games only after the existing experience is judged satisfying. Keep shared launcher and authentication separate from each independent game backend.

## Release safety
No GitHub Actions build or production DB overwrite. Deploy game and hub independently as needed; keep the same public path and named SQLite volume. Any scoring/physics change needs a versioned leaderboard and deterministic replay checks. Automated tests are not a substitute for physical-device playtesting. Update this document when work is implemented, tested, shipped, blocked or deliberately parked.
