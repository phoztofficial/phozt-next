# Codex Rules For The Next Public Site

1. Read `../.codex/PROJECT_CONTEXT.md` before making code changes.
2. Keep `../.codex/PROJECT_CONTEXT.md` current. Update it whenever code changes affect routes, APIs, data flow, SEO, forms, shared components, storage keys, build behavior, or important conventions.
3. Check `git status --short` before and after edits, and never revert user changes unless the user explicitly asks.
4. Prefer existing Phozt patterns before adding new abstractions.
5. For SEO-sensitive pages, update both the rendered page behavior and `generateMetadata`.
6. For lead/OTP changes, inspect all duplicated lead form implementations before finishing.
