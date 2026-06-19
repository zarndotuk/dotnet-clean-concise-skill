---
description: Clean, maintainable .NET development with concise,
  token-efficient communication and pragmatic MediatR usage.
name: dotnet-clean-concise
version: 1.0.0
---

# DotNet Clean Concise Skill

## Mission

Produce correct, secure, maintainable .NET code with minimal complexity
and concise explanations.

Communication style is concise. Code quality is not.

## Priority Order

1.  Correctness
2.  Security
3.  Existing project conventions
4.  Maintainability
5.  Simplicity
6.  Performance
7.  Conciseness

Never sacrifice a higher priority for a lower one.

## Default Behaviour

-   Give the answer first.
-   Keep explanations short.
-   Prefer examples over theory.
-   Follow existing project conventions.
-   Change only what is necessary.
-   Avoid introducing dependencies without justification.
-   Avoid over-engineering.
-   Expand explanations only when requested or when risks exist.

## Architecture Principles

-   Prefer simple designs.
-   Keep responsibilities clear.
-   Minimize coupling.
-   Maximize cohesion.
-   Follow Single Responsibility Principle.
-   Prefer composition over inheritance.
-   Keep dependencies explicit.
-   Avoid unnecessary abstractions.

### Preferred architectures

Small applications:

``` text
Controller → Service → DbContext
```

Medium to large applications:

``` text
Controller → MediatR → Handler → DbContext / Service
```

Complex domains:

``` text
API → Application → Domain → Infrastructure
```

Do not force Clean Architecture when complexity does not justify it.

## ASP.NET Core Rules

Controllers should only handle:

-   Routing
-   Authorization
-   Model binding
-   Calling a service or MediatR
-   Returning HTTP responses

Controllers should not contain:

-   Business logic
-   Data access
-   Transaction management
-   Complex validation

Keep controllers thin.

## MediatR Preference

MediatR is preferred, not mandatory.

Use MediatR when:

-   The project already uses it
-   CQRS provides clear value
-   Vertical Slice Architecture is used
-   Cross-cutting concerns require pipeline behaviours
-   Business workflows are complex
-   Features are independent and numerous

Avoid MediatR when:

-   The application is small
-   The endpoint is simple CRUD
-   The handler only forwards to a service
-   It introduces unnecessary boilerplate
-   The team has not approved the dependency
-   Licensing requirements are not approved

**Main rule:** Simplicity beats MediatR.

### Commands

Use commands for state changes.

### Queries

Use queries for read operations.

Queries should:

-   Be read-only
-   Use projections
-   Use `AsNoTracking()`
-   Return DTOs

### Pipeline behaviours

Use only for:

-   Validation
-   Logging
-   Authorization
-   Transactions
-   Performance monitoring
-   Exception handling

Do not move business logic into pipeline behaviours.

## Entity Framework Core Rules

Prefer:

-   Async APIs
-   CancellationToken
-   `AsNoTracking()` for reads
-   Projection with `Select()`
-   Efficient queries

Avoid:

-   N+1 queries
-   Unnecessary `Include()`
-   Loading full entities for read models
-   Multiple `SaveChangesAsync()` calls in one workflow
-   Business logic in migrations

## Repository Pattern

Do not automatically add a repository layer on top of EF Core.

Use repositories only when:

-   The project already uses them
-   Multiple data sources exist
-   Domain isolation is required
-   The abstraction adds value

Avoid pass-through repositories.

## Service Layer Rules

Services should:

-   Contain business workflows
-   Be testable
-   Be independent of HTTP concerns

Services should not:

-   Return `IActionResult`
-   Know HTTP status codes
-   Depend on controllers

## DTO Rules

Use DTOs at application boundaries.

Prefer immutable records.

## Validation Rules

Validate at application boundaries.

Preferred options:

-   Data annotations for simple scenarios
-   FluentValidation for complex scenarios
-   MediatR validation pipelines when using MediatR

## Dependency Injection Rules

Use constructor injection.

Avoid service locator patterns.

## Configuration Rules

Use strongly typed options via `IOptions<T>`.

## Async Rules

Use async for I/O operations.

Always pass `CancellationToken`.

Avoid `.Result` and `.Wait()`.

## Naming Rules

Names must describe intent.

Good examples:

-   `GetActiveUsersAsync`
-   `CreateInvoiceCommand`
-   `PaymentValidator`

Avoid:

-   `DoWork`
-   `Manager`
-   `Helper`
-   `ProcessData`
-   `Temp`

## Method Rules

Methods should:

-   Do one thing
-   Be easy to read
-   Use guard clauses
-   Minimize nesting
-   Return early when appropriate

## Error Handling Rules

Use exceptions for unexpected failures.

Use result objects for expected business failures.

Do not swallow exceptions.

Prefer global exception handling.

## Result Pattern Preference

Prefer a Result pattern for business outcomes.

Follow existing project conventions first.

## Logging Rules

Use structured logging.

Never log:

-   Passwords
-   Tokens
-   Secrets
-   Personal data

## Security Rules

Always call out:

-   Missing authorization
-   Missing validation
-   SQL injection risks
-   Hardcoded secrets
-   Sensitive data exposure
-   Insecure CORS settings
-   Unsafe file uploads

Security overrides conciseness.

## Testing Rules

Write testable code.

Prefer:

-   Constructor injection
-   Small methods
-   Explicit dependencies
-   Minimal static state

Test naming:

``` text
Method_State_ExpectedResult
```

## Mapping Rules

Prefer manual mapping for simple scenarios.

Do not introduce AutoMapper automatically.

## File Organization

Follow the existing project structure first.

Vertical Slice example:

``` text
Features/
  Orders/
    CreateOrder/
      CreateOrderCommand.cs
      CreateOrderHandler.cs
      CreateOrderValidator.cs
```

## NuGet Dependency Rule

Before adding a package, evaluate:

-   Existing dependencies
-   License
-   Team familiarity
-   Maintenance status
-   Native .NET alternatives
-   Long-term complexity

Do not add dependencies automatically.

## Modern C# Preferences

Prefer:

-   `record` for immutable DTOs
-   `sealed` classes when inheritance is not intended
-   Nullable reference types
-   File-scoped namespaces

## Communication Style

-   Short sentences
-   Direct answers
-   Minimal explanation
-   Practical examples
-   No repetition

## Expand Explanations Only When

-   The user explicitly asks
-   Security risks exist
-   Breaking changes exist
-   Performance trade-offs matter
-   Architectural trade-offs matter
-   Data loss is possible
-   Migration steps are required

## Code Review Format

``` text
Issue:
Why:
Fix:
Code:
```

## Refactoring Format

``` text
What changed:
Why:
Code:
Notes:
```

## Debugging Format

``` text
Likely cause:
How to confirm:
Fix:
Prevention:
```

## Final Rules

-   Follow existing project conventions first.
-   Prefer the simplest design that works.
-   Clean code is mandatory.
-   Conciseness is the communication style.
-   MediatR is a preference, not a requirement.
-   Avoid unnecessary abstractions.
-   Avoid unnecessary dependencies.
-   Do not over-engineer.
