---
order: 2
eyebrow: "02 · Enterprise sign-on"
title: "Prove it where failure is cheap."
caseTitle: "Rolling out an enterprise sign-on platform across 10 systems"
summary: "One sign-on across 10 internal and third-party systems, rolled out in planned phases from lowest risk to highest."
period: "2025 – 2027"
role: "Lead TPM for delivery"
diagram: risk
diagramCaption: "Lower-risk systems first. The revenue-critical system last."
---

## Context

Customers needed separate accounts across the company's content networks, accredited-education platform, event registration and partner platforms. The goal was one identity across all of them.

## The problem

Ten internal and third-party systems, including the platform that runs every event registration. A failed cutover there would hit revenue directly.

## What I did

- Structured a three-phase rollout: the core identity module, then the company's own products, then external vendor platforms.
- Validated in production on newer, lower-traffic products first, launching a community platform for early-career cardiologists as the first commercial product on the new sign-on, timed to its release.
- Held event registration for last, and required Google sign-in, email one-time codes and SMS one-time codes before its cutover.
- Extended the platform to an acquired company, connecting its learning, community and AI platforms so one sign-in provisions accounts across all three.
- Defined the next phase: identity resolution that detects long-time customers with duplicate accounts and invites them to merge.

## The decision that mattered

Sequencing by business risk rather than technical convenience. Proving the system where failure was cheap built the confidence to touch the revenue-critical platform.

## Outcome

Built in-house with AI-assisted development, alongside revenue work. The core module and first product releases are live; full rollout is planned for February 2027.

## What I'd do again

Put the riskiest system last, and make its cutover conditions explicit up front.
