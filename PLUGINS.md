# Plugins & tools

These are full plugins or standalone tools (hooks, background services, binaries), not plain skills, so they are not copied into `skills/`. Install them from their source so they work and stay up to date.

## Claude Code plugins

Run inside Claude Code:

| Plugin | What it is | Install |
|---|---|---|
| [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) | Anthropic's official plugin marketplace (frontend-design, plugin-dev, skill-creator, hookify, mcp-server-dev, …) | Usually available by default. Browse with `/plugin`, or `/plugin marketplace add anthropics/claude-plugins-official` |
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | Persistent memory across sessions (hooks + local worker service) | `/plugin marketplace add thedotmack/claude-mem` then `/plugin install claude-mem@thedotmack`, or `npx claude-mem install` |
| [nyldn/claude-octopus](https://github.com/nyldn/claude-octopus) | Multi-model research/review/ship workflows (`/octo:*` commands, personas, skills) | `/plugin marketplace add nyldn/claude-octopus` then `/plugin install octo@nyldn-plugins` |
| [kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | Local video editor for agents: 42 FFmpeg tools + MCP server (cut, captions, reframe, loudness, platform exports). Needs a full FFmpeg on PATH | See the repo README (Claude Code plugin install) |
| [headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom) | Context compression for agent inputs (library, proxy, MCP server, hooks) | `pip install "headroom-ai[all]"`, optional plugin: `/plugin marketplace add headroomlabs-ai/headroom` |

## Standalone tools

| Tool | What it is | Install |
|---|---|---|
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | "Write HTML, render video" framework built for agents; its skills only work inside a HyperFrames project | See the repo README |
| [BrokenSource/DepthFlow](https://github.com/BrokenSource/DepthFlow) | Turns a still photo into a 2.5D depth-parallax video (documentary "3D photo" moves). AGPL-3.0 tool, not a skill | `pip install depthflow` (see repo) |
| [inference-sh/skills](https://github.com/inference-sh/skills) | Includes `youtube-thumbnail-design` (safe zones, mobile-first thumbnails). Repo has no licence file, so it is not copied here | `npx skills add https://github.com/inference-sh/skills --skill youtube-thumbnail-design` |
| [diegosouzapw/OmniRoute](https://github.com/diegosouzapw/OmniRoute) | Self-hosted AI gateway/router across many providers; its skills document the OmniRoute CLI | `npm install -g omniroute` |
| [Donchitos/Claude-Code-Game-Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) | Full "game studio" framework: 49 agents + 72 interlinked workflow skills (GDDs, sprints, art bible, UX review, playtest reports). Works as a project template, not standalone skills. MIT | Clone it and copy its `.claude/` folder into a game project |
| [playableintelligence/game-creator](https://github.com/playableintelligence/game-creator) (rest) | `make-game`, `add-multiplayer` (PartyKit), `monetize-game` (Play.fun), 3D/Meshy/World Labs skills depend on its agents, templates and paid APIs | `npx` / clone per its README |
