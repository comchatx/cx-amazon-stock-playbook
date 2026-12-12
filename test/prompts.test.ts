import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";
import { PROMPT_WORDS } from "./words.js";
import { typed } from "./pi.js";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const manifest = () => JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")) as { comchatx: { prompts: Record<string, { zh: string }> } };

it("each template expands in a pi session: its arguments and the seller's own words reach the model, no placeholder does", async () => {
  const expected: Record<string, [string, string]> = {
    "stock-position": ["/stock-position 只看美国站", `${PROMPT_WORDS["stock-position"].body} 只看美国站\n\n${PROMPT_WORDS["stock-position"].reads}`],
    "restock-plan": ["/restock-plan US,DE 海运", `${PROMPT_WORDS["restock-plan"].body} US,DE 海运\n\n${PROMPT_WORDS["restock-plan"].reads}`],
    "stock-cost": ["/stock-cost", `${PROMPT_WORDS["stock-cost"].body} \n\n${PROMPT_WORDS["stock-cost"].reads}`],
    "stuck-stock": ["/stuck-stock SKU-1", `${PROMPT_WORDS["stuck-stock"].body} SKU-1\n\n${PROMPT_WORDS["stuck-stock"].reads}`],
    "stockout-review": ["/stockout-review 2026-10-01..2026-10-31", `${PROMPT_WORDS["stockout-review"].body} 2026-10-01..2026-10-31\n\n${PROMPT_WORDS["stockout-review"].reads}`],
  };
  expect(Object.keys(expected).sort()).toEqual(Object.keys(manifest().comchatx.prompts).sort());
  for (const [name, [input, text]] of Object.entries(expected)) {
    const received = await typed(ROOT, input);
    expect(received.trim(), name).toBe(text);
    expect(received, name).not.toMatch(/\$\{?[@0-9A]/);
  }
}, 120_000);


it("each template's body is its description word for word, then the seller's own words, then where its reads are", () => {
  for (const name of Object.keys(manifest().comchatx.prompts)) {
    const text = readFileSync(join(ROOT, "prompts", `${name}.md`), "utf8");
    const description = /^description: "(.*)"$/m.exec(text)?.[1];
    expect(text.replace(/^---\n[\s\S]*?\n---\n/, ""), name).toBe(`${description} $@\n\n${PROMPT_WORDS[name as keyof typeof PROMPT_WORDS].reads}\n`);
  }
});

it("each template names the skill's reference files where its reads are listed, each one shipped, and names no report itself", () => {
  for (const [name, { reads }] of Object.entries(PROMPT_WORDS)) {
    const skill = /the `([\w-]+)` skill's/.exec(reads)?.[1];
    const files = [...reads.matchAll(/`(references\/[\w-]+\.md)`/g)].map((match) => match[1]!);
    expect(skill, name).toBeDefined();
    expect(files.length, name).toBeGreaterThan(0);
    const listed = files.map((file) => readFileSync(join(ROOT, "skills", skill!, file), "utf8")).join("\n");
    expect(listed, name).toMatch(/GET_[A-Z_]+|getInventorySummaries|listTransactions/);
    const text = readFileSync(join(ROOT, "prompts", `${name}.md`), "utf8");
    expect(text, name).not.toMatch(/GET_[A-Z_]+|getInventorySummaries|listTransactions|Data Kiosk/);
  }
});

it("no shipped file points to the research, which stays in the repository", () => {
  const walk = (directory: string): string[] => readdirSync(directory, { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? walk(join(directory, entry.name)) : [join(directory, entry.name)]));
  for (const file of walk(join(ROOT, "skills"))) expect(readFileSync(file, "utf8"), file).not.toContain("research/README.md");
});
