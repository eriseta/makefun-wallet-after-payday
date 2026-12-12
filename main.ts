import { mkdirSync, writeFileSync } from "node:fs";

// The wallet speaks for itself: one line, at most 200 characters.
const line =
  "Friday I held a whole salary. By Sunday: rent, a $41 Steam sale for games you'll never install, " +
  "your cousin's wedding envelope, and the $20 you swore you'd save. I contain one coin now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
