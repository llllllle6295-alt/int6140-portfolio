# INT6140 | Human First, AI Amplified.

Future of Work Island is an interactive presentation of four reviewed academic modules, with a direct reading mode and four separate project cases: GLORY, IELTS Mate Pro, supermarket robot simulation, and a redacted email briefing workflow.

- `docs/`: prebuilt static website. GitHub Pages publishes branch `main`, folder `/docs`.
- `source/`: editable, sanitised source, tests, pinned dependencies and necessary assets. Original local projects are retained separately.
- Build: from `source/`, run `npm ci`, `npm test`, then `npm run build`. Copy the resulting `dist/` contents into `docs/`, preserving `.nojekyll`, and commit an update.
- Preview: `python3 -m http.server 8000 --directory docs`, then open http://127.0.0.1:8000/.
- Academic prose, citations and AI declaration retain the reviewed Word content. The website-address placeholder is the only authorised metadata substitution.
- The robot is a software simulation. IELTS is a synthetic-profile, local rules demonstration without real GPT/authentication/backend connections. Email content is a redacted case only; no private mail backend is included.
- Base interface attribution and MIT licence are retained in `source/LICENSE` and the interface footer: Copyright (c) 2026 panggungunvibe.

Publication uses the owner's approved public materials. No original private Word files, account configurations, private mail data, dependencies, or earlier project Git history are included.
