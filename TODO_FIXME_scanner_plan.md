# TODO/FIXME Scanner Agent - Implementation Plan

## Project Overview
A CLI tool that scans codebases for TODO/FIXME comments, analyzes the context, and proposes code patches to address them.

## Tech Stack
- **Language**: TypeScript/Node.js (you already have Node.js v23.11.0)
- **Package Manager**: npm (already updated to 11.6.4)
- **Key Libraries**:
  - `glob` or `fast-glob` - for finding files
  - `@types/node` - TypeScript types
  - `tsx` or `ts-node` - for running TypeScript directly
  - Optional: `chalk` - for colored terminal output
  - Optional: `diff` - for generating patch diffs

## Project Structure
```
todo-scanner/
├── src/
│   ├── index.ts          # Main entry point
│   ├── scanner.ts        # Core scanning logic
│   ├── analyzer.ts       # Context analysis & patch generation
│   ├── formatter.ts      # Output formatting (markdown, patches)
│   └── types.ts          # TypeScript type definitions
├── tests/
│   ├── test-project/     # Sample codebase with TODOs for testing
│   └── scanner.test.ts   # Unit tests
├── package.json
├── tsconfig.json
└── README.md
```

## Implementation Plan

### Phase 1: Basic Scanner (MVP - ~2-3 hours)
**Goal**: Find all TODO/FIXME comments in a codebase

1. **Setup Project**
   - Initialize npm project with TypeScript
   - Create basic folder structure
   - Set up tsconfig.json

2. **Build File Finder**
   - Accept target directory as CLI argument
   - Use glob to find common code files (.ts, .js, .tsx, .jsx, .py, etc.)
   - Filter out node_modules, .git, dist, build folders

3. **Build Comment Parser**
   - Read each file
   - Use regex to find TODO/FIXME comments:
     - `// TODO: ...`
     - `# TODO: ...`
     - `/* TODO: ... */`
     - `// FIXME: ...`
     - etc.
   - Extract: comment text, file path, line number

4. **Output Basic Report**
   - Print found TODOs/FIXMEs to console
   - Format: `[file:line] TODO: message`

### Phase 2: Context Analysis (~2-3 hours)
**Goal**: Understand code context around each TODO/FIXME

1. **Extract Context**
   - Read surrounding code (e.g., 10 lines before/after)
   - Identify function/class context
   - Detect code patterns (missing imports, incomplete functions, etc.)

2. **Categorize TODOs**
   - Simple heuristics:
     - Missing implementation → suggest function stub
     - Missing import → suggest import statement
     - Error handling → suggest try-catch
     - Performance → suggest optimization
     - Refactoring → suggest improved structure

### Phase 3: Patch Generation (~3-4 hours)
**Goal**: Generate suggested code fixes

1. **Simple Rule-Based Patches**
   - For "missing import" → detect usage, suggest import
   - For "add error handling" → wrap in try-catch
   - For "optimize" → suggest alternative approach

2. **LLM Integration (Optional - if API available)**
   - Use Cursor SDK or OpenAI API to generate smarter patches
   - Pass context + TODO message to LLM
   - Parse LLM response into code diff

3. **Generate Patch Files**
   - Create unified diff format
   - Save to `.patches/` folder
   - Each patch named: `{file}-{line}.patch`

### Phase 4: Output & UI (~2-3 hours)
**Goal**: Make results usable

1. **Markdown Report**
   - Generate `TODO_REPORT.md` with:
     - Summary statistics
     - List of all TODOs with context
     - Suggested patches (inline or linked)

2. **CLI Options**
   - `--output <format>` - markdown, json, patch
   - `--apply` - automatically apply patches (with confirmation)
   - `--interactive` - review each patch before applying

3. **Simple Web UI (Stretch)**
   - Generate HTML report
   - Click to view/apply patches

## Testing Strategy

### 1. Create Test Project
Create a sample codebase with various TODOs:
```typescript
// test-project/src/utils.ts
export function calculateTotal(items: number[]) {
  // TODO: Add validation for empty arrays
  return items.reduce((sum, item) => sum + item, 0);
}

// test-project/src/api.ts
import { fetch } from 'node-fetch'; // FIXME: Use correct import

export async function getData() {
  // TODO: Add error handling
  const response = await fetch('/api/data');
  return response.json();
}
```

### 2. Unit Tests
- Test regex patterns match various comment styles
- Test file filtering (excludes node_modules, etc.)
- Test context extraction
- Test patch generation for simple cases

### 3. Integration Tests
- Run scanner on test-project
- Verify all TODOs found
- Verify patches generated correctly
- Test applying patches

### 4. Manual Testing
- Run on your own projects
- Test on different languages (TypeScript, Python, JavaScript)
- Verify performance on larger codebases

## How to Run

### Development Setup
```bash
# 1. Initialize project
npm init -y
npm install -D typescript @types/node tsx
npm install glob fast-glob

# 2. Create tsconfig.json
# (I'll provide this)

# 3. Build basic scanner
# (I'll provide starter code)

# 4. Run during development
npx tsx src/index.ts ./path/to/codebase

# 5. Build for production
npm run build
npm start ./path/to/codebase
```

### Usage Examples
```bash
# Basic scan
node dist/index.js ./my-project

# Generate markdown report
node dist/index.js ./my-project --output markdown

# Generate patches
node dist/index.js ./my-project --output patch

# Interactive mode
node dist/index.js ./my-project --interactive

# Apply patches automatically (with confirmation)
node dist/index.js ./my-project --apply
```

## Success Criteria
- ✅ Finds all TODO/FIXME comments in a codebase
- ✅ Extracts meaningful context around each comment
- ✅ Generates at least 3-5 different types of patches
- ✅ Outputs usable reports (markdown/patches)
- ✅ Can run on real projects without errors
- ✅ Handles edge cases (nested comments, multi-line TODOs)

## Next Steps
1. I'll create the initial project structure
2. Implement Phase 1 (basic scanner)
3. Test it on a sample project
4. Iterate based on results

Would you like me to start implementing Phase 1 now?

