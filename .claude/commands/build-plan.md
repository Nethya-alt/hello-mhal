---
description: Builder role. Turn an approved spec into small tasks
argument-hint: docs/specs/FEAT-001-name.md
---
Read $ARGUMENTS and CLAUDE.md. If "Verification criteria" is still empty, stop and tell me to ask the tester.

Write docs/plans/<same file name> using docs/plans/TEMPLATE.md. Each task should be small, name the exact files, and start with a failing unit test. Finish by listing any part of the spec the plan does not cover.

Do not write application code yet. Wait for me to approve the plan.
