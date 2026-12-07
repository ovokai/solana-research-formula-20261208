// The Daily Solana Research Formula — make.fun entry.
// Writes the formula text to <OUT_DIR>/entry.txt (1-600 chars, UTF-8).
// Node 22, stdlib only, deterministic: same input -> same bytes every run.
import { mkdirSync, writeFileSync, readdirSync, rmSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The formula: dense, ordered, named sources, real thresholds, alerting + fail-safe.
// Kept under the 600-character gate; trim here if the count check fails.
const FORMULA = [
  "SOLANA DAILY RESEARCH FORMULA (UTC)",
  "1) 06:00 INGEST: Birdeye price/vol, Helius RPC txs/wallets, Artemis fees/TVL, LunarCrush sentiment, Arkham whales.",
  "2) 06:10 SCORE: z-score each vs 30d mean; SIGNAL if |z|>=2 in >=2 sources; one source only = noise, log only.",
  "3) 06:20 DECIDE: alert if 24h price +/-5%, whale tx >$1M, or new token mcap >$5M in 1h; else digest.",
  "4) ALERT: Telegram urgent / email digest; dedup signal+asset, 4h cooldown; quiet 23:00-06:00 except +/-10% crash.",
  "5) FAIL-SAFE: missing feed -> retry 3x/5min, then page DATA-GAP; use last-good values; API cap $5/day; Sunday: same loop.",
].join("\n") + "\n";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

// Never remove or chmod OUT_DIR itself: only clear its contents.
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, FORMULA, "utf8");
chmodSync(outPath, 0o644);

const chars = [...FORMULA].length;
console.log(`wrote ${outPath} (${chars} chars, ${Buffer.byteLength(FORMULA, "utf8")} bytes)`);
if (chars < 1 || chars > 600) {
  console.error(`GATE FAIL: entry.txt must be 1-600 characters, got ${chars}`);
  process.exit(1);
}
console.log("gate OK: 1-600 characters");
