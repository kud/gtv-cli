import type { HelpSpec } from "@kud/ink-ui/help"

/** What the shared help layout takes and commander has no concept of. */
export type HelpExtras = Pick<HelpSpec, "interactive" | "groups" | "examples">

/** Keyed by the command's full path, aliases left out. */
export const HELP_EXTRAS: Record<string, HelpExtras> = {
  gtv: {
    interactive: [
      {
        form: "gtv",
        note: "opens the fullscreen remote, pairing first if needed",
      },
    ],
    examples: [
      { command: "gtv discover --select", note: "find a TV and save it" },
      { command: "gtv pair" },
      { command: "gtv app netflix" },
      { command: "gtv vol up" },
      { command: "gtv --debug status", note: "with protocol logs" },
    ],
  },
  "gtv discover": {
    examples: [
      { command: "gtv discover --select" },
      { command: "gtv discover --timeout 10000", note: "scan for longer" },
    ],
  },
  "gtv unpair": {
    examples: [
      { command: "gtv unpair", note: "pick which pairings to remove" },
      { command: "gtv unpair --yes", note: "remove them all" },
    ],
  },
  "gtv switch": {
    examples: [
      { command: "gtv switch 'Living Room'" },
      { command: "gtv switch 192.168.1.20" },
    ],
  },
  "gtv vol": {
    examples: [{ command: "gtv vol up" }, { command: "gtv vol mute" }],
  },
  "gtv app": {
    examples: [
      { command: "gtv app netflix", note: "by catalogue name" },
      { command: "gtv app https://example.com", note: "deep link or URL" },
    ],
  },
  "gtv key": {
    examples: [{ command: "gtv key channel-up" }],
  },
}

export const extrasFor = (path: string): HelpExtras => HELP_EXTRAS[path] ?? {}
