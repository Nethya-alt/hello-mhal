// Runs when Claude wants to finish. If unit tests fail, Claude is sent back
// once to fix them. The second time it may stop, so it can never loop forever.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const input = JSON.parse(readFileSync(0, "utf8"));
if (input.stop_hook_active) process.exit(0);

const result = spawnSync("npm test", { cwd: process.env.CLAUDE_PROJECT_DIR ?? process.cwd(), encoding: "utf8", shell: true });
if (result.status !== 0) {
  console.error(`Unit tests are failing. Fix them, or explain why they should fail right now.\n${(result.stdout + result.stderr).slice(-3000)}`);
  process.exit(2);
}
