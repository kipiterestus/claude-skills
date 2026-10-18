# Plugins & tools

These are full plugins or standalone tools (hooks, background services, binaries), not plain skills, so they are not copied into `skills/`. Install them from their source so they work and stay up to date.

## Claude Code plugins

Run inside Claude Code:

| Plugin | What it is | Install |
|---|---|---|
| [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) | Anthropic's official plugin marketplace (frontend-design, plugin-dev, skill-creator, hookify, mcp-server-dev, …) | Usually available by default. Browse with `/plugin`, or `/plugin marketplace add anthropics/claude-plugins-official` |
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | Persistent memory across sessions (hooks + local worker service) | `/plugin marketplace add thedotmack/claude-mem` then `/plugin install claude-mem@thedotmack`, or `npx claude-mem install` |
| [nyldn/claude-octopus](https://github.com/nyldn/claude-octopus) | Multi-model research/review/ship workflows (`/octo:*` commands, personas, skills) | `/plugin marketplace add nyldn/claude-octopus` then `/plugin install octo@nyldn-plugins` |
| [headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom) | Context compression for agent inputs (library, proxy, MCP server, hooks) | `pip install "headroom-ai[all]"`, optional plugin: `/plugin marketplace add headroomlabs-ai/headroom` |

## Standalone tools

| Tool | What it is | Install |
|---|---|---|
| [diegosouzapw/OmniRoute](https://github.com/diegosouzapw/OmniRoute) | Self-hosted AI gateway/router across many providers; its skills document the OmniRoute CLI | `npm install -g omniroute` |
