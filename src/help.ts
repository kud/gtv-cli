import { helpFromCommander, renderHelp } from "@kud/ink-ui/help"
import type { Command, Help } from "commander"
import { extrasFor } from "./help-content.js"

// Import the layout from `/help` only: the package root carries every component.
const formatHelp = (command: Command, helper: Help): string => {
  const spec = helpFromCommander(command, helper)
  const extras = extrasFor(spec.name)
  return renderHelp(
    {
      ...spec,
      ...extras,
      groups: [...(spec.groups ?? []), ...(extras.groups ?? [])],
    },
    { columns: helper.helpWidth },
  )
}

/**
 * Hands every command's help to the shared layout. Call this before any
 * subcommand is registered, since subcommands copy the setting at creation.
 */
export const useSharedHelp = (program: Command): void => {
  program.configureHelp({ formatHelp })
}
