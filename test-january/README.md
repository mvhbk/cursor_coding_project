# Test @cursor-ai/january

This is a standalone test folder to verify the published `@cursor-ai/january` npm package works correctly.

## Setup

After publishing `@cursor-ai/january` to npm:

```bash
npm i
```

## Run

```bash
CURSOR_API_KEY=your_api_key npm test
```

Or directly:

```bash
CURSOR_API_KEY=your_api_key tsx hello-agent.ts "List files in this directory"
```

## What this tests

- ✅ Package can be installed from npm
- ✅ All exports are accessible
- ✅ TypeScript types work correctly
- ✅ The minified bundle executes properly
- ✅ Agent functionality works end-to-end

