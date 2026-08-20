# Antigravity Project Instructions: Obsidian Vault Integration

## 1. Context & Documentation Ingestion
- Always inspect the `/docs` directory (especially [[Index]], [[Architecture]], and [[Tasks]]) to establish context before designing or implementing solutions.
- Adhere strictly to the design patterns, schemas, and configurations outlined in `/docs`.

## 2. Automatic Documentation Sync on Code Changes
Whenever you modify, add, or delete project files:
- **Version Numbering:** Every time any change is made to the codebase, bump the project version to a proper semantic version number across `package.json`, UI badges (`src/views/HomeView.vue`), and relevant documentation.
- **Task Tracking ([[Tasks]]):** Check off completed items (`- [x]`) and add any necessary follow-up tasks under the appropriate section.
- **System Architecture ([[Architecture]]):** Update data flows, component relationships, endpoints, or network layouts impacted by the change.
- **Module Docs ([[Modules]] / `/docs/modules/`):** If a new function, API route, or component is introduced, create or update its corresponding note.

## 3. Obsidian Formatting Standards
- Every markdown note in `/docs/` must start with standard YAML frontmatter (`tags`, `status`, `last_updated`).
- Use `[[Wikilinks]]` to interlink related components, configs, and guides so the Obsidian Graph View remains connected.
- Keep all documentation clear, concise, and structured with standard markdown headings and code blocks.
