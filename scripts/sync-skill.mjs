import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const SOURCE = "https://developers.reportei.com/.well-known/skills";
const FILE_PATTERN = /^(?:[a-z0-9-]+\/)*[A-Za-z0-9-]+\.md$/;
const SKILL = "reportei-connect";

async function fetchOk(path) {
  const response = await fetch(`${SOURCE}/${path}`);
  if (!response.ok) {
    throw new Error(`${path}: HTTP ${response.status}`);
  }
  return response;
}

const { skills } = await (await fetchOk("index.json")).json();
const skill = skills.find(({ name }) => name === SKILL);
if (!skill?.files.includes("SKILL.md") || !skill.files.every((file) => FILE_PATTERN.test(file))) {
  throw new Error("Unexpected skill index");
}

// Everything is downloaded before the folder is replaced, so a failure never leaves half a skill.
const contents = await Promise.all(
  skill.files.map(async (file) => [file, await (await fetchOk(`${SKILL}/${file}`)).text()]),
);
if (!contents.find(([file]) => file === "SKILL.md")[1].startsWith("---\n")) {
  throw new Error("SKILL.md has no frontmatter");
}

const target = join("skills", SKILL);
rmSync(target, { recursive: true, force: true });
for (const [file, content] of contents) {
  mkdirSync(dirname(join(target, file)), { recursive: true });
  writeFileSync(join(target, file), content);
}
console.log(`Synced ${contents.length} files`);
