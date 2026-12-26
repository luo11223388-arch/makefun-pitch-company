import { mkdirSync, writeFileSync } from 'node:fs';
const text = `Pitch: Xiaoxin Studio is an AI-assisted content team for small brands that need daily short video and graphics but cannot hire a full crew. We sell a fixed weekly pack: topic research, scripts, AI image and video production, editing, Douyin posting support and a data review that decides next week's hooks. AI does volume; humans own taste, facts and final cut. Revenue is simple: monthly retainers plus per-campaign packs, priced below one in-house editor, with every deliverable logged so clients see cost per post and which hooks earned saves, comments and orders.
Hard question: if every client can prompt the same models, what stops this becoming a race to the bottom?
Answer: the model is not the moat; the feedback loop is. We keep a per-account library of hooks, comments, retention curves and sales signals, then reuse only what proved itself in that niche. Clients buy judgement, speed and accountability: a named human signs off, claims are checked, and we kill formats that data condemns. Tools get cheaper for everyone; trusted distribution knowledge compounds for us.`;
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', text.slice(0, 1000));
console.log(text.length);
