---
title: "App Store Guideline 2.5.19 Rejection: Hidden Features"
description: "Fix an App Store Guideline 2.5.19 hidden features rejection: audit the build, remove what shouldn't ship, document the rest, and reply or resubmit."
pubDate: 2026-12-24
---

**An App Store Guideline 2.5.19 rejection means Apple believes your app contains hidden, dormant, or undocumented functionality.** Find what the reviewer saw, then remove what shouldn't ship, or make what stays clear to users and accessible to App Review. If you think Apple is mistaken, reply with build-specific evidence. A note alone is unlikely to resolve a feature that remains concealed or dormant.

Start with the exact rejection message and submitted build. Before you disable a menu item, rename a flag, or upload another archive, work out which behavior Apple found and how it gets activated.

## What Guideline 2.5.19 prohibits

Apple's [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) say not to include hidden, dormant, or undocumented features, and that app functionality should be clear to both end users and App Review. Apple also warns that attempting to hide undocumented features in the binary, including through code obfuscation, can lead to removal from the App Store and termination of the developer account.

Apple added 2.5.19 on October 16, 2026. Its [guideline update](https://developer.apple.com/news/?id=92th7e5i) says the new number clarifies a long-standing policy formerly covered by Guideline 2.3.1. Older rejection messages and discussions may therefore refer to 2.3.1 instead. Apple's accompanying [bait-and-switch announcement](https://developer.apple.com/news/?id=vvzx6cul) specifically calls out apps that misrepresent their behavior during review and add unseen functionality after approval.

Three nearby rules are easy to mix up:

- **Guideline 2.5.19** covers hidden, dormant, or undocumented features.
- **Guideline 2.3.1(a)** requires all new features, functionality, and product changes to be described specifically in Notes for Review and accessible for review. Generic descriptions are rejected.
- **Guideline 2.5.2** covers downloading, installing, or executing code that introduces or changes app functionality.

A server switch that reveals a feature App Review never saw can raise a 2.5.19 problem even when it doesn't download code. Downloading executable code raises a separate 2.5.2 question.

## Preserve the rejection before changing the app

![App Store Connect App Review submissions history with completed and unresolved statuses](/screenshots/app-store-connect/app-review-history.jpg)

Open the unresolved submission in App Store Connect and make a short incident record:

```text
App version and submitted build:
Guideline and exact message:
Reviewer device and OS, if supplied:
Screen, gesture, URL, or path Apple cited:
Reviewer account or region, if supplied:
Screenshot or attachment:
Configuration active during review:
Time the message arrived:
```

Save the server configuration and feature-flag values that the submitted build would have received at that time. Current settings don't prove what App Review saw earlier.

If Apple's message doesn't identify the feature, use its documented [Reply to App Review](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/reply-to-app-review-messages/) channel and ask one narrow question:

```text
We are reviewing version [version], build [build] for Guideline 2.5.19.
Could you identify the screen, entry point, or action that App Review
considers hidden, dormant, or undocumented so we can reproduce it?
```

## Build an activation map of the submitted app

Review the production archive and the services it contacts, not just the main navigation. Make one row for each feature that is gated, conditional, or reachable only through a non-obvious path:

| Functionality | Entry point | Activation conditions | Clear to users? | App Review path supplied? | Decision |
| --- | --- | --- | --- | --- | --- |
| Example: support diagnostics | Five taps on version label | None | No | No | Remove secret entry point or redesign as a documented support feature |
| Example: team dashboard | Visible Settings row | Team-role demo account | Yes | Missing | Retain, verify access, and document the exact path |
| Example: unfinished editor | Remote flag | Flag plus internal account | No | No | Remove from the production target |

Audit these activation surfaces:

- long presses, repeated taps, swipes, keyboard shortcuts, and other undisclosed gestures;
- custom URL schemes, universal links, notification actions, widgets, App Intents, and shortcuts;
- debug menus, QA controls, staging selectors, mock purchase controls, and administrator screens;
- remote configuration, experiments, server responses, account entitlements, and subscription state;
- roles, invitation state, imported data, connected hardware, and required sample content;
- country, language, storefront, date, OS version, and device-specific branches;
- dormant screens or code left in the production target after a feature was postponed;
- third-party SDK interfaces or tools that can expose behavior in the shipping app; and
- WebView destinations, attribution callbacks, and deferred deep links that change what a user sees.

Look specifically for anything designed to behave differently during review, such as a branch tied to install date, reviewer location, or a switch scheduled to flip after approval. Remove that behavior.

Search source code and configuration, then test a Release build exported from the submitted archive, or the exact build in TestFlight if it remains available. A code search can miss behavior assembled by dependencies, server data, entitlements, or build settings. Conversely, an unused symbol isn't proof that users or reviewers can activate a feature. Record the entry point and conditions you actually verified.

## Choose the correction: remove, expose, or clarify

Use the first branch that fits the evidence.

### Remove functionality that isn't part of this release

If a debug tool, unfinished feature, alternate workflow, or secret action isn't intended for customers, remove it from the production target. Merely turning off its visible button can leave another activation path available.

Check the whole chain:

1. Remove the production entry points and the behavior they invoke.
2. Remove production remote-config rules, URL routes, entitlements, and server responses that activate it.
3. Compile debug-only code out of the Release configuration and check target membership for internal screens and assets.
4. Build a new archive and test every old activation path.
5. Upload a uniquely numbered build and verify that App Store Connect has the corrected build selected.

Keep internal diagnostics in a development-only build or another test environment that isn't submitted to the App Store. The correction should eliminate the dormant customer-facing capability, not make it harder for App Review to discover.

### Make legitimate functionality clear and reviewable

Some features are valid but non-obvious: an administrator view, a hardware flow, a region-specific experience, or a screen that needs seeded data. Retaining one requires more than naming it in a reply. Apple's rule says the functionality should be clear to end users as well as App Review.

For each retained feature:

1. Make the feature understandable to its intended users with a visible entry point or in-app explanation. Apple doesn't prescribe a particular design.
2. Remove secret gestures and undocumented alternate routes. A support or administrator tool that stays needs a documented way in.
3. Provide a stable demo account, role, sample data, hardware resource, or region-specific instructions.
4. Keep required backends and configuration available during review.
5. Describe the feature and its exact path in Notes for Review.
6. Test the exact reviewer path from a clean install of the submitted build.

Apple's [complete-review guidance](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review/) asks developers to describe app features, changes, external services, required hardware, and regional differences, and to provide current demo access for account-based functionality. An app that requires hardware needs a video, not a screen recording, showing the app working with it on a physical Apple device. Put passwords and authentication codes only in App Store Connect's private review fields, not in a public issue or project task.

If the feature was already visible to users and only the review instructions or demo access were wrong, correct them and reply in App Store Connect. Don't treat an intentionally concealed feature as a documentation mistake.

### Check feature flags and staged rollouts

Apple's rule doesn't name all feature flags as categorically prohibited. The relevant question is what behavior the reviewed app contains and when that behavior becomes available.

For each behavior-changing flag, record both values, who receives them, and whether the submitted build can activate them. Describe material variants in Notes for Review and give App Review a repeatable way to reach each retained variant. If a flag is meant to reveal unseen functionality only after approval, remove that behavior from the submitted app.

### Clarify before changing an ambiguous case

Reply first when you can't identify the cited behavior or when the message conflicts with the build you can reproduce. Include:

- the exact version and build;
- the path you tested;
- the account, role, device, and region used;
- what appeared at each step; and
- one question that would distinguish the possible causes.

Avoid arguing that a feature is harmless, internal, or unlikely to be found. None of those claims answers whether the submitted app contains hidden, dormant, or undocumented functionality.

## Run a behavior-difference test

After the correction, compare the rejected state with the corrected state. The goal is to prove what changed, not merely that a new build launches or a server value was edited.

| Test | Rejected state | Corrected state | Pass condition |
| --- | --- | --- | --- |
| Cited entry point | Record observed behavior | Repeat exact action | Removed behavior is unreachable, or retained behavior is clear and documented |
| Remote flags | Test relevant values | Repeat with production values | No undisclosed state activates |
| Account roles | Test each meaningful role | Repeat with review accounts | Every retained role-specific feature has a review path |
| Deep links and URL schemes | Exercise known routes | Repeat after correction | No route opens removed or undocumented UI |
| Region, locale, and time | Recreate relevant conditions | Repeat supported combinations | Differences match user and reviewer documentation |
| Clean state | Use a fresh compatible device and test account | Repeat after correction | No leftover Keychain item, iCloud data, entitlement, or cached flag changes the result |

Also test the app when configuration can't load. A stale cached flag or permissive fallback can expose a path that the current dashboard says is disabled.

This matrix creates a useful closure artifact: it ties the rejection to observable behavior and gives the next release a regression test.

## Decide whether to reply or resubmit

Apple's [review-status guidance](https://developer.apple.com/help/app-review/after-submitting-for-review/review-status/) separates corrections that need a new build from those that don't:

| Correction | Next action |
| --- | --- |
| Code or bundled content must change | Upload, select, and submit a new build |
| Metadata, demo access, or a server-side setting resolves the issue | Make the correction, then reply in App Store Connect without resubmitting |
| App Review only requested information | Reply without resubmitting |

Apply that process carefully to 2.5.19. If concealed or dormant functionality remains in the binary, turning its server flag off doesn't remove it from the submitted app; ship a build without that functionality. If a legitimate user-visible feature only lacked review access or accurate instructions, correct those details and reply. Resolve every cited issue before resubmitting, because a resubmission starts a new review and App Review can no longer reply in the previous conversation.

Apple's [unresolved-submission guidance](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/manage-a-submission-with-unresolved-issues/) explains how to edit rejected items and resubmit them. The broader [App Store Connect troubleshooting guide](/blog/app-store-connect-help/) covers submission states and other blockers.

### If you believe the rejection is wrong

Reply with build-specific evidence first. If clarification doesn't resolve the issue, Apple's guidance says you can [appeal to the App Review Board](/blog/app-review-appeal/). Address every cited violation in one appeal. Don't resubmit while an appeal is open: Apple says a new review closes the appeal.

## Write a response App Review can verify

Keep the response factual and map every statement to the candidate build:

```text
Guideline 2.5.19
App version: [version]
Build: [number] (new build / unchanged)

Finding:
[The exact hidden, dormant, undocumented, or misunderstood behavior.]

Correction:
[What was removed, made user-visible, or documented.]

Verification:
1. Install version [version], build [build].
2. [Starting state, account role, or region.]
3. [Navigation or action.]
4. [Expected visible result.]

Previous activation path:
[State that it no longer exists, if removed, and how you verified that.]

Review access:
[Demo account or private setup information is supplied in App Review Information.]
```

If several features were involved, use one finding, correction, and verification block per feature. Don't say “all hidden features removed” unless your activation map and candidate-build tests support that statement.

For more complex account and hardware instructions, adapt the [App Review notes template](/blog/app-review-notes/). If the app is failing because the reviewer can't access a normal, documented feature rather than because it is concealed, compare the evidence with the [Guideline 2.1 app-completeness workflow](/blog/app-store-guideline-2-1-app-completeness-rejection/).

## Add a 2.5.19 check to future releases

Before each submission, record a compact feature-surface receipt:

```text
Version and build:
New or changed functionality:
Remote flags and experiments:
Role, subscription, and region gates:
Gestures, deep links, widgets, and App Intents:
Debug or internal controls excluded from production:
User-facing discovery checked:
Notes for Review updated:
Demo access verified:
Release archive tested:
```

This isn't a promise that App Review will approve the build. It gives you a record to compare with the release plan, the customer experience, and the reviewer instructions.

## Where LaunchBuddy fits

LaunchBuddy can hold the affected release, the activation-map tasks, a note of the corrected build number, reviewer-evidence work, and the final prevention check. The Free plan includes release planning, taskboards, and default App Store submission checklists within its one-app and two-release-per-app limits. Pro costs $2.99 per month or $19.99 per year and adds unlimited apps, releases, and project notes plus custom reusable checklists.

LaunchBuddy doesn't inspect your binary, source code, obfuscation, URL schemes, feature flags, remote configuration, entitlements, or server responses. It also doesn't read App Review messages, unresolved-issue packets, or App Store Connect submission status. It can't judge compliance, reply to App Review, submit a build, or guarantee approval. Release planning, tasks, and checklists don't require App Store Connect API credentials. Xcode, your configuration and test systems, App Store Connect, and App Review remain authoritative.

<a href="https://apple.co/3iFcjjW">Use LaunchBuddy to keep the 2.5.19 correction, reviewer evidence, and prevention checks attached to the release you are resubmitting</a>.
