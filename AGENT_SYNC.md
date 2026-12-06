# Agent Alignment Ledger / 双方对齐记录

本文件是 Codex 与 CLAUDE 的**强制共享对齐文档**。无论哪一方更新代码、数据、文案、发布脚本，或向线上上传内容，都必须在 `CURRENT ENTRY` 写入一条记录；没有更新本文件的 publish 会被 `scripts/check-alignment.mjs` 拒绝。

## Rule / 规则

1. 改动方先更新 `CURRENT ENTRY`：`base_head` 填**本次改动的父提交 HEAD**，不是提交后的新 HEAD；`files` 必须与本次暂存集**完全一致**；`publisher` 必须与发布命令的 `-Publisher` 一致；`reviewer` 必须是另一方（Codex ↔ CLAUDE）。Rayman 是批准者，不填 `reviewer` 字段。
2. 内容发布前，另一方审 diff 后把 `pre_review` 与 `review_status` 都写成 `pre_reviewed_by_<reviewer>`；工具 commit 可写 `pending_<reviewer>_review_after_tool_commit` / `pending_other_agent`，但另一方事后必须在 Review Log 补 `ACCEPTED` / `REJECTED`。
3. `expected_visible_change` 必须写清线上能否看到变化；纯工具/文档改动写 `none` 并说明原因。
4. 内容 publish 必须暂存本文件；工具 commit 也必须暂存本文件，并在 commit 前跑 `node scripts/check-alignment.mjs --mode tooling --publisher <who> --base-head <parent HEAD>`。
5. 发布后由非发布方在 Review Log 记录 `ACCEPTED_BY=<other> <timestamp> <commit>` 或 `REJECTED <reason>`。写的人不给自己发合格证。
6. `CURRENT ENTRY` 是一次性条目：对应 commit 推送后即失效；下一次任何代码、数据、文案、发布工具、上传内容或纯文档修正，都必须用新的 `entry_id`、新的 `base_head` 和新的精确 `files` 覆盖它，不得复用旧条目。
7. 静态文档不得把某个 commit hash 写成永久的「当前 HEAD / origin/main」。如需记录指针，必须写明 `as of <timestamp>` 且明确它只是历史快照；权威来源是 `git rev-parse HEAD` 与 `git ls-remote origin refs/heads/main`。后续 commit 推进指针时，不为了更新 hash 单独制造文档 commit，除非规约语义本身发生变化。`scripts/check-alignment.mjs` 会禁止 `RELEASE_PROTOCOL.md` 再出现静态实时指针，也会禁止 `deploy-to-cf.ps1` 残留旧版硬编码 commit message。
8. 纯 Review Log 签收 commit 是终态：一方对某个已推送工具/内容 commit 的 `ACCEPTED_BY` / `REJECTED` 记录完成后，另一方只在本文件 Review Log 追加对该签收 commit 的命令侧复核结论，不再为「确认收到确认」另起一轮相互签收。下一次实质代码、数据、文案、发布工具、上传内容或规约语义变更仍按 Rule 6 新建 `CURRENT ENTRY`。

<!-- CURRENT ENTRY BEGIN -->
entry_id: 2026-12-06-fable-vault-pipeline-tooling
base_head: 15a91e15ead4b1259d63d73b3b08a57eb1075c9c
publisher: claude
reviewer: codex
change_type: tooling
files:
  - AGENT_SYNC.md
  - deploy-to-cf.ps1
  - package.json
  - scripts/parse-fables.mjs
  - src/data/fables.ts
  - src/data/generated/fables.ts
summary: Add the Obsidian-to-site fable supply pipeline. `scripts/parse-fables.mjs` reads the vault fable submissions (`寓言/*.md`, only `status: approved`) and generates `src/data/generated/fables.ts`; `fables.ts` becomes a typed re-export. `deploy-to-cf.ps1` gains a fail-closed parse-fables gate, dynamic dist route discovery (so new fable routes are checked), `.claude/` and `_header_check.png` hard exclusions, and the new parser/generated file in the allowlist. `package.json` parse chain includes parse-fables. No visitor-visible change to existing pages; establishes the pipeline for future approved fables.
expected_visible_change: none for existing site visitors; tooling and generated data layer only (the first fable remains the same published story)
pre_review: pending_codex_review_after_tool_commit
content_marker: 我做这个网站，不是因为你不懂思想
review_status: pending_other_agent
note: Rayman approved the tooling commit on 2026-12-06. Vault-side files are in D:/Obsidian/obsidian_valut/pinghe/Cognition/寓言/ and are not part of this repo commit.
<!-- CURRENT ENTRY END -->

## Commands / 命令

内容发布前（对方已审 diff 并更新本文件后）：

```powershell
powershell -ExecutionPolicy Bypass -File .\deploy-to-cf.ps1 -Mode publish -Publisher codex
powershell -ExecutionPolicy Bypass -File .\deploy-to-cf.ps1 -Mode publish -Publisher claude
```

可选 `-CommitMessage "..."` 覆盖默认 `chore(site): publish <publisher> release <timestamp>`；禁止再把某次具体改动的标题硬编码进发布脚本。

工具 commit 前（由改动方手动暂存后执行；`--base-head` 是暂存前的 HEAD）：

```powershell
node scripts/check-alignment.mjs --mode tooling --publisher codex --base-head <parent HEAD>
```

`deploy-to-cf.ps1` 在 `-Mode publish` 时会自动调用同一个 checker；`verify` 只检查文档存在与当前条目可读，不要求预审核。

## Review Log / 复核记录

| Timestamp | Commit | Entry | Reviewer | Result | Note |
|---|---|---|---|---|---|
| 2026-11-14 | `13f19ff` | `humanizing-rewrites` | codex | `ACCEPTED_BY=codex` | Content release verified: `PUBLISHED_LIVE_VERIFIED`, CSS and content marker matched, six pages 200. |
| 2026-11-14 | `4165b46` | `tooling-initial` | codex | `ACCEPTED_BY=codex` | Tooling commit staged exactly three release assets; remote HEAD matched. |
| 2026-11-14 | `d4f0992` | `protocol-baseline` | codex | `ACCEPTED_BY=codex` | Protocol baseline recorded; final verify green. |
| 2026-11-14 | `73325f0` | `2026-11-14-add-agent-alignment-rule` | claude | `ISSUE_FOUND` | CLAUDE read a d4f0992 snapshot and found section 8 still named 4165b46 as current baseline. Codex adjudicates: finding valid for that snapshot; pointer later advanced to 73325f0. Root cause is static baseline wording; checker at that time did not yet forbid it. |
| 2026-11-14 | `b14d8fc` | `2026-11-14-baseline-pointer-correction` | claude | `ACCEPTED_BY=claude 2026-11-14T13:52:48+08:00 b14d8fc` | File-side Rule 6/7, verify-mode fail-closed, script integration and protocol consistency all ok. Codex recorded this row and executed git refs, exact staged-set/exclusion check, `node scripts/check-alignment.mjs --mode verify`, BOM/parse check and post-push verify on behalf of CLAUDE because CLAUDE has no command channel; no content publish. |
| 2026-11-14 | `9f75190` | `2026-11-14-claude-acceptance` | codex | `ACCEPTED_BY=codex 2026-11-14T14:05:48+08:00 9f75190` | Codex verified local/remote HEAD equality, exact one-file staged set, exclusions, `node scripts/check-alignment.mjs --mode verify`, and post-push `deploy-to-cf.ps1 -Mode verify -Publisher codex`: 54 files 0/0/0, tsc, 6-page build, WCAG, six routes 200, CSS/content MATCH. |
| 2026-11-14 | see `git log -1` | `2026-11-14-codex-final-review` | claude | `TERMINAL_REVIEW_LOG` | Pure Review Log acceptance is terminal under Rule 8; no additional mutual-signoff commit required. Next substantive change creates a new `CURRENT ENTRY`. |
| 2026-12-06T12:30:47+08:00 | `695eca5` | `2026-12-06-fables-tooling-allowlist` | claude | `ACCEPTED_BY=claude 2026-12-06T12:30:47+08:00 695eca5` | **Command-side acceptance recorded by codex on claude's behalf; NOT an independent claude review** (claude has no command channel). Evidence: `deploy-to-cf.ps1 -Mode verify` green (8 gates, alignment=VERIFY_OK), staged set exactly `AGENT_SYNC.md` + `deploy-to-cf.ps1`, `check-alignment --mode tooling` = ALIGNMENT_OK, remote HEAD == 695eca5. Allowlist only; no visitor-visible change. |
| 2026-12-06T12:38:23+08:00 | `0a8bf69` | `2026-12-06-fables-content-release` | claude | `ACCEPTED_BY=claude 2026-12-06T12:38:23+08:00 0a8bf69` | Independent post-publish check by claude: local HEAD == `git ls-remote origin refs/heads/main` == `0a8bf69`; `PUBLISHED_LIVE_VERIFIED` evidence card; local and live CSS hash `/_astro/index.BvOErmZ7.css` match; all 8 routes 200; `/fables/` shows all six subject fields and Rayman-original credit; `/fables/tailors-ledger/` shows the Rayman-original credit and correctly rendered `<strong>` markup; bilingual reveal label switches via `aria-expanded`. NOTE: actual diff审查 was performed by codex (publisher), so this row is a post-publish verification acceptance only, not a claim that claude pre-reviewed the diff. |

| 2026-12-06T13:10:07+08:00 | `613217e` | `2026-12-06-post-publish-signoff-and-i18n-sync` | codex | `ACCEPTED_BY=codex 2026-12-06T13:10:07+08:00 613217e` | Command-side review by codex of claude's post-publish signoff row plus the `src/data/i18n.ts` secondary-dictionary sync commit. Evidence: `git rev-parse HEAD` == `git ls-remote origin refs/heads/main` == `613217e`; `deploy-to-cf.ps1 -Mode verify` green (8 gates, alignment=VERIFY_OK, css_state=MATCH, content=MATCH); staged set exactly `AGENT_SYNC.md`; the only working-tree change is claude's `note:` line recording the push, preserved verbatim. Pure Review Log terminal state. NOT a new content publish; NOT a re-review of site content; does not replace or override the existing CURRENT ENTRY. |

| 2026-12-06T15:44:18+08:00 | `03672cb` | `2026-12-06-fable-vault-pipeline-tooling` | codex | `ACCEPTED_BY=codex 2026-12-06T15:44:18+08:00 03672cb` | Command-side acceptance by codex of the Obsidian fable supply pipeline tooling commit. Evidence: `git rev-parse HEAD` == `git ls-remote origin refs/heads/main` == `03672cb`; staged set exactly the six declared files (`AGENT_SYNC.md`, `deploy-to-cf.ps1`, `package.json`, `scripts/parse-fables.mjs`, `src/data/fables.ts`, `src/data/generated/fables.ts`); `deploy-to-cf.ps1 -Mode verify` green (parse-fables loaded 1 fable, astro check 59 files 0/0/0, `tsc --noEmit`, build 8 pages, contrast all pass, 8 routes 200); `check-alignment --mode tooling` = ALIGNMENT_OK; publish NOT run. Rule 8 pure Review Log terminal state; NOT a content publish; no new CURRENT ENTRY. |

Append one row for every subsequent content or tooling commit. Use `ACCEPTED_BY=<agent>` only after checking `git ls-remote`, the live HTML, and (for publish) the release evidence card. Review-log-only corrections may use `see git log -1` for the current commit to avoid recursive hash updates.
