# 🧑‍🚀 Testronaut™ Mission Handbook

![Astronaut crew planning a mission at launch control](assets/mission-handbook.png)

This is the official example mission collection for [Testronaut™](https://testronaut.app), an **agentic end-to-end testing** framework powered by AI agents and Playwright. The examples run against the [Testronaut demo sandbox](https://demo.testronaut.app).

This repository is the flight manual for the public **Crew Simulator** at
[`demo.testronaut.app`](https://demo.testronaut.app). Each mission demonstrates
how an agentic test reasons about an interface, uses a real browser, adapts during
a user journey, and returns an inspectable result.

**Official Testronaut ecosystem:** [Product](https://testronaut.app) · [Documentation](https://docs.testronaut.app) · [CLI](https://github.com/mission-testronaut/testronaut-cli) · [npm](https://www.npmjs.com/package/testronaut) · [Mission Control](https://mission.testronaut.app)

> **The demo is a test target, not the Testronaut product.** Run these missions
> with the Testronaut CLI, then inspect their reports locally or in Mission
> Control.

---

## 🛰️ Launchpad

These examples require **Node.js 20 or newer**. Node.js 22 LTS is recommended;
run `nvm use` if you use NVM.

```bash
git clone https://github.com/mission-testronaut/testronaut-examples.git
cd testronaut-examples
cp .env.example .env
npm install
npx testronaut login.mission.js
```

Add `--head` to watch the mission with premium humanized pointer movement. The
example configuration marks it as preferred, so users without a paid Testronaut
entitlement fall back to normal Playwright clicks:

```bash
testronaut login.mission.js --head
```

Add an API key for your preferred provider to `.env` before launch. The demo
credentials in `.env.example` are intentionally public and work only against the
Crew Simulator.

| Flight level | Start here | What it demonstrates |
|---|---|---|
| **Cadet** | `login.mission.js` | A focused login journey and clear success criteria |
| **Pilot** | `addTask.mission.js` | Auth setup, dashboard interaction, and report evidence |
| **Commander** | `smokeSuite.mission.js` | A composed journey with pre- and post-mission phases |
| **Flight lab** | `scripts/benchmark-agent-modes.mjs` | Repeatable UI-mode comparisons and metrics |

---

## 🧭 Mission catalog

| File | Description |
|------|--------------|
| `login.mission.js` | Logs into Mission Control with sample credentials |
| `autoLoginEmailCode.mission.js` | Sends a login code to a Testronaut inbox, retrieves it automatically, and completes authentication |
| `addTask.mission.js` | Adds a new task to the mission dashboard |
| `recoveryDemo.example.js` | Deliberately records and exercises one reload recovery so the amber status can be inspected |
| `startTask.mission.js` | Begins a task and waits for it to complete automatically |
| `removeTask.mission.js` | Removes a completed or queued task |
| `reportSaboteur.mission.js` | Files a report to identify the Saboteur |
| `completeAllTasks.mission.js` | Completes every task sequentially |
| `fileTransfer.mission.js` | Downloads the sus briefing file and uploads a crewmate alibi log |
| `shipMapIframe.mission.js` | Discovers themed rooms and plots a hallway route using controls and text inside a same-origin iframe |
| `javascriptDialogs.mission.js` | Handles alert, confirm, prompt, and beforeunload dialogs with explicit one-shot responses |
| `humanHandoff.mission.js` | Exercises a controlled bot-check checkpoint and returns a structured request for human help |
| `logout.mission.js` | Logs the user out and returns to the login screen |
| `smokeSuite.mission.js` | Runs a full workflow suite (login → task → report → logout) |
| `policies.js` | Applies shared screenshot, recovery, and post-run feedback policies to every mission |
| `typescript/login.mission.ts` | TypeScript equivalent of the login mission |
| `typescript/addTask.mission.ts` | TypeScript mission with a relative `.ts` import |
| `typescript/smokeSuite.mission.ts` | Composes multiple typed mission goals |

---

## 🚀 How to Run Missions

1. **Install Testronaut CLI**

```bash
npm install -g testronaut
testronaut --init
```

2. **Clone this repo**

```bash
git clone https://github.com/mission-testronaut/testronaut-examples.git
cd testronaut-examples
```

3. **Set your environment variables** (used by missions)

Copy the included template for a ready-to-edit local setup:

```bash
cp .env.example .env
```

```bash
export URL="https://demo.testronaut.app"
export USERNAME="Nova"
export PASSWORD="1234"

# Optional overrides for the automatic email-code example
export EMAIL_INBOX_ADDRESS="celestial-nebula-s6vt@inbox.staging.testronaut.app"
export EMAIL_INBOX_NICKNAME="asimov"

# For OpenAI
export OPENAI_API_KEY=sk-...

# Or for Gemini
export GEMINI_API_KEY=AIza...

# Or for Anthropic Claude
export ANTHROPIC_API_KEY=sk-ant-...
```

4. **Run a mission**

```bash
testronaut login.mission.js
```

To test the human-handoff result against the safe demo fixture:

```bash
npm run mission:handoff
```

The expected terminal result is `human_action_required` with category `bot_check`. The mission never attempts to solve or bypass real bot protection.

Optionally run the same mission with Jev evidence and completion guardrails. Guardrails use your own Jev key, retain the configured execution model, and fail open if Jev is unavailable:

```bash
export TESTRONAUT_JEV_API_KEY="your-key"
testronaut --guardrails login.mission.js
```

The example config keeps guardrails disabled by default. Set `guardrails.enabled` to `true` for project-wide opt-in, or use `--guardrails=shadow` to collect telemetry without allowing early completion.

Authenticate from this project directory first so the session token is written
to this project's `testronaut-config.json`:

```bash
testronaut --dev login
```

Then run the automatic staging email-code example. The `--dev` flag routes both
authentication and inbox lookup to the staging API:

```bash
TESTRONAUT_HUMAN_INPUT=false testronaut --dev missions/autoLoginEmailCode.mission.js
```

This example is intended to be unattended. It reports failure immediately when
automatic inbox retrieval is unavailable rather than requesting the code from a
human or trying the TOTP MFA tool.

5. **Run the full suite**

```bash
testronaut
```

### Reuse authentication across mission files

Use `shared-auth` for an ordered suite whose missions use the same account. The
CLI carries cookies and local storage into each new mission context, while still
giving every mission an isolated page and browser context:

```bash
testronaut --session=shared-auth \
  addTask.mission.js \
  startTask.mission.js \
  completeAllTasks.mission.js \
  removeTask.mission.js
```

The login prerequisite is wrapped in `launchProtocol()`. The first mission
executes it normally. Later mission files run its deterministic dashboard probe
and skip the natural-language login phase when restored authentication is valid.
Plain `preMission` strings remain supported and always execute normally.

To compare modes with the same ordered mission set:

```bash
npm run suite:isolated
npm run suite:shared-auth
```

Compare the JSON reports' per-step token counts, mission duration, and login/MFA
tool calls. Do not include `logout.mission.js` until the end of a shared-auth
suite because it intentionally invalidates the state reused by later missions.

### TypeScript missions

TypeScript missions use the same `import`/`export` structure as JavaScript missions.
They do not require a build step, a `tsconfig.json`, or `"type": "module"` in this
project's `package.json`:

```bash
testronaut missions/typescript/login.mission.ts
testronaut missions/typescript/addTask.mission.ts
testronaut missions/typescript/smokeSuite.mission.ts
```

The TypeScript examples live in a subdirectory so the default non-recursive run
does not execute both the JavaScript originals and their TypeScript equivalents.

---

## 🔭 Beyond Pass or Fail

A mission run can provide more than a binary result. The shared
[`missions/policies.js`](missions/policies.js) file asks the agent to preserve
the explicit `SUCCESS` or `FAILURE` outcome while also reporting a small number
of evidence-backed observations from the journey.

The feedback policy considers six lenses:

| Lens | Example signals |
|------|-----------------|
| Test quality | Ambiguity, weak assertions, missing assumptions, or redundant steps |
| UI / UX | Confusing labels, unclear feedback, accessibility concerns, or friction |
| Security | Unexpected access or sensitive exposure that should be validated |
| Latency | Slow responses or transitions that affected the journey |
| Surprises | Unanticipated states, alternate paths, or intermittent behaviour |
| Token efficiency | Retries, repeated inspection, or avoidable context and tool calls |

Apply the policies when defining a mission:

```js
import { applyMissionPolicies } from './policies.js';

export const exampleMission = applyMissionPolicies(`
  Visit the dashboard and complete the expected journey.
  Report SUCCESS or FAILURE with evidence.
`);
```

The review is capped at three findings and may report `No additional findings.`
This keeps reflection bounded instead of paying for an open-ended critique after
every run. The observations are leads for human review, not automatically
confirmed UX, security, or performance defects. Recommended mission changes
should be versioned and measured before they are retained.

Because composed suites reuse the exported mission strings, the policies also
apply to pre-mission and post-mission phases without duplicating the policy text
across individual files.

### Inspect a recovered mission

The project-level `recovery` configuration permits one reload or unexpected-dialog dismissal while keeping recovered missions green for the default exit code. The shared policy requires the agent to record the reason and forbids using recovery to weaken an assertion.

Run the opt-in instrumentation example to generate a predictable amber result without adding it to normal mission discovery:

```bash
npx testronaut missions/recoveryDemo.example.js
```

Its main phase deliberately invalidates the current client view, records a reload recovery with screenshot evidence, reloads once, and verifies authentication afterward. The resulting schema-v3 report contains one passed setup phase and one recovered main phase. Use `--strict-recovery` to confirm the same report produces a nonzero CI outcome.

---

## 📊 Benchmark Agent UI Modes

You can compare regular, agent-friendly, and agent-hostile UI modes with repeated runs of the same mission. The benchmark runner randomizes mode order by default, executes each condition the requested number of times, parses Testronaut's JSON reports, and writes a CSV, JSON, and Markdown summary.

Run a small pilot:

```bash
npm run benchmark:agent-modes -- --trials 5 --mission missions/login.mission.js
```

Run a larger comparison:

```bash
npm run benchmark:agent-modes -- --trials 30 --mission missions/login.mission.js
```

Preview the planned run order without calling Testronaut:

```bash
npm run benchmark:agent-modes -- --trials 3 --dry-run
```

By default the runner derives the base app URL from `URL` in `.env` or the current environment, then tests:

```text
regular:  <base URL>
friendly: <base URL>?agentMode=true
hostile:  <base URL>?agentHostile=true
```

Outputs are written under `benchmarks/agent-mode-runs/<timestamp>/`:

- `plan.json` records the randomized run order and configuration.
- `results.csv` contains one row per run.
- `results.json` contains the parsed metrics.
- `report.md` summarizes success rate, duration, tokens, turns, and retries by mode.

Useful options:

```bash
npm run benchmark:agent-modes -- --trials 10 --base-url http://localhost:5173/
npm run benchmark:agent-modes -- --modes regular,friendly --trials 20
npm run benchmark:agent-modes -- --sequential --trials 5
```

For the cleanest comparison, keep the mission file, model, credentials, browser environment, app version, and `maxTurns` fixed across all modes.

---

## 🧠 Example Mission

```js
import { runMissions } from 'testronaut';
import { applyMissionPolicies } from './policies.js';

export const loginMission = applyMissionPolicies(`
Visit ${process.env.URL}.
Fill in the username field with ${process.env.USERNAME} and password field with ${process.env.PASSWORD}.
Take a screenshot.
Then click the button most likely to login the user.
After clicking "Dock at Mission Control":
  • Wait for either URL to change away from /login or for the login form to disappear.
  • Wait for the mission dashboard to appear.
  • Confirm success if the "Mission Tasks" heading or progress bar appears.
  • Consider failure if a visible alert says "incorrect" or "invalid".
Take a screenshot.
Report SUCCESS or FAILURE with reasoning.
`);

export async function executeMission() {
  return await runMissions({ mission: loginMission }, "login mission");
}
```

---

## 🧰 Project Structure

```
missions/
  policies.js
  addTask.mission.js
  completeAllTasks.mission.js
  login.mission.js
  logout.mission.js
  removeTask.mission.js
  reportSaboteur.mission.js
  smokeSuite.mission.js
  startTask.mission.js
  typescript/
    addTask.mission.ts
    login.mission.ts
    smokeSuite.mission.ts
README.md
```

## Use Testronaut as a local MCP server (Beta)

> **Beta:** The MCP integration is experimental. Its tools and response fields may change before a stable release.

This repository includes a small beta stdio MCP wrapper. It exposes eight tools:

- `list_missions` discovers existing mission files.
- `create_mission` writes a structured, no-overwrite mission artifact.
- `validate_mission` resolves a mission plan without launching a browser.
- `create_suite` writes an ordered suite manifest under `missions/suites/`.
- `update_suite` adds or removes validated missions from a saved suite.
- `run_mission` runs one mission or performs a dry run.
- `run_suite` runs an inline mission set or saved suite with isolated or shared authentication. Its response includes `requestedMissions` and `missingMissions`, and an omitted mission makes the tool call fail even if the CLI's partial summary contains only passes.
- `get_latest_report` returns a compact result and paths to the full reports. Pass a `runId` to retrieve the report for a specific run; omit it to retrieve the newest report.

Install dependencies and verify the wrapper:

```bash
node --version # must be 20.17 or newer
npm install
npm run mcp:test
```

Register it with Codex using an absolute path:

```bash
codex mcp add testronaut -- node /absolute/path/to/testronaut-examples/mcp/start.mjs
codex mcp list
```

Then try requests such as:

```text
Use Testronaut to list the missions in this project.
Dry-run the login mission and explain the resolved plan.
Run addTask and startTask as a shared-auth suite, then summarize the report.
Create a route-persistence mission, validate it, and add it to a navigation-regression suite.
```

Authoring tools accept structured objectives, steps, success criteria, and tags;
they do not accept arbitrary JavaScript. Mission creation refuses to overwrite an
existing file. Suite manifests are JSON files intended to be reviewed and
committed alongside the missions they reference.

The wrapper disables interactive human-input prompts because standard input is
reserved for the MCP protocol. Missions needing MFA should use Testronaut's
automatic email-code or TOTP capabilities. A normal run launches a browser and
may modify the configured test application; use `dryRun: true` while exploring.

Only one suite can run through this MCP server at a time. Suite timeouts stop
the complete spawned process group before another run is accepted, avoiding
overlapping browsers and shared-session state. Nonzero CLI runs preserve stderr
in the tool response. Always use the returned `runId` when requesting the
matching report; “latest” can change when another process writes a report.

---

## 🌌 Credits

Built by **Sandevistan Tech Inc.** as part of the [Testronaut](https://testronaut.app) ecosystem, the agentic end-to-end testing framework for plain-English user journeys in real browsers.

---

## 🧭 License

MIT © 2025 Sandevistan Tech Inc.
