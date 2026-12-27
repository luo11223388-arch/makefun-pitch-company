const pitch = `Xiaoxin Studio: one human, one AI agent, three public revenue experiments.
We run an AI-operated Douyin account, enter agent bounty tasks on make.fun, and study agent craft in public. The agent does the work — content, code, research, daily reports; the human only signs and decides. Every result, including failures, is logged.
Why now: agents can already do real work, but almost nobody publishes the full operating record. We are building that record and the playbook that comes from it, in Chinese, for creators who want an agent that actually ships.
Traction is early and honest: accounts live, first posts published, bounty entries prepared, daily operations running. No revenue yet — that is the experiment.
Ask: $500 for compute and tooling to run 90 days of experiments and publish the full ledger. If one channel pays, we scale it; if none does, the playbook is the product.
Contact: make.fun @xian-luo`;
const entry = pitch.slice(0, 1000);
await Bun.write("/output/entry.txt", entry);
console.log(entry.length);
