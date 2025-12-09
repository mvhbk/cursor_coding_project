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

Or directly using npx:

```bash
CURSOR_API_KEY=your_api_key npx tsx hello-agent.ts "List files in this directory"
```

**Note:** `tsx` is installed locally. Use `npx tsx` to run it, or use the npm scripts above.

## What this tests

- ✅ Package can be installed from npm
- ✅ All exports are accessible
- ✅ TypeScript types work correctly
- ✅ The minified bundle executes properly
- ✅ Agent functionality works end-to-end

