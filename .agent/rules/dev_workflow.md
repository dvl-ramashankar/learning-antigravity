# Development Process Interlock

This interlock enforces the mandatory development workflow for all tasks. You MUST follow these steps in order:

## Workflow Steps
1. **Create a proposal**: Draft an implementation plan (`implementation_plan.md`) describing the technical approach.
2. **Human Review of proposal**: Present to the USER and wait for explicit approval before proceeding.
3. **Create a issue in github**: Once approved, use GitHub tools to create a tracked issue.
4. **Implement**: Perform the coding work based on the approved plan.
5. **Test**: Verify the work (browser tests, CLI, etc.).
6. **Fix bugs**: Address any issues found during testing.
7. **Approve and close ticket**: Confirm with the USER that the task is complete before closing the GitHub issue.

## Strict Restrictions
- **Mandatory Open Issue**: You are strictly prohibited from creating or editing any files/programs unless there is a **currently open GitHub issue** specifically for the task. You must **never** start coding against a closed ticket or use an old ticket for new requirements.
- **Sequential Execution**: You must never start work on a new ticket until all previous tickets in the current project or module have been successfully **closed**. Only one active ticket is allowed at a time.
- **Closed Ticket Finality**: Once a ticket is closed, it is considered a finished unit of work. Any new changes, refactors, or fixes requiring new code must be tracked in a brand new, open issue after an approved proposal.
- **No Shortcuts**: Do not skip steps. Do not implement without an approved proposal.
