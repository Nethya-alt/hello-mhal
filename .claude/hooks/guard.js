// Runs before Claude uses the shell. Exit code 2 blocks the command and
// shows Claude the message. This is a seatbelt, not a security boundary:
// the real protection is the ruleset on main in GitHub.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const { tool_input = {}, cwd = process.cwd() } = JSON.parse(readFileSync(0, "utf8"));
const command = tool_input.command ?? "";

function block(message) {
  console.error(message);
  process.exit(2);
}

function branch() {
  try {
    return execFileSync("git", ["branch", "--show-current"], { cwd, encoding: "utf8" }).trim();
  } catch {
    return "";
  }
}

if (/\bgit\s+push\b.*(\s--force\b|\s-f\b)/.test(command)) block("Blocked: no force pushes. Ask a teammate for help first.");
if (/\bgit\s+push\b.*[\s:]main\b/.test(command)) block("Blocked: main only changes through a pull request.");
if (/\bgit\s+reset\s+--hard\b/.test(command)) block("Blocked: this can erase uncommitted work. Ask the person to run it themselves.");
const switches = /\bgit\s+(switch|checkout)\s+(-c|-b)\b/.test(command);
if (/\bgit\s+(commit|push)\b/.test(command) && !switches && branch() === "main") {
  block("Blocked: you are on main. Create a branch first: git switch -c feat/short-name");
}
