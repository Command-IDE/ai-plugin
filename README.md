# AI Chat Manager Plugin

`AI Chat Manager` is a CMD IDE plugin that brings locally hosted Ollama chats into the app with a dedicated two-panel workspace:

- Left panel: chat list, Ollama connection, endpoint, and model discovery
- Right panel: the active conversation, per-chat model, system prompt, and composer

## Why the plugin ID is `claude`

The current host app hardcodes `/ai` to the existing `claude` plugin slot. Because this package must be implemented without changing any files outside `packages/ai-plugin`, the plugin intentionally publishes itself with:

- `pluginId: "claude"`
- `tabType: "claude"`

That lets the existing `/ai` alias open this plugin today without host-side edits.

## Features

- Persistent multi-chat manager stored in local browser storage
- Ollama model discovery via `GET /api/tags`
- Running-model status via `GET /api/ps`
- Chat completions via `POST /api/chat`
- Per-chat model selection and system prompt
- Code block rendering with optional "Run in terminal" actions
- Offline/connection guidance for local Ollama setups

## Default endpoint

The plugin defaults to:

`http://localhost:11434`

You can change the Ollama endpoint from inside the plugin UI.

## Local build

```bash
npm install
npm run build
```

That produces `dist/index.js`, which CMD IDE's plugin loader expects.
