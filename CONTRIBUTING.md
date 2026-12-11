# Development Workflow

## Project Management

Jira serves as the primary source of development tasks, sprint planning, and acceptance criteria.

## Branching Strategy

The main branch represents the stable version of the application.

Development should occur on short-lived branches associated with Jira issues.

### Branch Naming

- `feature/PO-123-description`
- `fix/PO-123-description`
- `chore/PO-123-description`
- `docs/PO-123-description`

### Commit Convention

Commits should reference the corresponding Jira issue.

Example: `PO-123: Implement inventory validation`

## Pull Requests

- Reference the corresponding Jira issue.
- Describe the changes introduced.
- Verify that acceptance criteria are satisfied.
- Complete relevant testing.
- Update documentation when necessary.
- Squash merge and delete completed feature branches.

## Security

Never commit credentials, API tokens, passwords, private keys, or environment secrets.

## Definition of Done

A development issue is considered complete when its acceptance criteria are satisfied, relevant tests pass, documentation is updated, and changes are merged into main.