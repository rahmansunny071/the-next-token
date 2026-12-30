# The Next Token: agent guide

An interactive, narrated way to learn LLMs: pretraining, post-training, inference, and the optimisations in all phases.
Stories play and scroll by themselves, told by animated pictures with a recorded voice. The content comes from the chapters of `llm-fundamentals-lab`, a separate repository.
It is a static site in plain JavaScript with no build step. `README.md` is the short introduction for visitors and stays simple; `docs/README.md` describes the app and its files; the top of `engine.js` lists the script line formats.
The plan behind it: https://claude.ai/artifact/2z2Jsf9sJbFKUuV255i71V (section "The map"). The order of the work is in the lane issues, not in that plan. It opens only for the maintainer; the lane issues carry what a builder needs.

The work is planned and tracked with [amplifactory](https://github.com/rahmansunny071/amplifactory): the `factory` skill in `.claude/skills/`, at the release in `.claude/skills/factory/VERSION`. Don't edit the skill folders here; the `sync-root-factory` skill updates them.

## Release phase
mvp. Only blockers are fixed inside a PR: a story that does not play to its end, is silent or jumps; a line, number or term that is not in its source section; private data in a file; a hard-rule violation; loss of existing work; or a check that falsely passes. Everything else is filed as an `improvement` issue.

## Real data
Real data: never. The app holds no user data.

## Where knowledge lives
- **GitHub and the repo are the source of truth:** issues, PRs, review threads, labels, plans in `.factory/designs/`, and this file.
- **Each PR's "## Handoff" section** says what changed and why, the key decisions, how to test, and what's open.
- **Questions for the maintainer** go on the PR as inline review comments, with options and a recommendation. Work continues elsewhere until they're answered.
- **The run log** (`.factory/runs/`, gitignored) is a local cache. It never holds decisions.

## How a story gets built
A story issue (its title starts with "Story:") stops for the maintainer once, before anything is drawn or recorded:

1. **Script.** The builder's plan is the script itself: `.factory/designs/issue-N.md` holds every spoken line, the picture each topic opens with and what moves in it, and beside each line its source section. Under it, a table of every number with the chapter line it comes from. `LAB=<folder of llm-fundamentals-lab> node tools/faithful.js scripts/<name>.js` must report no failure once the script is in a file, and its "For you to judge" list goes on the PR. It goes up as a draft PR.
2. **The maintainer marks it up**, line by line, on the PR. Always set `factory:needs-maintainer` here, whatever the risk tier. Nothing is drawn or recorded before their go.
3. **Pictures and voice.** Then draw it, record it with `tools/voice.py` (docs/README.md, "Recording the voice"), and look at screenshots at normal speed (`REAL=1 SHOTS=folder`) for empty or overlapping moments.
4. **The maintainer watches it** before it merges. A story is merged by the maintainer, not by the orchestrator.

## Models
| Role | Claude Code | GitHub Copilot |
|---|---|---|
| **Orchestrator**: plans lanes, checks plans, runs the gates | `opus` | `claude-opus-5.5` |
| **Builder**: plans, builds and fixes one issue; also the resume builder and issue writers | `sonnet` | `claude-sonnet-5.5` |
| **Reviewer**: the design reviewer and the code reviewer, fresh for each issue | `opus` | `claude-opus-5.5` |

The maintainer edits this table to use other models.

## Setup
    npm i --no-save --no-package-lock puppeteer-core@24    # only for the robot viewer; needs Google Chrome

In a Claude Code cloud session `gh issue`, `gh pr` and GraphQL are refused. Run the factory's scripts there as `python3 tools/factory.py queue` and `python3 tools/factory.py lanes …`. The Project board can only be changed from the maintainer's computer.

## Definition of "checks pass" (identical to .github/workflows/ci.yml; run all, in order)
1. node tools/check.js      # scripts parse, every spoken line is recorded, every file the page loads exists, every card points to a topic, every topic opens a part of a chapter ("Dive deeper"), the tests of tools/cards.js, tools/deeper.js, tools/faithful.js and tools/voice.py pass
2. node tools/play.js       # every story on the home page plays to its end (CHROME=path when Chrome is not in the usual macOS place)

A new or changed script also needs `tools/faithful.js` (docs/README.md, "Checking a script against the chapters"). It needs the lab's folder, so it is not in ci.yml. After it, run `tools/deeper.js` (docs/README.md, "Making the pages of Dive deeper"), so that "Dive deeper" knows the new topics.

The checks run locally, not on GitHub: the maintainer asked for no GitHub Actions (2026-12-30, the free minutes were nearly used up). Run all of them on the branch's last commit before a merge, and say so in the PR. `ci.yml` holds the same list and starts only by hand.

If ci.yml changes, update this list to match. Never fix a failure by skipping a story or loosening a check.

## Hard rules
Content:
- The chapters are the script. Terms, examples, analogies and numbers come from the scene's source section. Never invent a term or an explanation. When a scene needs wording the chapter does not have, ask the maintainer. The book-reading analogy of the opening is the maintainer's own.
- Introduce a concept before using it. Name things instead of counting them. No vague phrases.
- GPT-2 small is the model every story carries. Any other model is a toggle.
- Symbols, formulas and derivations go on `door:` lines, never in the main stream. Every topic with math has its own `door:` lines, and a spoken `math:` line after them that points to "Show the math" (the maintainer's ask, 2026-12-29). "Dive deeper" shows the chapter word for word, with formulas, examples and other models than GPT-2 closed at first (2026-12-30). Flash cards and the board follow the same rule: a symbol sits behind the card's "Show the math" (2026-12-30).
- Never show, quote or commit a drill's function body or anything from the lab's `solutions/`. Never edit the lab from here.

Feel:
- Stories play and scroll by themselves. No Next button, and nothing waits for a click.
- Animated pictures carry the story; the narration is their caption.
- Never the browser's built-in voice. Every spoken line is a recording from `tools/voice.py`. Voice models are not downloaded or run on the maintainer's computer without asking.
- Every topic has a `topic:` line and starts with its own picture, so the outline can jump to it.

Repository:
- The site stays ready for GitHub Pages: relative paths, no build step, no runtime dependency, no server. The maintainer asked for a public repository and a public page (2026-12-30), so treat every file, commit, issue and pull request as public. Only the maintainer changes the visibility or the Pages setting.
- Never commit secrets, private details or an email address. Commit with a GitHub noreply address.
- Never call paid services. Never upload anything outside this repository.
- Workflow files change only when the issue says so.
- Every issue an agent files or refines has `### Background / problem`, `### What to fix` and `### Acceptance criteria` with real content (`.claude/skills/factory/references/issue-format.md`), checked with `lanes.py spec-check`.
- Every change ships its docs in the same PR: `docs/README.md`, `README.md` when a chapter, a mode or a way to practise changes, the format list at the top of `engine.js`, and this file.

## Style
Match the existing code: small files, plain JavaScript, few comments. Small, reviewable diffs.
