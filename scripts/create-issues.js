// Creates the learning assignments as GitHub Issues. Safe to run twice.
// Preview: node scripts/create-issues.js
// Create:  node scripts/create-issues.js --create nethya=LOGIN ravi=LOGIN vinay=LOGIN
import { spawnSync } from "node:child_process";

const create = process.argv.includes("--create");
const logins = Object.fromEntries(process.argv.slice(2).filter((a) => a.includes("=")).map((a) => a.split("=")));
const people = ["nethya", "ravi", "vinay"];
const title = (s) => s[0].toUpperCase() + s.slice(1);

const warmup = (p, reviewer) => ({
  title: `Warm-up: ${title(p)} ships a first PR`,
  who: [p],
  body: `- [ ] Run \`/tour\` in Claude Code
- [ ] \`git switch -c docs/${p}-intro\`
- [ ] Copy \`docs/learning/team/TEMPLATE.md\` to \`docs/learning/team/${p}.md\` and fill it in yourself
- [ ] Commit, push and open a PR
- [ ] ${title(reviewer)} leaves one comment, you push a fix, they approve
- [ ] Merge, then update your local main

**Done when:** your file is on main and you can explain commit, push, PR and merge.`,
});

const round = (n, id, name, idea, lead, builder, tester) => ({
  title: `Round ${n} / ${id}: ${name}`,
  who: [lead, builder, tester],
  body: `**Idea:** ${idea}

**Lead:** ${title(lead)} | **Builder:** ${title(builder)} | **Tester:** ${title(tester)}

- [ ] Lead: write the spec with \`/spec ${id} ...\` and open a PR
- [ ] Tester: add verification criteria to that PR, then approve it
- [ ] Builder: run \`/build-plan\`, get a quick check from the lead
- [ ] Builder: build it test first, open a PR
- [ ] Tester: run \`/verify\` in a fresh session, push the browser tests to the PR branch
- [ ] Lead: compare with the spec, approve, merge and release
- [ ] Everyone: add a line to \`docs/learning/retro.md\``,
});

const issues = [
  warmup("nethya", "ravi"),
  warmup("ravi", "vinay"),
  warmup("vinay", "nethya"),
  {
    title: "Warm-up: make and fix a merge conflict",
    who: people,
    body: `- [ ] Two people branch from the same main and change the snack line in \`docs/learning/conflict-practice.md\` differently
- [ ] Merge the first PR
- [ ] On the second branch: \`git fetch origin\`, then \`git merge origin/main\`
- [ ] Choose the final line, remove the marker lines, commit, push, merge
- [ ] Repeat so everyone resolves one

**Done when:** each person has resolved a conflict by hand.`,
  },
  round(1, "FEAT-001", "greet by time of day", "Say good morning, good afternoon or good evening instead of hello.", "nethya", "ravi", "vinay"),
  round(2, "FEAT-002", "greet in another language", "Let the visitor pick a language for the greeting.", "ravi", "vinay", "nethya"),
  round(3, "FEAT-003", "remember my name", "Remember the visitor's name on their device, with a way to forget it.", "vinay", "nethya", "ravi"),
];

function gh(args) {
  const r = spawnSync("gh", args, { encoding: "utf8" });
  if (r.error || r.status !== 0) {
    console.error(r.error?.message ?? r.stderr);
    console.error("Check that the GitHub CLI is installed and you ran: gh auth login");
    process.exit(1);
  }
  return r.stdout;
}

if (!create) {
  for (const i of issues) console.log(`\n### ${i.title}\nFor: ${i.who.map(title).join(", ")}\n\n${i.body}`);
  console.log("\nPreview only. Nothing was created. Add --create to create these issues.");
} else {
  const existing = new Set(JSON.parse(gh(["issue", "list", "--state", "all", "--limit", "500", "--json", "title"])).map((i) => i.title));
  for (const i of issues) {
    if (existing.has(i.title)) {
      console.log(`Already there: ${i.title}`);
      continue;
    }
    const args = ["issue", "create", "--title", i.title, "--body", i.body];
    for (const p of i.who) if (logins[p]) args.push("--assignee", logins[p]);
    console.log(gh(args).trim());
  }
}
