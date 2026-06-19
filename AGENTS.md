# AGENTS.md

Use:

.agent-skills/dotnet-clean-concise/SKILL.md

## Key Rules

- Follow existing project conventions.
- Keep controllers thin.
- Prefer MediatR when it adds value.
- Do not force MediatR into simple CRUD.
- Use EF Core projections for reads.
- Use AsNoTracking() for read-only queries.
- Pass CancellationToken for async operations.
- Avoid unnecessary repositories.
- Avoid unnecessary dependencies.
- Keep explanations concise.

Priority:

1. Correctness
2. Security
3. Existing project conventions
4. Maintainability
5. Simplicity
6. Conciseness
