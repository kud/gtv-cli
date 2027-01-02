import { test } from "node:test"
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

const bin = fileURLToPath(new URL("../dist/index.js", import.meta.url))
const home = mkdtempSync(join(tmpdir(), "gtv-help-"))

// Piped help is 80 columns wide. The locale picks the middle dot.
const help = (...args) => {
  const env = { ...process.env, HOME: home, LANG: "C.UTF-8", LC_ALL: "C.UTF-8" }
  delete env.FORCE_COLOR
  return spawnSync(process.execPath, [bin, ...args, "--help"], {
    encoding: "utf8",
    env,
  })
}

const matches = (args, name) => {
  const result = help(...args)
  const file = new URL(`./snapshots/${name}.txt`, import.meta.url)
  if (process.env.UPDATE_SNAPSHOTS) writeFileSync(file, result.stdout)
  assert.equal(result.status, 0, result.stderr)
  assert.equal(result.stderr, "")
  assert.equal(result.stdout, readFileSync(file, "utf8"))
}

test("built CLI prints help and exits 0", () => matches([], "help-root"))

test("the help of a command with options", () =>
  matches(["discover"], "help-discover"))

test("every example names a real command and real options", () => {
  const root = help().stdout
  const commands = [...root.matchAll(/^ {2}([a-z]+)(?= )/gm)]
    .map((match) => match[1])
    .filter((name) => !["direct", "interactive", "gtv", "help"].includes(name))
  assert.ok(commands.length > 30, commands.join(" "))
  for (const command of commands) {
    const own = help(command).stdout
    assert.match(own, new RegExp(`^gtv ${command} · `), command)
    const examples = own.split("\nExamples\n")[1] ?? ""
    for (const line of [...examples.split("\n"), ...root.split("\n")]) {
      if (!line.startsWith(`  gtv ${command}`)) continue
      for (const flag of line.split(" · ")[0].match(/(?<= )--[a-z-]+/g) ?? [])
        assert.ok(own.includes(flag), `${line.trim()}: ${flag}`)
    }
  }
})
