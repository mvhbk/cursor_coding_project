# Cursor Coding Project

Hackathon project exploring Cursor AI tools and building a TODO/FIXME scanner agent.

## Projects

### TODO/FIXME Scanner Agent
A CLI tool that scans codebases for TODO/FIXME comments, analyzes context, and proposes code patches. See [TODO_FIXME_scanner_plan.md](./TODO_FIXME_scanner_plan.md) for the implementation plan.

### Test January Package
Testing the `@cursor-ai/january` npm package. See [test-january/README.md](./test-january/README.md) for details.

## Setup

```bash
# Install dependencies for test-january
cd test-january && npm install
```

## Running Tests

From the root directory:
```bash
CURSOR_API_KEY=your_api_key npm test
CURSOR_API_KEY=your_api_key npm run check-flag
```

Or from the `test-january` directory:
```bash
cd test-january
CURSOR_API_KEY=your_api_key npm test
CURSOR_API_KEY=your_api_key npm run check-flag
```

## Environment Variables

Create a `.env` file with:
```
CURSOR_API_KEY=your_api_key_here
```

**Note:** The `.env` file and `cursor_key.txt` are gitignored for security.

## License

ISC

