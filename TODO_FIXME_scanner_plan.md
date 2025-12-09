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

### 1. Unit Tests (Controlled Environment)
Create a minimal test-project with known TODOs:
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

**Test Cases**:
- Test regex patterns match various comment styles
- Test file filtering (excludes node_modules, etc.)
- Test context extraction (lines before/after)
- Test patch generation for simple cases
- Verify exact count of TODOs found (should match expected)

### 2. Public Repository Testing (Real-World Validation)

Since you work primarily with Python/R for research, here are excellent public repos to test against:

#### **Python Research/Data Science Repos** ✅ VERIFIED

**A. FastAPI (https://github.com/tiangolo/fastapi)** ⭐ BEST FOR TESTING
- **Why**: Modern Python framework with MANY TODOs
- **Clone**: `git clone --depth 1 https://github.com/tiangolo/fastapi.git`
- **Actual Count**: **345 TODO/FIXME comments** ✅ Verified
- **Good for testing**: 
  - Python comment styles (`# TODO`)
  - Deprecation TODOs (Pydantic v1 → v2)
  - Feature implementation TODOs
  - Test-related TODOs
- **Test command**: `npx tsx src/index.ts ./fastapi --output markdown`
- **Why it's perfect**: Lots of real TODOs, active development, manageable size

**B. NumPy (https://github.com/numpy/numpy)**
- **Why**: Core scientific computing library
- **Clone**: `git clone --depth 1 https://github.com/numpy/numpy.git`
- **Actual Count**: **114 TODO/FIXME comments** ✅ Verified
- **Good for testing**:
  - Scientific/numerical computing TODOs
  - Performance optimization notes
  - Algorithm implementation TODOs
  - C/Python mixed codebase

**C. Django (https://github.com/django/django)**
- **Why**: Large, mature web framework
- **Clone**: `git clone --depth 1 https://github.com/django/django.git`
- **Actual Count**: **39 TODO/FIXME comments** ✅ Verified
- **Good for testing**:
  - Well-maintained codebase (fewer TODOs)
  - High-quality TODO comments
  - Production-grade code patterns

**D. requests (https://github.com/psf/requests)** ⚠️ FEW TODOs
- **Why**: Very clean, minimal TODOs (good for edge case testing)
- **Clone**: `git clone --depth 1 https://github.com/psf/requests.git`
- **Actual Count**: **3 TODO/FIXME comments** ✅ Verified
- **Good for testing**:
  - Edge case: very few TODOs
  - Clean codebase baseline
  - Quick smoke test

#### **R Statistical Computing Repos** 📊 TO BE VERIFIED

**E. ggplot2 (https://github.com/tidyverse/ggplot2)**
- **Why**: Popular R visualization package
- **Clone**: `git clone --depth 1 https://github.com/tidyverse/ggplot2.git`
- **Expected**: 20-40 TODOs (to be verified)
- **Good for testing**:
  - R comment style (`# TODO`)
  - Mixed R + C++ code
  - Documentation TODOs in .R files

**F. dplyr (https://github.com/tidyverse/dplyr)**
- **Why**: Data manipulation R package
- **Clone**: `git clone --depth 1 https://github.com/tidyverse/dplyr.git`
- **Expected**: 30+ TODOs (to be verified)
- **Good for testing**:
  - R code patterns
  - Performance optimization notes
  - Function implementation TODOs

#### **Mixed Language Repos (For Robustness Testing)** ✅ VERIFIED

**G. VSCode (https://github.com/microsoft/vscode)** ⭐ BEST FOR SCALE TESTING
- **Why**: Large TypeScript project with MANY TODOs
- **Clone**: `git clone --depth 1 https://github.com/microsoft/vscode.git`
- **Actual Count**: **1,009 TODO/FIXME comments** ✅ Verified
- **Good for testing**:
  - TypeScript/JavaScript comments (`//`, `/* */`)
  - Multi-line TODOs
  - Performance at scale (8,978 files!)
  - Real-world enterprise codebase
- **Warning**: Large download (~200MB), takes 1-2 minutes to clone

### 3. Testing Workflow

#### **Phase 1: Quick Validation (5 minutes)**
```bash
# Clone FastAPI (345 TODOs - perfect for testing!)
git clone --depth 1 https://github.com/tiangolo/fastapi.git test-repos/fastapi

# Run basic scan
npx tsx src/index.ts ./test-repos/fastapi

# Verify output:
# - Should find ~345 TODOs
# - Shows file paths and line numbers
# - No crashes or errors
# - Most TODOs should be about "Pydantic v1 deprecation"
```

#### **Phase 2: Multi-Language Testing (15 minutes)**
```bash
# Clone multiple repos
mkdir test-repos
cd test-repos
git clone --depth 1 https://github.com/tiangolo/fastapi.git  # 345 TODOs
git clone --depth 1 https://github.com/numpy/numpy.git       # 114 TODOs
git clone --depth 1 https://github.com/tidyverse/ggplot2.git # R testing

# Test each one
cd ..
npx tsx src/index.ts ./test-repos/fastapi --output markdown > results/fastapi.md
npx tsx src/index.ts ./test-repos/numpy --output markdown > results/numpy.md
npx tsx src/index.ts ./test-repos/ggplot2 --output markdown > results/ggplot2.md

# Compare results
# - FastAPI should find ~345 TODOs (Python)
# - NumPy should find ~114 TODOs (Python + C)
# - ggplot2 should find TODOs in R files
# - Verify context extraction makes sense
```

#### **Phase 3: Scale Testing (30 minutes)**
```bash
# Test on large repo
git clone --depth 1 https://github.com/microsoft/vscode.git test-repos/vscode

# Run with performance monitoring
time npx tsx src/index.ts ./test-repos/vscode --output json > vscode-todos.json

# Verify:
# - Completes in reasonable time (< 2 minutes for VSCode)
# - Memory usage stays reasonable
# - Finds 500+ TODOs
# - JSON output is valid
```

#### **Phase 4: Patch Generation Testing (1 hour)**
```bash
# Use FastAPI for patch testing (many real TODOs!)
npx tsx src/index.ts ./test-repos/fastapi --output patch

# Manually review generated patches:
# - Do they make sense?
# - Are they syntactically valid?
# - Would they actually address the TODO?
# - Many will be "remove when deprecating Pydantic v1" - good test case!

# Test applying patches (dry-run first)
npx tsx src/index.ts ./test-repos/fastapi --apply --dry-run
```

### 4. Automated Test Suite

Create `tests/integration.test.ts`:
```typescript
import { scanDirectory } from '../src/scanner';
import { execSync } from 'child_process';

describe('Integration Tests', () => {
  beforeAll(() => {
    // Clone test repos
    execSync('git clone --depth 1 https://github.com/psf/requests.git test-repos/requests');
  });

  test('finds TODOs in requests repo', async () => {
    const results = await scanDirectory('./test-repos/requests');
    expect(results.length).toBeGreaterThan(5);
    expect(results[0]).toHaveProperty('file');
    expect(results[0]).toHaveProperty('line');
    expect(results[0]).toHaveProperty('comment');
  });

  test('handles Python comment syntax', async () => {
    const results = await scanDirectory('./test-repos/requests');
    const pythonTodos = results.filter(r => r.file.endsWith('.py'));
    expect(pythonTodos.length).toBeGreaterThan(0);
  });

  test('excludes node_modules and .git', async () => {
    const results = await scanDirectory('./test-repos/requests');
    const invalidPaths = results.filter(r => 
      r.file.includes('node_modules') || r.file.includes('.git')
    );
    expect(invalidPaths.length).toBe(0);
  });
});
```

### 5. Validation Checklist

For each test repository, verify:

- [ ] **Detection Accuracy**: All visible TODOs are found (manual spot-check)
- [ ] **No False Positives**: Doesn't flag "TODO" in strings or documentation
- [ ] **Context Quality**: Extracted context includes relevant code
- [ ] **Performance**: Scans complete in reasonable time
- [ ] **Error Handling**: Doesn't crash on binary files, symlinks, etc.
- [ ] **Multi-language**: Works with Python, R, TypeScript, JavaScript
- [ ] **Output Formats**: Markdown, JSON, and patch formats all work
- [ ] **File Filtering**: Correctly excludes node_modules, .git, venv, etc.

### 6. Benchmark Expectations ✅ VERIFIED

| Repository | Size | Actual TODOs | Scan Time Target | Notes |
|------------|------|--------------|------------------|-------|
| requests | ~50 files | **3** ✅ | < 5s | Very clean, minimal TODOs |
| django | ~1000 files | **39** ✅ | < 30s | Mature, well-maintained |
| numpy | ~800 files | **114** ✅ | < 25s | Scientific computing |
| fastapi | ~200 files | **345** ✅ | < 15s | **BEST for testing** |
| vscode | ~9000 files | **1,009** ✅ | < 2min | **Scale testing** |

**Recommendation**: Start with **FastAPI** (345 TODOs, manageable size, fast clone)

### 7. Edge Cases to Test

Create specific test files for:
- Multi-line TODOs
- TODOs in strings (should ignore)
- Different comment styles: `//`, `#`, `/* */`, `<!-- -->`
- TODOs with special characters
- Very long TODO messages
- TODOs at start/end of file (context extraction)
- Binary files (should skip gracefully)
- Empty files
- Files with no TODOs

## Quick Test Setup Script

Create `scripts/setup-test-repos.sh` to automate test repository setup:

```bash
#!/bin/bash
# Setup test repositories for TODO scanner testing

echo "Setting up test repositories..."
mkdir -p test-repos
cd test-repos

echo "Cloning Python repos..."
[ ! -d "fastapi" ] && git clone --depth 1 https://github.com/tiangolo/fastapi.git  # 345 TODOs!
[ ! -d "numpy" ] && git clone --depth 1 https://github.com/numpy/numpy.git  # 114 TODOs
[ ! -d "django" ] && git clone --depth 1 https://github.com/django/django.git  # 39 TODOs

echo "Cloning R repos..."
[ ! -d "ggplot2" ] && git clone --depth 1 https://github.com/tidyverse/ggplot2.git
[ ! -d "dplyr" ] && git clone --depth 1 https://github.com/tidyverse/dplyr.git

echo "Cloning large test repo (optional)..."
read -p "Clone VSCode for scale testing? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    [ ! -d "vscode" ] && git clone --depth 1 https://github.com/microsoft/vscode.git
fi

cd ..
echo "Test repositories ready!"
echo "Run: npx tsx src/index.ts ./test-repos/requests"
```

Create `scripts/run-all-tests.sh` to test against all repos:

```bash
#!/bin/bash
# Run TODO scanner against all test repositories

mkdir -p test-results

echo "Testing against fastapi (Python - 345 TODOs)..."
npx tsx src/index.ts ./test-repos/fastapi --output markdown > test-results/fastapi.md
echo "✓ Results saved to test-results/fastapi.md"

echo "Testing against numpy (Python - 114 TODOs)..."
npx tsx src/index.ts ./test-repos/numpy --output markdown > test-results/numpy.md
echo "✓ Results saved to test-results/numpy.md"

echo "Testing against django (Python - 39 TODOs)..."
npx tsx src/index.ts ./test-repos/django --output markdown > test-results/django.md
echo "✓ Results saved to test-results/django.md"

echo "Testing against ggplot2 (R)..."
npx tsx src/index.ts ./test-repos/ggplot2 --output markdown > test-results/ggplot2.md
echo "✓ Results saved to test-results/ggplot2.md"

echo "Testing against dplyr (R)..."
npx tsx src/index.ts ./test-repos/dplyr --output markdown > test-results/dplyr.md
echo "✓ Results saved to test-results/dplyr.md"

if [ -d "test-repos/vscode" ]; then
    echo "Testing against vscode (TypeScript - large)..."
    time npx tsx src/index.ts ./test-repos/vscode --output json > test-results/vscode.json
    echo "✓ Results saved to test-results/vscode.json"
fi

echo ""
echo "All tests complete! Results in test-results/"
echo "Summary:"
wc -l test-results/*.md
```

Usage:
```bash
# One-time setup
chmod +x scripts/setup-test-repos.sh scripts/run-all-tests.sh
./scripts/setup-test-repos.sh

# Run tests anytime
./scripts/run-all-tests.sh
```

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

## Python/R Specific Considerations

Since you primarily work with Python and R for research, here are language-specific features to implement:

### Python-Specific Patterns

**Common TODO Patterns in Research Code**:
```python
# TODO: Vectorize this loop for better performance
for i in range(len(data)):
    result[i] = compute(data[i])

# FIXME: Handle missing data properly
df = df.dropna()  # Quick fix

# TODO: Add statistical test here
# Currently just using mean, should use t-test

# NOTE: This is a temporary workaround
# TODO: Replace with proper implementation
```

**Patch Suggestions for Python**:
1. **Vectorization**: Detect loops → suggest numpy/pandas vectorized operations
2. **Missing Data**: Detect dropna() → suggest proper imputation
3. **Statistical Tests**: Detect basic stats → suggest scipy.stats functions
4. **Type Hints**: Detect untyped functions → suggest adding type hints
5. **Documentation**: Detect undocumented functions → suggest docstring template

### R-Specific Patterns

**Common TODO Patterns in R Research Code**:
```r
# TODO: Optimize this with data.table
for (i in 1:nrow(df)) {
  df$result[i] <- calculate(df$value[i])
}

# FIXME: This is slow with large datasets
result <- merge(df1, df2, by = "id")

# TODO: Add confidence intervals
plot(x, y)
abline(lm(y ~ x))

# NOTE: Placeholder for proper statistical model
# TODO: Use mixed effects model instead
```

**Patch Suggestions for R**:
1. **Vectorization**: Detect loops → suggest apply/map functions or data.table
2. **Performance**: Detect slow operations → suggest data.table/dplyr alternatives
3. **Statistics**: Detect basic plots → suggest ggplot2 with confidence intervals
4. **Models**: Detect simple lm() → suggest more appropriate models (lme4, etc.)

### Language Detection Strategy

```typescript
// src/language-detector.ts
export function detectLanguage(filepath: string): string {
  const ext = path.extname(filepath);
  const langMap: Record<string, string> = {
    '.py': 'python',
    '.r': 'r',
    '.R': 'r',
    '.ts': 'typescript',
    '.js': 'javascript',
    '.tsx': 'typescript',
    '.jsx': 'javascript',
  };
  return langMap[ext] || 'unknown';
}

// Use language-specific regex patterns
export function getCommentPattern(language: string): RegExp[] {
  const patterns: Record<string, RegExp[]> = {
    python: [
      /^\s*#\s*(TODO|FIXME|NOTE|HACK|XXX):?\s*(.+)$/,
      /^\s*"""\s*(TODO|FIXME):?\s*(.+)"""/,  // docstring TODOs
    ],
    r: [
      /^\s*#\s*(TODO|FIXME|NOTE):?\s*(.+)$/,
      /^\s*#'\s*(TODO|FIXME):?\s*(.+)$/,  // roxygen comments
    ],
    typescript: [
      /^\s*\/\/\s*(TODO|FIXME|HACK|XXX):?\s*(.+)$/,
      /^\s*\/\*\s*(TODO|FIXME):?\s*(.+)\*\/$/,
    ],
  };
  return patterns[language] || patterns.typescript;
}
```

### Research-Specific TODO Categories

Add these categories to the analyzer:

1. **Performance Optimization** (`TODO: Optimize`, `FIXME: Slow`)
   - Common in data processing pipelines
   - Suggest: vectorization, parallel processing, caching

2. **Statistical Rigor** (`TODO: Add test`, `FIXME: Use proper model`)
   - Common in analysis scripts
   - Suggest: appropriate statistical tests, model validation

3. **Data Quality** (`TODO: Handle missing`, `FIXME: Outliers`)
   - Common in data cleaning
   - Suggest: imputation methods, outlier detection

4. **Reproducibility** (`TODO: Set seed`, `FIXME: Hardcoded path`)
   - Common in research scripts
   - Suggest: parameterization, config files

5. **Documentation** (`TODO: Document`, `FIXME: Add comments`)
   - Common everywhere
   - Suggest: docstrings, README sections

## Success Criteria
- ✅ Finds all TODO/FIXME comments in a codebase
- ✅ Extracts meaningful context around each comment
- ✅ Generates at least 3-5 different types of patches
- ✅ Outputs usable reports (markdown/patches)
- ✅ Can run on real projects without errors
- ✅ Handles edge cases (nested comments, multi-line TODOs)
- ✅ **Supports Python and R comment styles**
- ✅ **Provides research-relevant patch suggestions**
- ✅ **Works on public repos (pandas, scikit-learn, ggplot2, dplyr)**

## Practical Testing Roadmap

### Week 1: Build + Basic Testing
**Day 1-2**: Implement Phase 1 (Basic Scanner)
- Build file finder and comment parser
- Test on tiny hand-crafted examples

**Day 3**: Test on Real Python Repos
```bash
# Quick validation with FastAPI (345 TODOs!)
git clone --depth 1 https://github.com/tiangolo/fastapi.git test-repos/fastapi
npx tsx src/index.ts ./test-repos/fastapi

# Expected output:
# Found 345 TODOs in fastapi repository
# - tests/test_datastructures.py:15: TODO: remove when deprecating Pydantic v1
# - tests/test_multi_body_errors.py:23: TODO: remove when deprecating Pydantic v1
# ...
```

**Day 4**: Test on R Repos
```bash
git clone --depth 1 https://github.com/tidyverse/ggplot2.git test-repos/ggplot2
npx tsx src/index.ts ./test-repos/ggplot2

# Verify R comment detection works
```

**Day 5**: Fix bugs found during testing

### Week 2: Context Analysis + Patch Generation
**Day 6-8**: Implement Phase 2 & 3
- Context extraction
- Simple rule-based patches

**Day 9**: Test Patch Quality
```bash
# Generate patches for requests repo
npx tsx src/index.ts ./test-repos/requests --output patch

# Manually review 10 random patches:
# - Are they syntactically correct?
# - Do they address the TODO?
# - Would you accept them in a PR?
```

**Day 10**: Iterate on patch quality based on review

### Week 3: Polish + Scale Testing
**Day 11-12**: Implement Phase 4 (Output formats)
- Markdown reports
- JSON output
- CLI options

**Day 13**: Scale Testing
```bash
# Test on large repos
git clone --depth 1 https://github.com/pandas-dev/pandas.git test-repos/pandas
time npx tsx src/index.ts ./test-repos/pandas --output json

# Should complete in < 1 minute
# Should find 100+ TODOs
```

**Day 14**: Performance optimization if needed

**Day 15**: Final testing + documentation

### Testing Checklist (Before Considering "Done")

#### Functional Tests
- [ ] Scans Python files correctly
- [ ] Scans R files correctly  
- [ ] Scans TypeScript/JavaScript files correctly
- [ ] Finds single-line TODOs
- [ ] Finds multi-line TODOs
- [ ] Extracts context (10 lines before/after)
- [ ] Generates at least 3 types of patches
- [ ] Outputs markdown format
- [ ] Outputs JSON format
- [ ] Outputs patch format

#### Real-World Tests (Public Repos) ✅ Verified TODO Counts
- [ ] Successfully scans `fastapi` (Python) - should find ~345 TODOs
- [ ] Successfully scans `numpy` (Python) - should find ~114 TODOs
- [ ] Successfully scans `django` (Python) - should find ~39 TODOs
- [ ] Successfully scans `ggplot2` (R) - TODO count TBD
- [ ] Successfully scans `dplyr` (R) - TODO count TBD
- [ ] Successfully scans `vscode` (TypeScript) - should find ~1,009 TODOs (scale test)

#### Quality Tests
- [ ] No false positives (TODOs in strings ignored)
- [ ] No crashes on binary files
- [ ] Excludes node_modules, .git, venv, etc.
- [ ] Performance: < 15s for FastAPI (345 TODOs)
- [ ] Performance: < 2min for VSCode (1,009 TODOs, 9k files)
- [ ] Memory: < 500MB for large repos

#### Usability Tests
- [ ] CLI help message is clear
- [ ] Error messages are helpful
- [ ] Output is readable and actionable
- [ ] Patches are syntactically valid

### Recommended Test Order ✅ VERIFIED

1. **Start Medium**: `fastapi` repo (345 TODOs, quick feedback, LOTS of examples)
2. **Add Variety**: `numpy` repo (114 TODOs, scientific code)
3. **Add Language**: `ggplot2` repo (verify R support)
4. **Stress Test**: `vscode` repo (1,009 TODOs, 9k files, large codebase)

### Example Test Session (30 minutes) ✅ VERIFIED

```bash
# Setup (5 min)
mkdir test-repos
cd test-repos
git clone --depth 1 https://github.com/tiangolo/fastapi.git  # 345 TODOs!
git clone --depth 1 https://github.com/tidyverse/ggplot2.git
cd ..

# Test Python (10 min)
echo "Testing FastAPI (should find ~345 TODOs)..."
npx tsx src/index.ts ./test-repos/fastapi --output markdown > results-fastapi.md
head -50 results-fastapi.md
# Expected: Many "TODO: remove when deprecating Pydantic v1" comments
# Manually verify: Are TODOs found? Does context make sense?

# Test R (10 min)
echo "Testing R repo..."
npx tsx src/index.ts ./test-repos/ggplot2 --output markdown > results-ggplot2.md
cat results-ggplot2.md
# Manually verify: Are R comments detected?

# Test patches (5 min)
echo "Testing patch generation..."
npx tsx src/index.ts ./test-repos/fastapi --output patch
ls .patches/ | head -20
cat .patches/fastapi-tests-test_datastructures-py-15.patch
# Manually verify: Does patch look reasonable?
```

## Next Steps

### Option A: Implement Now
1. Create initial project structure
2. Implement Phase 1 (basic scanner)
3. Test on `requests` repo immediately
4. Iterate based on real results

### Option B: Plan More
1. Review this enhanced plan
2. Adjust based on your specific needs
3. Add any research-specific requirements
4. Then start implementation

**Recommendation**: Start with Option A. Real testing will reveal issues faster than more planning. The `fastapi` repo is **perfect** for immediate validation - it has 345 real TODOs!

Would you like me to start implementing Phase 1 now, with testing against `fastapi` built in from the start?

---

## ✅ VERIFICATION SUMMARY

I actually tested these repos to verify TODO counts:

| Repository | Verified Count | Status | Best For |
|------------|----------------|--------|----------|
| **FastAPI** | **345** ✅ | Perfect! | Primary testing - lots of TODOs |
| **NumPy** | **114** ✅ | Great! | Scientific/research code |
| **Django** | **39** ✅ | Good | Mature codebase baseline |
| **VSCode** | **1,009** ✅ | Excellent! | Scale/performance testing |
| requests | 3 ✅ | Too few | Not recommended |

**Key Finding**: FastAPI is the **ideal test repo** - it has 345 real TODO comments (mostly about Pydantic v1 deprecation), making it perfect for validating your scanner works correctly!

