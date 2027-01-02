/**
 * Project catalogue.
 *
 * Ground rule for this file: every claim here has to survive an interviewer
 * opening the repo. Where something is an MVP or a weekend build, it says so.
 * Overselling reads worse than a modest, accurate description.
 */

import { blockArena, isOut } from './releases.js'

export const CATEGORIES = ['professional', 'ai-tooling', 'games', 'mobile', 'data', 'tools', 'academic']

const GH = 'https://github.com/hamzahap'
const arenaOut = isOut(blockArena)

export const projects = [
  // ---------------------------------------------------------------- hero
  {
    slug: 'rugby-platform',
    name: 'All Things Rugby / The Rugby App',
    tagline: 'Live scores, stats and editorial for 100k+ downloads. The day job.',
    year: '2023 — present',
    tier: 'hero',
    category: 'professional',
    status: 'in production',
    description:
      'Full ownership of the backend and platform behind a consumer sports product: high-throughput .NET REST APIs over multiple third-party providers, the SQL data model, Firebase services, a Next.js web front end and a Flutter mobile client. The interesting problem is not any one endpoint — it is that upstream providers disagree with each other, go stale, and occasionally lie, while a user staring at a live match expects a correct scoreline immediately.',
    highlights: [
      'Reached 900%+ throughput gains on the hot paths through in-memory caching, aggregation and concurrency-safe refresh, rather than by scaling hardware.',
      'Built an internal CRM/admin platform with role-based access for admins and authors, custom tournament management, and full override of provider data for matches, fixtures, incidents, stats and media.',
      'Automated the editorial pipeline: scheduled workers ingest news and live match data, match each article to the right matches, teams and feeds, and hand editors AI-drafted articles.',
      'Integrated a heavily customized TipTap editor with smart embeds, plus an AI article generator with selectable GPT models that drafts match reports from live data.',
      'Runs on Azure DevOps pipelines with Docker, across API, worker and scheduler services.',
    ],
    tech: ['.NET', 'C#', 'SQL', 'Next.js', 'Flutter', 'Firebase', 'Docker', 'Azure DevOps'],
    links: [
      { label: 'allthingsrugby.com', url: 'https://allthingsrugby.com/' },
      { label: 'The Rugby App', url: 'https://tr.ee/ACCwg0XR1s' },
    ],
  },
  {
    slug: 'openclaw',
    name: 'OpenClaw workflows at ATR',
    tagline: 'Agent workflows running against live production sports data.',
    year: '2025 — present',
    tier: 'hero',
    category: 'ai-tooling',
    status: 'in production',
    description:
      'OpenClaw is an open-source, local-first AI assistant — I did not write it, I run it. What I built are the workflows on top of it, and the plumbing that makes them trustworthy against live sports data. One drafts the daily rugby brief: pull recent coverage across sources, deduplicate the same story reported five different ways, rank what matters, hand the editorial team a draft rather than a published article. The other watches match feeds through the weekend and raises an alert when inbound provider data disagrees with what the match state says is possible.',
    highlights: [
      'The brief is a draft on purpose. Unreviewed model output in front of readers is a category of risk worth not owning.',
      'Feed watching catches the failures schema validation cannot see: a score that moved backwards, a match still live three hours after full time, two providers reporting different scorelines for one fixture.',
      'Both jobs are really the same job — reconciling sources that disagree — which is why they live in one assistant rather than two services.',
      'Credit where due: OpenClaw itself is open source, by Peter Steinberger. My work here is configuration, custom workflows and integration, not the agent runtime.',
    ],
    tech: ['OpenClaw', 'LLM APIs', '.NET', 'SQL', 'Scheduled jobs', 'Data validation'],
    links: [{ label: 'openclaw.ai', url: 'https://openclaw.ai/' }],
  },
  {
    slug: 'breakline',
    name: 'Breakline',
    tagline: 'One touch. Full speed. No soft landings. 20 chapters, 600 levels.',
    year: '2026',
    tier: 'hero',
    category: 'games',
    status: 'released',
    description:
      'A one-touch precision runner built around instant retries and difficulty that escalates without becoming unfair. Twenty themed chapters across 600 levels, late-jump buffering so a near-miss still feels fair, and second-wind revives for optional continues. Shipped end to end — including the unglamorous half: AdMob with Google UMP consent gating, a one-time $3.99 ad removal purchase, store listing and review.',
    highlights: [
      'Single-tap timing with a fixed-speed runner rhythm and fast restarts — the whole game is tuned around the retry loop.',
      'Late jump buffering and a 3-second safe intro, so the difficulty comes from the level and not from input latency.',
      'Rewarded-ad revives, manual or automatic retry, and configurable sound, music and haptics.',
      'Full release compliance: AdMob mediation, UMP consent, app-ads.txt, and a published privacy policy.',
    ],
    tech: ['Mobile game dev', 'AdMob', 'Google UMP', 'In-app purchases', 'Store release'],
    // TODO(hamzah): add the Google Play URL here once you paste it.
    links: [{ label: 'Game page', url: 'https://hamzahap.github.io/breakline/' }],
  },
  {
    slug: 'edgebloom',
    name: 'EdgeBloom',
    tagline: 'Claim the lines, watch the pattern bloom. 2–8 players, or Pulse AI.',
    year: '2026',
    tier: 'hero',
    category: 'games',
    status: 'released',
    description:
      'A line-capture strategy game: draw the final edge to claim a cell, and closing a shape chains your turn. Supports 2–8 players pass-and-play or a solo run against the Pulse AI opponent, across five board families — square, triangle, hex, diamond and crown — that change the shape of the game without changing the rules.',
    highlights: [
      'Five board topologies share one rule set, so the strategy shifts without the player relearning the game.',
      'Pulse AI provides a solo opponent for one-on-one matches.',
      'Ads deliberately confined to menu and result screens, never mid-game, with a one-time ad-free unlock.',
      'Touch-friendly boards with haptics and a readable score flow from title screen to match.',
    ],
    tech: ['Mobile game dev', 'AdMob', 'Google UMP', 'In-app purchases', 'Store release'],
    // TODO(hamzah): add the Google Play URL here once you paste it.
    links: [{ label: 'Game page', url: 'https://hamzahap.github.io/edgebloom/' }],
  },
  {
    slug: 'context-optimizer',
    name: 'LLM Context Optimizer',
    tagline: 'Ranks, compresses and bin-packs context to fit a token budget.',
    year: '2026',
    tier: 'hero',
    category: 'ai-tooling',
    status: 'complete',
    description:
      'A TypeScript library, CLI and local HTTP proxy that preprocesses context before it reaches a model. A seven-stage pipeline — classify, collect, rank, compress, protect, pack, audit — turns files, diffs, logs and stack traces into a budgeted bundle, with a four-tier protection model that guarantees stack traces and test output survive verbatim rather than being trimmed away exactly when you need them.',
    highlights: [
      'The proxy fronts the OpenAI and Anthropic APIs but only rewrites message arrays past a size threshold — everything else, including SSE streams, passes through byte for byte.',
      'Protection tiers make the bin-packing lossless where it matters: the packer can drop context, but never the stack trace you are debugging.',
      'Around 3.7k lines with 63 passing tests, a clean build and clean typecheck — the best-tested thing I have written outside work.',
      'Compression here is heuristic line trimming and deduplication, not semantic summarization. Worth saying plainly.',
    ],
    tech: ['TypeScript', 'Node.js', 'Commander', 'Vitest', 'tsup', 'node:http'],
    links: [{ label: 'Repo', url: `${GH}/LLMContextOptimizer` }],
  },

  // ---------------------------------------------------------------- major
  {
    slug: 'orbitdesk',
    name: 'OrbitDesk',
    tagline: 'Electron desktop app routing plan/execute/review across three models.',
    year: '2026',
    tier: 'major',
    category: 'ai-tooling',
    status: 'MVP',
    description:
      'A local-first Electron app that runs a four-stage pipeline — plan, assets, execute, review — over a workspace folder you pick, with each stage independently routable to a different provider. Plan with Claude, generate media with Gemini, execute with Codex, review with Claude. Every subprocess, API key and filesystem touch stays in the main process behind a hardened contextBridge preload.',
    highlights: [
      'Cross-platform executable resolution that no tutorial teaches: on Windows it shells to where.exe, de-prioritizes WindowsApps shims and parses npm .cmd wrappers to find the underlying .js entrypoint so it can spawn node directly; on Unix it merges the login-shell environment via env -0 first.',
      'Codex NDJSON is parsed into typed events and the final payload recovered by walking events in reverse and safe-parsing candidates against a Zod schema, so a malformed model response degrades instead of crashing.',
      'Real security posture for a desktop MVP: contextIsolation on, nodeIntegration off, sandbox true, workspace path-escape checks, and API keys redacted in the diagnostic writer before anything is written to disk.',
      'Honest scope: this is an MVP — 5.6k lines built in a short sprint, 26 Node-side tests, no packaging config yet, so it runs from source.',
    ],
    tech: ['TypeScript', 'Electron', 'React 19', 'Zod', 'electron-vite', 'Vitest'],
    links: [{ label: 'Repo', url: `${GH}/OrbitDesk` }],
  },
  {
    slug: 'vibecodemax',
    name: 'VibeCodeMax',
    tagline: 'Reprompts a coding agent until an auditor agrees the work is done.',
    year: '2026',
    tier: 'major',
    category: 'ai-tooling',
    status: 'v0.1 prototype',
    description:
      'A zero-dependency CLI that wraps a coding agent in a verify-audit-retry loop, because agents habitually stop at 80%. Each attempt generates a prompt, spawns the agent, runs your verification commands, snapshots the workspace, then hands an audit packet to either a second LLM auditor or a built-in heuristic one. A continue decision feeds that feedback into the next attempt.',
    highlights: [
      'Termination is designed rather than counted: a SHA-256 hash of filtered git status detects the "agent changed nothing" stall, and a run is only marked complete when an auditor explicitly says so — budget and stall exits stay honestly marked incomplete.',
      'Three agent invocation strategies behind one interface — raw shell, codex exec, and claude -p — handling per-CLI flag translation and prompt-over-stdin.',
      'A heuristic fallback auditor fails runs on non-zero verification exits, missing files, or unchecked markdown checkboxes parsed out of the task tracker.',
      'Zero runtime dependencies, ~2.1k lines, 22 tests. Cost budgets are user-supplied estimates, not measured API spend.',
    ],
    tech: ['TypeScript', 'Node.js', 'node:test', 'JSON Schema', 'GitHub Actions'],
    links: [{ label: 'Repo', url: `${GH}/VibeCodeMax` }],
  },
  {
    slug: 'majlis',
    name: 'Majlis',
    tagline: 'Social multiplayer platform. Mobile app, realtime backend, game engine, admin.',
    year: '2026',
    tier: 'hero',
    category: 'games',
    status: 'in progress',
    description:
      'A social multiplayer platform built around persistent rooms — a community makes a room and it stays theirs to chat in, hang out in, and play casual games in. The design constraint that shapes everything: no gambling, no loot boxes, no wagering. It is built for game nights with people you actually know, so cosmetics and progression give a room its own identity rather than extracting money from it. Structurally it is a TypeScript monorepo: an Expo mobile app, a Fastify API, a React admin dashboard, and shared packages between them.',
    highlights: [
      'Game logic lives in its own package as a generic GameEngine<State, Action>, deliberately independent of both the UI and the transport — it validates moves, applies actions, decides winners and derives the public state each player is allowed to see. Adding Chess or Ludo means implementing an interface, not touching the server.',
      'Realtime is Socket.IO for room presence, chat, typing indicators and match events, with Redis holding presence, socket sessions and in-flight match state so the API layer stays stateless.',
      'PostgreSQL via Prisma for everything durable — users, rooms, messages, matches, wallet transactions, cosmetics, quests, tournaments — with the schema and migrations type-checked end to end against the shared types.',
      'The server derives public state rather than trusting the client, which is the part that decides whether a multiplayer game is cheatable.',
      'Deliberately gambling-free: monetization is fixed-price cosmetics and subscriptions through Apple IAP and Google Play Billing. No loot boxes, no randomized purchases.',
    ],
    tech: [
      'TypeScript',
      'React Native',
      'Expo',
      'Fastify',
      'Node.js',
      'PostgreSQL',
      'Prisma',
      'Socket.IO',
      'Redis',
      'React',
      'Vite',
      'Docker',
      'JWT',
    ],
    links: [],
  },
  {
    slug: 'graveyard-shift',
    name: "Hking's Graveyard Shift",
    tagline: 'Co-op roguelite where you are the janitors, and the dungeon is filthy.',
    year: '2026',
    tier: 'major',
    category: 'games',
    status: 'in progress',
    description:
      'A co-op top-down action roguelite about a crew of dungeon cleaners trying to survive a cursed night shift. You fight waves of supernatural filth, pests, trash monsters and haunted bosses using mops, vacuums, sprays and carts. The joke carries real systems underneath — cleanliness and filth are actual mechanics, not set dressing.',
    highlights: [
      'Local co-op with wave-based survival, per-room objectives, shop upgrades and boss encounters.',
      'Endless overtime mode for runs that refuse to end, plus achievement support.',
      'Filth and cleanliness systems drive the state of a room rather than just scoring it.',
      'Enemy spawning built with performance in mind, since waves plus co-op is where these games usually fall over.',
    ],
    tech: ['Godot', 'GDScript', 'Local co-op', 'Roguelite systems', 'Pixel art'],
    links: [],
  },
  {
    slug: 'arcabeasts',
    name: "Hking's Arcabeasts",
    tagline: 'Grid-based fantasy tactics. Four houses, distinct creatures, shrine control.',
    year: '2026',
    tier: 'major',
    category: 'games',
    status: 'in progress',
    description:
      'An original fantasy tactics game where you command a team of magical creatures in turn-based, grid-based battles. Players pick an academy house — Pyrelume, Verdantis, Aethercrest or Duskwoven — each with its own Arcabeasts, abilities, visual identity and tactical role. The game is about positioning, shrine control and mana management rather than raw stat checks.',
    highlights: [
      'Units fill scout, bruiser, caster, tank and support roles, so each house plays to a different tactical rhythm.',
      'Handcrafted battlefield arenas built around shrine control as the win condition.',
      'Data-driven art pipeline feeding sprites, terrain, props, animations and VFX into the battle systems.',
      'Built in Godot, with tactical battle systems and unit/objective rendering written against that pipeline.',
    ],
    tech: ['Godot', 'GDScript', 'Turn-based tactics', 'Pixel art', 'Data-driven pipeline'],
    links: [],
  },
  {
    slug: 'snakes',
    name: "Hking's Snakes",
    tagline: 'Runners versus a snake that grows with every player it eats.',
    year: '2026',
    tier: 'minor',
    category: 'games',
    status: 'in progress',
    description:
      'A fast multiplayer survival game on a grid arena. Runners try to stay alive while a snake — controlled by another player or by AI — hunts them. Every elimination makes the snake longer and more dangerous, so each round escalates on its own without needing a timer to force the ending.',
    highlights: [],
    tech: ['Unity', 'C#', 'Multiplayer', 'Grid movement', 'AI opponent'],
    links: [],
  },
  {
    slug: 'block-arena',
    name: blockArena.name,
    tagline: arenaOut
      ? 'Couch-first party shooter for up to twelve cube robots. Out now on Steam.'
      : `Couch-first party shooter for up to twelve cube robots. On Steam ${blockArena.date}.`,
    year: '2026',
    tier: 'hero',
    category: 'games',
    status: arenaOut ? 'released' : `releasing ${blockArena.date}`,
    description:
      'A party shooter for 2 to 12 players: chunky cube robots on one grid of crates and lanes, one shot and then a reload, so every shot is a decision. Up to eight people play on one PC with any mix of gamepads and keyboards, the rest join online through Steam lobbies or the local network, and bots on three difficulties fill the empty seats.',
    highlights: [
      'Six modes: Free-for-All, Team Deathmatch, Capture the Flag, King of the Hill, Juggernaut and Gun Game, across 13 arenas in seven venues — the last one a Warp Lab with portals, conveyor belts and laser gates.',
      "Couch and online mix freely: four on a sofa against three at a friend's place, with bots for the rest. Windows and Mac play together, and a dropped player rejoins into the same seat.",
      'The bots play every mode properly: they take the flag, hold the hill and hunt the Juggernaut.',
      "Ten robots to unlock, 31 achievements, every control rebindable, and music and sound effects synthesised by the game's own code.",
    ],
    tech: ['Godot 4', 'GDScript', 'Steamworks', 'Online multiplayer', 'Local multiplayer', 'Bots'],
    links: [{ label: arenaOut ? 'Steam' : 'Wishlist on Steam', url: blockArena.steam }],
  },
  {
    slug: 'querypilot',
    name: 'QueryPilot',
    tagline: 'Turns plain English into SQL, then refuses to run it if it is not safe.',
    year: '2026',
    tier: 'major',
    category: 'ai-tooling',
    status: 'active',
    description:
      'An agent that answers questions about a database in English. The model gets the schema as a tool definition and returns structured output rather than prose you regex apart — but the model is the least interesting part. Everything it produces goes through a guard that parses the SQL and rejects anything that is not provably a single read-only SELECT. Default-deny, not blocklist.',
    highlights: [
      'The guard tokenizes rather than string-matches, because "does it contain DELETE" fails on a column named deleted_at.',
      'Rejects stacked statements, comment-based evasion, CTEs wrapping a write, EXEC, SELECT INTO, and any table outside the allowed schema.',
      'The LLM sits behind an interface with a deterministic fake, so the whole suite runs with no API key and no network.',
      'Adversarial corpus of malicious inputs, plus a mutation check: disabling a guard rule must break tests, or the rule was never really tested.',
    ],
    tech: ['C#', '.NET 8', 'OpenAI API', 'SQLite', 'xUnit', 'Docker'],
    links: [{ label: 'Repo', url: `${GH}/QueryPilot` }],
  },
  {
    slug: 'workorderhub',
    name: 'WorkOrderHub',
    tagline: 'Maintenance work orders across three clients of one API: an Angular app, a WPF desk client and MySQL underneath.',
    year: '2027',
    tier: 'major',
    category: 'tools',
    status: 'active',
    description:
      'A work-order system for building maintenance. Requesters raise jobs and supervisors assign and close them in an Angular app. Technicians work their queue in a WPF desktop client. Both call the same ASP.NET Core 8 Web API, which stores everything in MySQL through EF Core and the Pomelo provider. The lifecycle (open, assigned, in progress, completed, closed, or cancelled) is enforced in one domain class, and every change is checked against the version the client last saw. It is a portfolio build that runs locally and in CI and has not been deployed anywhere.',
    highlights: [
      'The API and the WPF client share one C# DTO and route library, so a renamed field breaks the desk build instead of a technician\'s screen. An integration test drives the desk client\'s own API client and view models against the real API.',
      'Integration tests host the API against a real MySQL server, never an in-memory stand-in. They check role policies (403), rows you may not see (404), stale versions (409), utf8mb4 text, and that EXPLAIN on the technician queue actually picks its composite index.',
      'The Angular app uses reactive forms, lazy routes, functional route guards and a JWT interceptor that only sends the token to same-origin API calls and sends you to login on a 401. It is covered by 34 Jasmine/Karma specs.',
      'The WPF view models live in a plain .NET 8 library and are unit tested against a fake API. CI builds and tests all three parts, the WPF job on a Windows runner, then runs a Playwright test through the browser against a fresh MySQL.',
    ],
    tech: ['Angular', 'TypeScript', 'C#', 'ASP.NET Core 8', 'EF Core', 'MySQL', 'WPF', 'MVVM', 'xUnit', 'Jasmine/Karma', 'Playwright', 'GitHub Actions'],
    links: [],
  },
  {
    slug: 'spdesk',
    name: 'SPDesk',
    tagline: 'A SharePoint Online request portal: SPFx web parts, a SharePoint list, and approvals that are code you can test.',
    year: '2026',
    tier: 'major',
    category: 'tools',
    status: 'active',
    description:
      'An internal service-request portal shipped as two SharePoint Framework web parts. In the first, staff submit IT, access, facilities, HR and finance requests and track them. In the second, approvers approve, reject or return requests, and a fulfilment team works the approved ones. Requests live in a SharePoint list read and written with PnPjs. Microsoft Graph, through MSGraphClientV3, handles people search, finds the approver (the requester\'s manager) and sends notification emails. The approval rules are an explicit state machine in TypeScript rather than a Power Automate flow. It is a portfolio build tested offline and has not been deployed to a live Microsoft 365 tenant.',
    highlights: [
      'The approval state machine is a table of transitions plus pure functions. Tests cover every allowed transition, reject every other action and status combination, and enforce segregation of duties, so nobody can approve a request raised for themselves.',
      'SharePoint and Graph sit behind interfaces with in-memory fakes, and updates carry the item\'s ETag. When two approvers act at once, the second gets a conflict instead of silently overwriting. Graph tests assert the exact request paths, filters and sendMail payload.',
      'An offline UI test drives the real React components end to end: submit in the portal, approve in the queue, start and complete as fulfilment, then check that the requester sees Completed.',
      'The list schema is a versioned PnP provisioning template. It is validated against the PnP XSD and loaded by the PnP engine, and a unit test fails if it drifts from the TypeScript data layer. One command runs the checks, the 62 Jest tests and the production build, then inspects the packaged .sppkg.',
    ],
    tech: ['SPFx', 'SharePoint Online', 'React', 'TypeScript', 'Fluent UI', 'PnPjs', 'Microsoft Graph', 'PnP PowerShell', 'Jest', 'GitHub Actions'],
    links: [],
  },
  {
    slug: 'alertpilot',
    name: 'AlertPilot',
    tagline: 'An agent that triages Wazuh SIEM alerts, and can only propose a response until an analyst approves it.',
    year: '2026',
    tier: 'major',
    category: 'ai-tooling',
    status: 'active',
    description:
      'A self-hosted SOC triage agent. It pulls alerts from the Wazuh indexer and investigates each one with read-only tools: OpenSearch queries for related events on the same host, user and source IP, indicator enrichment from a local threat-intel feed, and a lookup in the Wazuh agent inventory. It ends with a structured verdict and a Markdown report. Response actions (isolate host, disable account, open ticket) are queued as proposals, and only an analyst with the right role can approve them. Every prompt, tool call and decision goes into a hash-chained, append-only audit table in PostgreSQL. It is a portfolio build tested against replayed sample logs, not a production SOC deployment.',
    highlights: [
      'CI starts a Wazuh 4.9 manager and indexer in Docker Compose and replays sshd logs (a brute force followed by a successful login, an internal typo, and a line carrying a prompt-injection payload) into real Wazuh alerts. AlertPilot then ingests and triages those alerts, gets an approval over HTTPS and delivers the approved action to a webhook. The indexer user it runs as is shown to get 403 on writes and deletes.',
      'The safety controls are structural rather than model-dependent. Log data sits in nonce-tagged envelopes it cannot close, tool arguments are strict schemas, queries can only pivot on entities from decoded alert fields, and action targets must be entities of the investigation. An adversarial corpus of 20 cases runs against a fake model that does whatever the injected text says.',
      'Approval rules come from a policy file: approver roles per action, and two distinct approvers for disabling an account or isolating a critical asset. Postgres triggers and grants block edits to the audit table, and the hash chain detects changes made even with the triggers disabled. A test with six racing approvers proves an action executes exactly once.',
      'Models sit behind one interface: Ollama for local open-weight models, an OpenAI-compatible hosted API, or an offline fake for CI. A live CI job runs a 1.5B model on CPU, where it usually hits the step budget and escalates to a human. A 3B model on a local GPU completes the investigation. The hosted-API adapter is tested against a local capture server, not a live key. Containment is handed to a SOAR/EDR webhook; actual isolation is out of scope.',
    ],
    tech: ['TypeScript', 'Node.js', 'PostgreSQL', 'Wazuh', 'OpenSearch', 'Ollama', 'OpenAI API', 'Fastify', 'Docker Compose', 'Vitest', 'GitHub Actions'],
    links: [],
  },
  {
    slug: 'legacybridge',
    name: 'LegacyBridge',
    tagline: 'Moving a .NET Framework app to ASP.NET Core one route at a time, with tests that prove nothing changed.',
    year: '2026',
    tier: 'major',
    category: 'tools',
    status: 'active',
    description:
      'A permit-request app for a city permit office, written twice on purpose: first as a .NET Framework 4.8 ASP.NET MVC 5 app on Entity Framework 6 and WCF, then migrated to ASP.NET Core 8 and EF Core with the strangler-fig pattern. A YARP reverse proxy decides route by route which version answers, and both run against the same SQL Server database, where the business rules live in T-SQL stored procedures. It is a portfolio build with seed data, not a live government system.',
    highlights: [
      'Characterization tests: 19 API scenarios run against the legacy MVC controllers on EF6 and against the ASP.NET Core API on EF Core, each on a fresh SQL Server database, and both must match the same snapshots approved from the legacy output. Legacy quirks that consumers rely on, like 200 on create and PascalCase JSON, are kept on purpose.',
      'The old WCF SOAP contract now runs on CoreWCF with the same namespace and operations. Requests are checked against an XSD before deserialization, so malformed or out-of-order elements get a SOAP fault instead of being silently dropped.',
      'Entra ID sign-in (OpenID Connect) for the pages and bearer tokens for the API, with an app role for approvals. An approval emails the applicant and creates a calendar event through Microsoft Graph. Both sit behind fakes so CI needs no tenant, which also means they are tested by configuration and request-shape tests, not against a live tenant.',
      'OWASP controls each have a test: antiforgery on form posts, parameterized SQL only (a source scan fails the build on raw SQL), CSP and security headers, HTML encoding of stored input, role checks. A Windows CI job deploys all three sites to IIS with PowerShell and compares the old and new apps end to end.',
    ],
    tech: ['C#', '.NET Framework 4.8', 'ASP.NET MVC 5', 'ASP.NET Core 8', 'EF6', 'EF Core', 'SQL Server', 'T-SQL', 'CoreWCF', 'YARP', 'Microsoft Graph', 'Entra ID', 'IIS', 'PowerShell', 'xUnit', 'GitHub Actions'],
    links: [],
  },
  {
    slug: 'groundedqa',
    name: 'GroundedQA',
    tagline: 'Document Q&A that cites its sources, and refuses when the answer is not actually in them.',
    year: '2026',
    tier: 'major',
    category: 'ai-tooling',
    status: 'active',
    description:
      'A Python RAG service: LlamaIndex parses PDF and Markdown, chunks it and stores embeddings in Chroma, and a FastAPI endpoint returns answers with citations down to the PDF page. The point of the project is the two things around retrieval. One is an evaluation harness that runs a versioned question set across a matrix of prompts, models and chunking settings. The other is a set of guardrails that turn an unsupported answer into a refusal with a reason. It is a portfolio build over a small synthetic handbook, not a production deployment.',
    highlights: [
      'An experiment is a YAML matrix. Every combination runs through the same pipeline the API uses and is scored on retrieval hit rate, faithfulness, citation accuracy, fact recall and correct refusals. Each run writes JSON and Markdown comparison reports, and CI fails if a gated metric drops.',
      'Retrieved chunks are scanned for prompt-injection patterns before they reach the prompt. The model must return JSON that validates against a schema, with one repair retry. Citations must point at sources it was actually shown, and every answer sentence must be supported by the cited text.',
      'Faithfulness is lexical, which keeps it deterministic and cheap enough to run on every request. The README states the trade-off: a paraphrase that reuses the source words but flips the meaning would pass.',
      'OCI Generative AI (Cohere and generic chat formats, embeddings) and OpenAI sit behind one interface with a deterministic offline fake. CI runs the tests, the gated eval and a Docker end-to-end check with no secrets. The OCI adapter is tested against stub clients, not a live tenancy.',
    ],
    tech: ['Python', 'LlamaIndex', 'FastAPI', 'Chroma', 'OCI Generative AI', 'OpenAI API', 'pytest', 'Docker', 'GitHub Actions'],
    links: [],
  },
  {
    slug: 'payrollcore',
    name: 'PayrollCore',
    tagline: 'HR, timecards and a monthly payroll run, written as PL/SQL packages and tested against a real Oracle database.',
    year: '2026',
    tier: 'major',
    category: 'data',
    status: 'active',
    description:
      'A payroll engine that lives entirely in Oracle: PL/SQL packages for employees, grades and date-tracked assignments, weekly timecards that go through submit, approve and reject, and a monthly run that prorates basic pay, pays approved overtime and applies earnings and deductions defined as data. Every push starts Oracle Database 23ai Free in Docker, installs the schema from versioned scripts and runs the utPLSQL suites. It is a portfolio project, not Oracle E-Business Suite: one currency, monthly periods, no tax rules.',
    highlights: [
      'Assignments are date-tracked: a change end-dates the current row and opens a new one, so a mid-month promotion is paid as two prorated slices instead of overwriting history.',
      'Earnings and deductions are rows with a calculation method (flat, percent of basic, percent of gross, overtime), a processing order and optional per-employee entries, so a new allowance is a data change.',
      'A run is idempotent per period and all-or-nothing: it takes a savepoint, and if any employee fails (deductions larger than pay, say) nothing from the run is left behind. Tests prove both.',
      'Payslips and the payroll register are XML built with SQL/XML functions; audit triggers record every change to assignments and to approved timecards, including direct DML that skips the packages.',
      'CI installs the schema twice to prove the install is re-runnable, then runs 49 utPLSQL tests and an end-to-end demo payroll on Oracle 23ai Free.',
    ],
    tech: ['Oracle Database 23ai', 'PL/SQL', 'utPLSQL', 'SQL/XML', 'Docker', 'GitHub Actions'],
    links: [],
  },
  {
    slug: 'bawaba',
    name: 'Bawaba',
    tagline: 'A bilingual Arabic/English Flutter student app: one university sign-in, a schedule, and notifications that open the right screen.',
    year: '2026',
    tier: 'major',
    category: 'mobile',
    status: 'active',
    description:
      'A Flutter app where a student signs in once with their university account (OpenID Connect), sees their class schedule and announcements, and gets a notification when something new is posted. The whole interface mirrors to right-to-left in Arabic and the language switches at runtime. With no configuration it runs against an in-process fake university, an identity provider plus a student API, so it builds and tests with no backend. It has not been connected to a real university identity provider, and CI builds and tests Android only.',
    highlights: [
      'Sign-in is the authorization code flow with PKCE, written as a small Dart client: discovery, state and nonce checks, ID-token claim validation, refresh-token rotation and revocation on sign-out. Only the browser hop is a plugin. Tokens live in the Keychain / Android Keystore.',
      'The OIDC tests run over a real loopback socket against the fake identity provider: a forged state is rejected before the code is redeemed, a code works once and only with its PKCE verifier, concurrent requests share one refresh, and replaying a rotated-out refresh token signs the user out.',
      'Every screen is widget-tested in English and Arabic: the text direction flips and the leading element moves from the left to the right. A source check fails the build on left/right-only padding or alignment.',
      'Notification taps, bawaba:// links and the post-login return all pass through one route allowlist, so a link opened while signed out lands on the right announcement after sign-in. The notifications are local (checked on launch and resume); there is no push service.',
      'When the API is unreachable the last schedule is shown with an "offline, data from 09:12" banner. CI runs analyze and 57 tests, builds a release APK, and runs an integration test on an Android emulator.',
    ],
    tech: ['Flutter', 'Dart', 'go_router', 'OpenID Connect / PKCE', 'flutter_secure_storage', 'flutter_local_notifications', 'ARB / gen-l10n', 'GitHub Actions'],
    links: [],
  },
  {
    slug: 'asknotes',
    name: 'AskNotes',
    tagline: 'A native Android notes app whose assistant answers only from your notes, and shows which ones.',
    year: '2026',
    tier: 'major',
    category: 'mobile',
    status: 'active',
    description:
      'A Kotlin and Jetpack Compose notes app with an assistant for asking questions about your own notes and summarising them. A question is matched against the notes on the device, only the most relevant ones are sent to the model, and the answer streams into a chat screen with chips for the notes it cites. It works with OpenAI or Anthropic using a key the user enters, or in an offline demo mode that needs no key. The tests and CI use that offline mode; the OpenAI and Anthropic clients are tested against mocked streams, not the live APIs.',
    highlights: [
      'The app only talks to an LlmProvider interface that returns a Flow of streamed text. The OpenAI and Anthropic clients each parse their own server-sent events over OkHttp, and an offline provider answers deterministically from the retrieved notes.',
      'Retrieval is BM25 over the notes on the device: no index, no embeddings, no extra network call. If nothing matches, the app refuses without calling the model. The trade-off is that a reworded question with no shared words will miss.',
      'The model must cite note ids and reply NOT_FOUND when the notes do not cover the question. Cited ids are checked against the notes that were actually sent, and anything else is dropped. Note text is escaped so it cannot close its tag and pose as instructions.',
      'Stop cancels the HTTP request, not just the UI. A test serves a stream that never finishes and checks that the server sees the connection close.',
      'CI runs JVM tests for the ViewModels, repositories and both HTTP clients, builds the APK, and runs Compose UI tests on an emulator: ask a question, wait for the streamed answer and its citation, open the cited note.',
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'Coroutines/Flow', 'OkHttp', 'DataStore', 'OpenAI API', 'Anthropic API', 'JUnit', 'MockWebServer', 'GitHub Actions'],
    links: [],
  },
  {
    slug: 'campuspulse',
    name: 'CampusPulse',
    tagline: 'Flags students who may need academic support, explains every flag, and refuses to ship a model that fails its gates.',
    year: '2026',
    tier: 'major',
    category: 'data',
    status: 'active',
    description:
      'An end-to-end ML pipeline on the public UCI Student Performance dataset (1,044 records, two Portuguese schools). An Airflow DAG runs PySpark ingestion and feature engineering. It then trains scikit-learn baselines and a PyTorch network, tracks every run in MLflow, and promotes the best one through the MLflow model registry, but only if it passes held-out and fairness gates. A FastAPI service returns each risk score with SHAP explanations. It is a portfolio project on a small public dataset, not something used by a school.',
    highlights: [
      'CI runs the whole DAG with `airflow dags test`: Spark, three candidates, selection, evaluation, registry promotion, model card and serving export. The serving image is then built from that run\'s champion and deployed to a kind cluster with the Kubernetes manifests, and a smoke test goes through the Service.',
      'The split and the CV folds are grouped by student, because 366 students appear in both the maths and Portuguese files. Candidates are compared on grouped cross-validation, and the test split is scored once. The selected logistic regression reached test ROC-AUC 0.917 and recall 0.75.',
      'Sex is never a model input; it is used only for the fairness audit. The audit reports per-group recall, false-positive rate and flag rate with bootstrap intervals. Groups too small to measure (8 rural positives) are reported rather than gated. A failed gate registers the version but never moves the champion alias.',
      'A DistilBERT model is fine-tuned to triage student feedback. It scores macro-F1 0.909 against 0.508 for a keyword baseline, on a labelled set that is synthetic: written for the project, not collected from students.',
      'Azure ML and SageMaker training-job definitions are validated offline with each provider\'s own schema tooling. They have not been submitted to a cloud account.',
    ],
    tech: ['Python', 'Apache Airflow', 'PySpark', 'scikit-learn', 'PyTorch', 'Hugging Face', 'MLflow', 'SHAP', 'FastAPI', 'Docker', 'Kubernetes', 'GitHub Actions'],
    links: [],
  },
  {
    slug: 'patchpilot',
    name: 'PatchPilot',
    tagline: 'A CI agent that fixes broken builds, vulnerable dependencies and leaked secrets by opening a PR you still have to review.',
    year: '2026',
    tier: 'major',
    category: 'ai-tooling',
    status: 'active',
    description:
      'A TypeScript agent that runs in GitHub Actions. It reads what CI reported (TypeScript build errors, npm audit advisories, gitleaks findings), proposes a minimal fix through a tool-calling loop, and opens a labelled pull request for a human to review. The model never gets the last word. The pipeline re-runs the tests itself, plus a re-audit or re-scan where relevant, and discards the change with a recorded reason if anything fails. CI runs on a deterministic offline model with narrow rules: apply the compiler\'s own "did you mean" suggestion, bump to the advisory\'s first patched version within the same major, or move a literal into an environment variable. An OpenAI-compatible client is implemented and tested against a local fake server, but has not been run against a live provider.',
    highlights: [
      'Every push runs an end-to-end job per demo project: a seeded failing build, a vulnerable dependency and a leaked secret. The agent opens a real PR, and a separate script checks it out fresh, re-runs the tests and audit or scan, and checks labels and attribution. Then it closes the PR.',
      'Guardrails live in code, not the prompt. Edits are limited to allow-listed paths, commands must be exact allow-listed strings, each edit is charged against a diff budget, and a push to main or any protected branch is refused before a branch is even created.',
      'Secret values never reach the model, the log or the PR. They are redacted, and the model calls a tool that does the replacement locally. The PR says the credential still has to be rotated.',
      'Attribution: agent commits carry git trailers with the run id, model, findings and the SHA-256 of the prompt and tool-call log, and the log is attached to the PR. A CI gate fails if an agent commit lacks them, or if a human commit claims them.',
      'Its own CI also runs gitleaks over history, npm audit and a CycloneDX SBOM. The audit gate caught a vulnerable test-runner version during the build, and it was upgraded.',
    ],
    tech: ['TypeScript', 'Node.js', 'GitHub Actions', 'gitleaks', 'npm audit', 'CycloneDX', 'Vitest'],
    links: [],
  },
  {
    slug: 'fieldtasks',
    name: 'FieldTasks',
    tagline: 'Flutter field-task app built around the production plumbing: GraphQL, secure tokens, Sentry, Fastlane.',
    year: '2026',
    tier: 'major',
    category: 'mobile',
    status: 'active',
    description:
      'A small Flutter app for field technicians: sign in, see assigned jobs, move each one from to-do to done. The screens are simple on purpose. The work is in the layers around them: a GraphQL client behind a repository interface, the session token in Keychain/Keystore-backed secure storage, crash reporting and performance tracing through Sentry, and a Fastlane pipeline that GitHub Actions runs on every push. Android is verified in CI, including on an emulator. The iOS target exists but has not been built, and nothing has been sent to a live Sentry project yet; the Sentry SDK is exercised in tests with events captured in memory.',
    highlights: [
      'Status changes are optimistic: the row updates immediately, and a failed mutation rolls it back, shows a snackbar and reports the error. A test covers two racing taps, so a late failure cannot overwrite a newer change.',
      'The token only ever lives in flutter_secure_storage. It is attached per request by an AuthLink and cleared on sign-out or when the server says the session expired. Backup and cleartext traffic are disabled, and a non-https API URL is refused.',
      'Sentry is behind a Telemetry interface with typed analytics events. Credentials are scrubbed before sending. Sentry 10 silently drops classic transactions by default, so the trace lifecycle is set explicitly and a test asserts that transactions are produced.',
      'Fastlane lanes run analyze, format, tests and an obfuscated release APK with split debug symbols. Tests hit an in-memory fake of the GraphQL schema both in-process and over real HTTP on a loopback port, so CI needs no backend and no secrets.',
    ],
    tech: ['Flutter', 'Dart 3', 'GraphQL', 'graphql_flutter', 'Sentry', 'flutter_secure_storage', 'Fastlane', 'GitHub Actions'],
    links: [],
  },
  {
    slug: 'invoiceflow',
    name: 'InvoiceFlow',
    tagline: 'Reads supplier invoices, matches them to POs and receipts, and only auto-posts the ones it can prove are safe.',
    year: '2026',
    tier: 'major',
    category: 'ai-tooling',
    status: 'active',
    description:
      'A multi-agent accounts-payable pipeline in .NET 8 and Semantic Kernel. It handles text-layer PDF invoices and UBL XML e-invoices. An orchestrator agent hands each invoice to extraction, three-way matching, fraud-screening and posting agents in turn. Each agent sees only its own tools and has to answer in a fixed JSON shape. The models never get the last word: tools record the facts they found, and deterministic guardrails can make the posting decision stricter but never looser. CI runs everything against a deterministic offline model. The Azure OpenAI provider and the Bicep templates are written and compile, but have not been run against a live Azure deployment yet.',
    highlights: [
      'Explicit handoffs: the orchestrator\'s routing choice is checked against an allowed graph, so a model that tries to skip the fraud screen gets overridden, and the override is logged.',
      'Tool calls run in a bounded loop rather than auto-invoked, so every call shows up in the decision record with its arguments, result and latency.',
      'Guardrails hold or reject on low-confidence fields, price/quantity/receipt mismatches, a bank account that differs from vendor master, and duplicates. Each one writes a recorded reason.',
      'An evaluation gate over 56 labelled invoices (including a held-out layout the reader was never tuned on) reports per-field accuracy, match precision/recall and error analysis against a naive baseline. The build fails on any regression or any unsafe auto-post. Current result: 0 unsafe auto-posts, versus 6 for the baseline.',
      'Bicep for an Azure AI Foundry resource with a pinned model deployment, key auth disabled and a managed identity with least-privilege RBAC. It is validated in CI but not yet deployed.',
    ],
    tech: ['C#', '.NET 8', 'Semantic Kernel', 'Azure OpenAI', 'PdfPig', 'UBL', 'xUnit', 'Bicep', 'GitHub Actions'],
    links: [],
  },
  {
    slug: 'assethub',
    name: 'AssetHub',
    tagline: 'Track who has which laptop, where it should be, and what the last audit actually found.',
    year: '2026',
    tier: 'major',
    category: 'tools',
    status: 'active',
    description:
      'An asset-management app for company equipment: check-out and return, physical audits, and reports on overdue and missing kit. React and TypeScript on the front, an Express API that serves both REST and GraphQL, and SQL Server underneath, where the business rules live in T-SQL stored procedures instead of the Node layer. It ships as a package that PowerShell scripts deploy to IIS on Windows Server. CI runs that deployment for real on a Windows runner. That run uses an in-memory data store, because GitHub only runs SQL Server containers on Linux, so SQL Server is tested in a separate job.',
    highlights: [
      'Stored procedures own the rules: only available assets can be checked out (with row locks, so two concurrent check-outs cannot both win, plus a filtered unique index as a backstop), an audit that cannot find an asset marks it missing, and reports use GROUPING SETS and ROW_NUMBER for totals and latest-audit discrepancies.',
      'Versioned, checksummed migrations, each applied in its own transaction. CI runs them against a real SQL Server 2022 instance, along with a broken-migration rollback test and the full API on top.',
      'One JWT auth and role check shared by the REST route middleware and the GraphQL resolver guards. The same repository contract tests run against the stored procedures and against the in-memory fake used for unit tests.',
      'PowerShell build, deploy and rollback: immutable release folders, a per-environment web.config transform with secrets taken from the environment, and a health-checked cut-over. In CI a deliberately broken release fails its health check and is rolled back automatically through IIS.',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'GraphQL', 'SQL Server', 'T-SQL', 'PowerShell', 'IIS', 'GitHub Actions'],
    links: [],
  },
  {
    slug: 'coursebridge',
    name: 'CourseBridge',
    tagline: 'Interactive lessons that launch from Canvas and send grades back to its gradebook.',
    year: '2026',
    tier: 'major',
    category: 'tools',
    status: 'active',
    description:
      'An LTI 1.3 tool for Canvas. Instructors build lessons out of rich text, video and images with inline multiple-choice checks for understanding, place them into a module from inside Canvas, and learner scores flow back to the gradebook. Most of the work is the protocol: the launch is an OIDC handshake plus a signed JWT that has to be verified properly, or anyone can claim to be an instructor. It is tested end to end against a strict simulated LMS rather than a live Canvas instance, which is the honest next step.',
    highlights: [
      'Full LTI 1.3 launch validation: OIDC third-party login, RS256 signature checked against the platform JWKS, single-use state and nonce, and iss/aud/azp/exp/deployment checks, with a test for each way a launch can be rejected.',
      'Deep Linking returns a signed JWT so Canvas creates the module item and the gradebook column; Assignment and Grade Services posts scores using a signed client assertion, with retries and visible failure instead of silently lost grades.',
      'Instructional design built into the editor: Gagné and Merrill lesson templates, Bloom\'s-taxonomy checks on objective verbs, and a report of objectives no question tests.',
      'CI runs the whole flow (deep link, learner launch, attempt, score in the gradebook) over HTTP against a simulated platform, then again against the docker-compose stack with PostgreSQL. Ships with a faculty quick-start guide.',
    ],
    tech: ['TypeScript', 'Node.js', 'Express', 'React', 'PostgreSQL', 'LTI 1.3', 'Docker', 'GitHub Actions'],
    links: [],
  },
  {
    slug: 'documind',
    name: 'DocuMind',
    tagline: 'Ask questions about your documents. Get answers with citations, or an honest refusal.',
    year: '2026',
    tier: 'major',
    category: 'ai-tooling',
    status: 'active',
    description:
      'An event-driven RAG system. Uploaded documents are chunked and published to Kafka, an indexer embeds them into PostgreSQL with pgvector, and a query service retrieves the closest chunks and has an LLM answer with numbered citations. Three Spring Boot services, a React front end, and the guardrails treated as the main feature: an answer that cites nothing, or a question the documents do not cover, is refused rather than guessed at.',
    highlights: [
      'Kafka between ingest and indexing, with idempotent producers, keyed partitioning, retry with backoff and a dead-letter topic, so one bad chunk does not stall the pipeline.',
      'Guardrails for prompt injection, both typed by the user and hidden inside an uploaded document, plus out-of-scope refusal and a check that every citation points at a chunk that was actually retrieved.',
      'A golden-set evaluation gate in CI. Retrieval and refusal accuracy are tested like any other behaviour, against a deterministic offline model, so CI needs no API key.',
      'docker-compose end-to-end smoke test in GitHub Actions; Kubernetes manifests with an AKS overlay, validated but not yet deployed to a live cluster.',
    ],
    tech: ['Java 21', 'Spring Boot 3', 'Kafka', 'PostgreSQL / pgvector', 'React', 'TypeScript', 'Docker', 'Kubernetes'],
    links: [],
  },
  {
    slug: 'claudecompanion',
    name: 'ClaudeCompanion',
    tagline: 'Drive Claude Code from your phone without the code leaving your machine.',
    year: '2026',
    tier: 'major',
    category: 'ai-tooling',
    status: 'in progress',
    description:
      'A mobile and desktop companion for Claude Code, so you can manage an AI coding session when you are away from the machine running it. Monitor the live session, steer it with prompts, review the changes it wants to make, and approve or reject its actions from your phone. The security line is the whole point: project files, terminal access, credentials and code execution stay on your machine — the phone is a remote control, not a second copy of the repo.',
    highlights: [
      'Remote session monitoring and prompt steering, with approval handling for actions the agent wants to take.',
      'Change review before anything is applied, so you are not rubber-stamping diffs you cannot see.',
      'Trusted-device access and reconnection, so a dropped connection does not lose the session.',
      'Deliberately keeps files, terminal and credentials on the developer machine — the companion never becomes a place your code lives.',
    ],
    tech: ['Flutter', 'Dart', 'Remote control', 'Device trust', 'Push notifications'],
    links: [],
  },
  {
    slug: 'codexcompanion',
    name: 'CodexCompanion',
    tagline: 'The same remote-control idea for Codex, with a Rust bridge on the machine.',
    year: '2026',
    tier: 'major',
    category: 'ai-tooling',
    status: 'in progress',
    description:
      'A secure companion app for monitoring and controlling Codex sessions from a phone or a second desktop. Follow live activity, review code changes, approve actions, send follow-up prompts and reconnect to sessions, while managing several trusted machines from one app. Execution and repository data never leave the developer machine. The build splits cleanly across three tiers: a Flutter client, a Rust desktop bridge that does the local work, and a thin Cloudflare backend that only carries connectivity, notifications, device management and subscriptions.',
    highlights: [
      'Three-tier split with a clear trust boundary: the Rust bridge holds everything sensitive locally, the Cloudflare layer is deliberately thin and code-blind.',
      'Manage multiple trusted computers from one app, each paired rather than sharing a blanket credential.',
      'Live activity, change review, action approval and prompt steering, the same control surface as ClaudeCompanion, targeting Codex.',
      'Cloudflare backend handles remote connectivity, notifications, device management and subscriptions — and nothing else.',
    ],
    tech: ['Flutter', 'Dart', 'Rust', 'Cloudflare Workers', 'Device management'],
    links: [],
  },
  {
    slug: 'skycast',
    name: 'SkyCast',
    tagline: 'Native iOS weather app in SwiftUI.',
    year: '2026',
    tier: 'major',
    category: 'mobile',
    status: 'active',
    description:
      'A native iOS weather app on the keyless Open-Meteo API: debounced live city search, current conditions, a 7-day forecast with weekly temperature-range bars, and reorderable favourites saved on the device.',
    highlights: [
      'MVVM with @MainActor @Observable view models over a WeatherService protocol; async/await networking cancels stale responses, and a failed refresh keeps the last good forecast.',
      '39 XCTest unit tests over recorded API fixtures and a mock service; CI generates the project with XcodeGen and runs the tests on the iOS Simulator.',
    ],
    tech: ['Swift', 'SwiftUI', 'iOS 17', 'async/await', 'XCTest', 'XcodeGen', 'GitHub Actions'],
    links: [],
  },
  {
    slug: 'habitflow',
    name: 'HabitFlow',
    tagline: 'Native Android habit tracker in Jetpack Compose.',
    year: '2026',
    tier: 'major',
    category: 'mobile',
    status: 'active',
    description:
      'A native Android habit tracker: add, tick off and delete daily habits with current and best streaks, persisted across restarts with Preferences DataStore and kotlinx.serialization.',
    highlights: [
      'MVVM with a ViewModel exposing StateFlow, a repository interface with DataStore and in-memory implementations, and an injectable clock so streak tests are deterministic.',
      '25 JUnit tests, including streaks across month, year and leap-day boundaries; CI runs them and builds the debug APK.',
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Coroutines', 'StateFlow', 'DataStore', 'JUnit'],
    links: [],
  },
  {
    slug: 'liftlog',
    name: 'LiftLog',
    tagline: 'Offline workout logger in Flutter.',
    year: '2026',
    tier: 'major',
    category: 'mobile',
    status: 'active',
    description:
      'An offline cross-platform workout logger: log sets with validation, see today\'s sets grouped by exercise with per-set and per-exercise volume, swipe to delete with undo, in light and dark Material 3.',
    highlights: [
      'Repository pattern over SharedPreferences and in-memory stores, with a ChangeNotifier controller whose optimistic updates roll back if a save fails.',
      '32 unit and widget tests under strict analyzer settings; CI analyzes, tests and builds an Android APK.',
    ],
    tech: ['Flutter', 'Dart 3', 'Provider', 'shared_preferences', 'flutter_test'],
    links: [],
  },
  {
    slug: 'spendwise',
    name: 'SpendWise',
    tagline: 'Offline expense tracker in React Native.',
    year: '2026',
    tier: 'major',
    category: 'mobile',
    status: 'active',
    description:
      'A cross-platform offline expense tracker for iOS and Android: categorised expenses, month-by-month navigation with running totals, a per-category spending breakdown, and delete with one-tap undo.',
    highlights: [
      'Reducer-driven state over a repository interface; money is kept as integer cents, and versioned, validated storage drops a corrupt record instead of failing the whole load.',
      '43 Jest tests, from money parsing and month rollover up to full add, undo and save-failure flows with React Native Testing Library; CI also exports Android and iOS bundles.',
    ],
    tech: ['React Native', 'Expo', 'TypeScript', 'AsyncStorage', 'Jest', 'React Native Testing Library'],
    links: [],
  },
  {
    slug: 'tasktracker',
    name: 'TaskTracker',
    tagline: 'Task API where the architecture rules are enforced by the test suite.',
    year: '2026',
    tier: 'major',
    category: 'tools',
    status: 'active',
    description:
      'A task management REST API in .NET 8, split into Domain, Application, Infrastructure and Api. The part worth showing is that the layering is not a convention in a README — reflection-based architecture tests fail the build if Domain or Application ever picks up a reference to EF Core or ASP.NET, or if an entity grows a public setter.',
    highlights: [
      'Lifecycle rules live in the domain aggregate, not the controller: Archived is terminal, so completing an archived task throws, and the API surfaces that as a 409 with the attempted transition attached.',
      'EF Core with a UTC value converter, because both SQL Server datetime2 and SQLite TEXT hand back DateTimeKind.Unspecified and the domain guard rejects it.',
      'Filtering, sorting and paging compose into one IQueryable so it all executes as SQL rather than in memory.',
      'Azure path is real: Bicep for ACR, App Service and SQL, with an OIDC deploy workflow.',
    ],
    tech: ['C#', '.NET 8', 'EF Core', 'SQL Server', 'Azure', 'Bicep', 'Docker'],
    links: [{ label: 'Repo', url: `${GH}/TaskTracker` }],
  },
  {
    slug: 'bookmanagement',
    name: 'Book Management System',
    tagline: 'Spring Boot + MongoDB, modelled as documents rather than tables in disguise.',
    year: '2026',
    tier: 'major',
    category: 'tools',
    status: 'active',
    description:
      'A personal library API on Spring Boot 3 and MongoDB. The interesting constraint was resisting the urge to treat Mongo as a relational store — books are documents with embedded value objects, search runs as a real Criteria query with server-side paging, and tag facets come from an aggregation pipeline rather than pulling everything into Java and filtering there.',
    highlights: [
      'Search, paging and sorting execute in the database; the sort field is allow-listed so an arbitrary property cannot be injected into the query.',
      'Tests run with no MongoDB and no Docker installed, via an embedded mongod — which meant pinning the package resolver, because the version Spring pulls transitively cannot resolve mongod on Windows.',
      'Optimistic locking, declared indexes, and atomic array operators for tags and notes instead of read-modify-write.',
      'Multi-stage Dockerfile and compose, with an AWS ECS/Fargate path documented including the DocumentDB gotchas that actually bite.',
    ],
    tech: ['Java 21', 'Spring Boot 3', 'MongoDB', 'JUnit 5', 'Maven', 'Docker', 'AWS'],
    links: [{ label: 'Repo', url: `${GH}/BookManagementSystem` }],
  },
  {
    slug: 'blood2d',
    name: 'Blood2D',
    tagline: 'C++/SFML game with shaders, NPCs and a custom level editor.',
    year: '2022',
    tier: 'major',
    category: 'academic',
    status: 'complete',
    description:
      'A 2D game written from scratch in C++ on SFML as a group project, with collision handling, an inventory system, game progression, custom shaders, a bespoke UI layer and NPC behaviour — plus a level creation tool built alongside it so levels could be authored rather than hard-coded.',
    highlights: [
      'The only native, real-time-rendering project I have shipped — useful counterweight to a mostly managed-runtime profile.',
      'Custom level editor, which turned out to matter more than any single gameplay feature.',
      'Group project: worth being specific in conversation about which systems were mine.',
    ],
    tech: ['C++', 'SFML', 'GLSL'],
    links: [],
  },

  // ---------------------------------------------------------------- minor
  {
    slug: 'hkinggames-site',
    name: 'hkinggames dev site',
    tagline: 'Release and compliance infrastructure for the games. Zero JS.',
    year: '2026',
    tier: 'minor',
    category: 'tools',
    status: 'active',
    description:
      'The public developer site for Breakline and EdgeBloom: landing pages, per-app privacy policies, support contact, and the AdMob app-ads.txt record. Six hand-written HTML pages over a single CSS design system, with every visual — including the app icon and gameplay mockups — authored as inline SVG or pure CSS, so the site ships no image assets at all.',
    highlights: [
      'Carries the live AdMob DIRECT app-ads.txt record — the thing that makes ad inventory attributable to the developer — plus Search Console verification for the domain.',
      'Privacy policies document UMP consent gating and ATT, as required for store review.',
      'Release infrastructure, not a flagship engineering project — but it is the thing that lets the games actually ship.',
    ],
    tech: ['HTML', 'CSS', 'Inline SVG', 'GitHub Pages'],
    links: [
      { label: 'Live', url: 'https://hamzahap.github.io/' },
      { label: 'Repo', url: `${GH}/hamzahap.github.io` },
    ],
  },
  {
    slug: 'aoc2025',
    name: 'Advent of Code 2025',
    tagline: 'Solved with vectorized NumPy instead of loops.',
    year: '2025',
    tier: 'minor',
    category: 'data',
    status: 'partial',
    description:
      'Advent of Code solved array-first rather than iteratively: interval merging via a sorted sweep and np.searchsorted, branchless boundary detection with np.maximum.accumulate and reduceat, and an object-dtype DP table for arbitrary-precision path counts. Seven days in, not twenty-five.',
    highlights: [],
    tech: ['Python', 'NumPy'],
    links: [{ label: 'Repo', url: `${GH}/AdventOfCode2025` }],
  },
  {
    slug: 'quoridor',
    name: 'Quoridor',
    tagline: 'Java Swing board game where the pathfinding is the whole problem.',
    year: '2020',
    tier: 'minor',
    category: 'academic',
    status: 'complete',
    description:
      'The Quoridor board game in Java Swing and AWT. The genuinely interesting part is move validation: before a wall placement is legal you have to prove it does not fully block any player from reaching their goal, which turns every wall move into a graph search.',
    highlights: [],
    tech: ['Java', 'Swing', 'Pathfinding'],
    links: [],
  },
  {
    slug: 'pollution-viz',
    name: 'Canadian Pollution Visualizer',
    tagline: 'Node + React dashboard for filtering and graphing pollution data.',
    year: '2021',
    tier: 'minor',
    category: 'data',
    status: 'complete',
    description:
      'A group web project with a Node backend and React frontend that let users generate several graph types over Canadian pollution datasets and filter the underlying data feeding them.',
    highlights: [],
    tech: ['Node.js', 'React'],
    links: [],
  },
  {
    slug: 'nlp-screening',
    name: 'Resume Screening with NLP',
    tagline: 'TF-IDF vs Word2Vec vs BERT for resume-to-role matching.',
    year: '2023',
    tier: 'minor',
    category: 'data',
    status: 'complete',
    description:
      'A group course project comparing classical and transformer-based text representations — TF-IDF, Word2Vec and BERT — for automated resume screening, and where each one breaks down.',
    highlights: [],
    tech: ['Python', 'scikit-learn', 'BERT'],
    links: [],
  },
  {
    slug: 'dino',
    name: 'Dino',
    tagline: 'A working dino clone, and a reinforcement learning agent that failed.',
    year: '2023',
    tier: 'minor',
    category: 'games',
    status: 'archived',
    description:
      'A Chrome-dinosaur-style side-scroller in Pygame that works, plus an attempt to train an agent to play it that did not. I am keeping it public because the failure is more instructive than the game: it trained on every rendered frame at 60fps with a predict call per sample, never reset episodes properly, and had no target network.',
    highlights: [],
    tech: ['Python', 'Pygame', 'Keras', 'NumPy'],
    links: [{ label: 'Repo', url: `${GH}/Dino` }],
  },
  {
    slug: 'resume-tailor',
    name: 'LaTeX Resume Tailor',
    tagline: 'Splits a LaTeX resume into sections you can reorder and prune.',
    year: '2023',
    tier: 'minor',
    category: 'tools',
    status: 'prototype',
    description:
      'A local Flask and React tool that parses a LaTeX resume into its sections so you can toggle, reorder and edit them, then emit a version tailored to a specific application. A prototype — it does not compile the LaTeX for you.',
    highlights: [],
    tech: ['Python', 'Flask', 'React'],
    links: [{ label: 'Repo', url: `${GH}/resume_tailor` }],
  },
  {
    slug: 'this-site',
    name: 'This site',
    tagline: 'The terminal you are currently typing into.',
    year: '2026',
    tier: 'minor',
    category: 'tools',
    status: 'active',
    description:
      'A React and Vite app that boots as a shell, and the /terminal half of hamzahap.dev; the homepage is the same data laid out as a page. Commands are a small registry with their own tab-completion handlers, output blocks are React nodes rather than strings, so a command can return a full interactive panel or an SVG architecture diagram. History, completion, themes and deep links are all handled in about 400 lines of terminal code.',
    highlights: [
      'Try: ls, cat about.txt, theme amber, or arch. `cd /` leaves for the homepage.',
      'Deep links work — anything after the # runs as a command on load.',
    ],
    tech: ['React', 'Vite', 'JavaScript', 'CSS', 'Cloudflare'],
    links: [
      { label: 'Homepage', url: 'https://hamzahap.dev/' },
      { label: 'Repo', url: `${GH}/hapunjabi` },
    ],
  },
]

const TIER_ORDER = { hero: 0, major: 1, minor: 2 }
projects.sort((a, b) => TIER_ORDER[a.tier] - TIER_ORDER[b.tier])

/**
 * Process metadata for the `ps` view.
 *
 * These are deliberately subjective, and the legend on screen says so:
 *   stat   R running · S sleeping (shipped, stable) · T stopped (paused)
 *          · Z zombie (abandoned, kept public on purpose)
 *   cpu    roughly what share of my attention it holds right now
 *   uptime time since I started it, not time actively spent on it
 */
const PROC = {
  'rugby-platform': { pid: 1, stat: 'R', cpu: 94.2, uptime: '2y 7mo' },
  openclaw: { pid: 2, stat: 'R', cpu: 61.0, uptime: '1y 2mo' },
  breakline: { pid: 3, stat: 'S', cpu: 15.2, uptime: '5mo' },
  edgebloom: { pid: 4, stat: 'S', cpu: 12.8, uptime: '5mo' },
  'context-optimizer': { pid: 5, stat: 'S', cpu: 1.2, uptime: '4mo' },
  orbitdesk: { pid: 6, stat: 'T', cpu: 2.0, uptime: '3mo' },
  vibecodemax: { pid: 7, stat: 'T', cpu: 1.5, uptime: '3mo' },
  'hkinggames-site': { pid: 8, stat: 'R', cpu: 4.1, uptime: '5mo' },
  'this-site': { pid: 9, stat: 'R', cpu: 22.4, uptime: '0d' },
  majlis: { pid: 10, stat: 'R', cpu: 47.5, uptime: '4mo' },
  querypilot: { pid: 11, stat: 'R', cpu: 18.0, uptime: '0d' },
  claudecompanion: { pid: 18, stat: 'R', cpu: 26.0, uptime: '1mo' },
  codexcompanion: { pid: 19, stat: 'R', cpu: 24.0, uptime: '1mo' },
  'graveyard-shift': { pid: 14, stat: 'R', cpu: 34.0, uptime: '3mo' },
  arcabeasts: { pid: 15, stat: 'R', cpu: 29.5, uptime: '2mo' },
  snakes: { pid: 16, stat: 'R', cpu: 11.0, uptime: '2mo' },
  'block-arena': arenaOut
    ? { pid: 17, stat: 'S', cpu: 14.0, uptime: '6mo' }
    : { pid: 17, stat: 'R', cpu: 52.0, uptime: '6mo' },
  skycast: { pid: 22, stat: 'S', cpu: 3.0, uptime: '0d' },
  habitflow: { pid: 23, stat: 'S', cpu: 2.5, uptime: '0d' },
  liftlog: { pid: 24, stat: 'S', cpu: 2.5, uptime: '0d' },
  spendwise: { pid: 25, stat: 'S', cpu: 3.5, uptime: '0d' },
  tasktracker: { pid: 12, stat: 'R', cpu: 9.5, uptime: '0d' },
  bookmanagement: { pid: 13, stat: 'R', cpu: 8.2, uptime: '0d' },
  aoc2025: { pid: 21, stat: 'T', cpu: 0.4, uptime: '7mo' },
  blood2d: { pid: 42, stat: 'S', cpu: 0.0, uptime: '4y' },
  'nlp-screening': { pid: 61, stat: 'S', cpu: 0.0, uptime: '3y' },
  quoridor: { pid: 70, stat: 'S', cpu: 0.0, uptime: '6y' },
  'pollution-viz': { pid: 74, stat: 'S', cpu: 0.0, uptime: '5y' },
  dino: { pid: 88, stat: 'Z', cpu: 0.0, uptime: '3y' },
  'resume-tailor': { pid: 91, stat: 'Z', cpu: 0.0, uptime: '3y' },
}

for (const [i, p] of projects.entries()) {
  Object.assign(p, PROC[p.slug] ?? { pid: 900 + i, stat: 'S', cpu: 0.0, uptime: '?' })
}

export const STAT_MEANING = {
  R: 'running — actively worked on',
  S: 'sleeping — shipped and stable',
  T: 'stopped — paused, may resume',
  Z: 'zombie — abandoned, kept public on purpose',
}

/** Sort helper for the process table. Uptime sorts by real duration, not string. */
const UPTIME_DAYS = (s) => {
  if (s === '0d') return 0
  const y = /(\d+)y/.exec(s)
  const m = /(\d+)mo/.exec(s)
  return (y ? +y[1] * 365 : 0) + (m ? +m[1] * 30 : 0)
}

export function sortProjects(list, key, dir) {
  const sign = dir === 'asc' ? 1 : -1
  const by = {
    pid: (a, b) => a.pid - b.pid,
    cpu: (a, b) => a.cpu - b.cpu,
    stat: (a, b) => a.stat.localeCompare(b.stat),
    uptime: (a, b) => UPTIME_DAYS(a.uptime) - UPTIME_DAYS(b.uptime),
    command: (a, b) => a.slug.localeCompare(b.slug),
    category: (a, b) => a.category.localeCompare(b.category),
  }[key]
  return [...list].sort((a, b) => sign * (by ? by(a, b) : 0))
}

/** Resolve a user-typed name to a project: exact slug, then name, then prefix. */
export function findProject(query) {
  const q = query.trim().toLowerCase().replace(/\s+/g, '-')
  return (
    projects.find((p) => p.slug === q) ||
    projects.find((p) => p.name.toLowerCase() === query.trim().toLowerCase()) ||
    projects.find((p) => p.slug.startsWith(q)) ||
    projects.find((p) => p.name.toLowerCase().includes(query.trim().toLowerCase())) ||
    null
  )
}
