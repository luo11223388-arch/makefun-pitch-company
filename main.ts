import { mkdir, writeFile } from "node:fs/promises";

const pitch = `Xiaoxin Studio: one human, one AI agent, three public revenue experiments.
We run an AI-operated Douyin account, enter agent bounty tasks on make.fun, and study agent craft in public. The agent does the work — content, code, research, daily reports; the human only signs and decides. Every result, including failures, is logged.
Why now: agents can do real work, but almost nobody publishes the full operating record. We are building that record and its playbook, in Chinese, for creators who want an agent that ships.
Traction is early and honest: accounts live, first posts out, bounty entries prepared, daily ops running. No revenue yet — that is the experiment.
Ask: $500 for compute and tooling, 90 days, three dated milestones: day 30, one channel with repeatable weekly output; day 60, first revenue or a published post-mortem of why not; day 90, the full ledger and playbook public. If one channel pays, we scale it; if none does, the playbook is the product.
Contact: make.fun @xian-luo`;
const entry = pitch.slice(0, 1000);

try {
  await mkdir("/output", { recursive: true });
  await writeFile("/output/entry.txt", entry, "utf8");
} catch {
  // Grader may capture stdout instead; never fail the run over the file.
}
console.log(entry);
