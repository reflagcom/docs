---
description: How to create feature flags in Claude Code
---

# Claude Code

### MCP

Add Reflag MCP to Claude Code so it can create and manage flags for you:

```sh
claude mcp add --transport http Reflag https://app.reflag.com/api/mcp
```

Then run `/mcp` in Claude Code to sign in. See [MCP](../api/mcp.md#claude-code) for details.

### CLAUDE.md

Add instructions to your project's `CLAUDE.md` so Claude Code knows how you use feature flags. Here's a template you can use:

```markdown
We use Reflag (https://reflag.com) for feature flagging and feature management.

Reflag's documentation is located at https://docs.reflag.com

Use the Reflag MCP to create and manage flags.
If the Reflag MCP isn't available, use the Reflag CLI: npx reflag new
```

### Slash command

Create a slash command called `.claude/commands/flag.md`. Here's a template you can use:

```markdown
Feature flag the changes

1. Create a feature flag with Reflag with an appropriate name
2. Update the code to ensure changes are flagged

The Reflag documentation is located at https://docs.reflag.com
If the Reflag MCP is available, use it to create the flag.
Otherwise, use the Reflag CLI: npx reflag new
```

Run it in Claude Code with `/flag`.
