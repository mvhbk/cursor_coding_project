# Hackathon Idea: Auto-updating PDF Intelligence Sheet

## Problem
Literature piles up across nested folders; manually tracking what’s inside each PDF, where it lives, and how it maps to topics is tedious. We want a reproducible pipeline that watches a base directory of PDFs, extracts structured metadata, classifies papers by topic, and updates a central spreadsheet (Excel/Google Sheets) so the library stays queryable and browsable with minimal friction.

## Vision
“Drop PDFs, get insights.” Any time new PDFs land in the watched folders, a job extracts title/authors/year/DOI/venue, infers tags from folder paths, classifies topical themes, captures snippets/abstracts, and refreshes a living sheet. Bonus: links back to the file path (local) or cloud URL, deduplication, and alerts for new additions.

## Core Features
- **Folder-aware tagging**: derive tags from directory names (e.g., `filovirus/spillover/behavior`) and include them as columns.
- **Metadata extraction**:
  - Fast path: PDF metadata + first-page parsing for title/authors/year/DOI.
  - Rich path: optional GROBID service for high-fidelity structured metadata.
- **Content snippets**: grab first ~150–250 words for quick triage.
- **Topic classification**:
  - Lightweight: keyword/regex-based tagging per domain taxonomy.
  - Heavier: optional local ML classifier (e.g., scikit-learn or transformers with offline models) to assign multi-label topics.
- **Deduplication**: hash-based duplicate detection; flag near-duplicates via title/DOI similarity.
- **Sheet output**:
  - Local Excel (`summary.xlsx`) and/or Google Sheet sync (via service account).
  - Columns: filename, relative path, tags (from folders), title, authors, year, DOI, venue, snippet, topics, hash, added_on.
- **Incremental updates**: only process new/changed PDFs; cache hashes to skip rework.
- **Observability**: log summary of added/updated/skipped; optional notifications (email/Slack) on new items.

## Optional Enhancements
- **Reference linking**: if DOI present, fetch citation string (Crossref/Unpaywall) and store.
- **Abstract priority**: prefer embedded abstract if found; fallback to first page snippet.
- **Quality flags**: mark low-confidence parses (missing title/DOI) for manual review.
- **Interactive view**: lightweight web UI or Quarto dashboard reading the same sheet/CSV for filtering and search.
- **Zotero bridge**: export to `.bib`/CSL JSON for direct use in R Markdown/Quarto; optional import of Zotero collections to enrich tags.

## Architecture Sketch
- **Watcher/cron**: periodic job scans base directory for PDFs and hashes them.
- **Extractor**: Python module; fast path with `pikepdf` + `pdfplumber`/`pymupdf`; rich path via GROBID (Docker) when available.
- **Classifier**: pluggable; keyword rules + optional ML model (local, no external API).
- **Store**: writes `summary.xlsx` and/or updates Google Sheet; caches hashes/metadata locally (e.g., SQLite/JSON) for incremental runs.
- **Config**: YAML/ENV for base path, tag rules, topic taxonomy, output target, and GSheets credentials (service account).

## MVP Plan (Day 1)
1) CLI: `python catalog_pdfs.py --base /path/to/pdfs --excel summary.xlsx`.
2) Extract filename, relative path, folder tags, title/authors/year/DOI (best-effort), snippet, hash.
3) Write/update Excel; skip unchanged files via hash cache.

## Stretch Goals (Day 2–3)
1) Add GROBID mode for high-fidelity metadata.
2) Topic tagging via keyword rules + optional ML.
3) Google Sheets sync with service account.
4) Deduplication reporting + notifications.

## Success Criteria
- New PDFs appear in the sheet within a scheduled interval.
- ≥80% of items have non-empty title/authors/year; DOI filled when present.
- No duplicate rows for identical files; clear flags for low-confidence entries.
- Config-driven, minimal manual steps after setup.

