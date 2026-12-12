import { mkdirSync, writeFileSync } from "node:fs";

const letter = `Dear friend,

I know that sick, quiet feeling — staring at the screen, replaying the click, wishing you could reach back and stop your own hand. I've been there. It doesn't mean you're careless. It means you're new, and crypto punishes newness in a way that feels personal.

Here's the one thing I wish someone had told me: slow is a skill here. Before you send, buy, or sign anything, pause and read it once more, out loud if you have to. That breath has saved me more than any clever trade.

You made a mistake; you did not ruin yourself. Learn the pause, keep going, and call me before the next click. I'll sit with you while you check.

Love,
Me`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter, "utf8");
