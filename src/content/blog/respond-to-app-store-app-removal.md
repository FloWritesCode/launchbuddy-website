---
title: "How to Respond to an App Store App Removal"
description: "Respond to an App Store app removal with the right path: clarify the issue, submit a compliant update, or file one complete appeal."
pubDate: 2026-12-14
---

**If Apple sends an App Store app removal message, preserve the message, identify every cited rule, and follow the branch Apple assigned: the 14-day correction window Apple may give for a less severe issue, a compliant update after an immediate removal, or a new app with a compatible concept when Apple says the existing app can't be restored.** If you believe the decision is factually wrong, clarify the issue in App Store Connect first; if that doesn't resolve it, file one complete appeal.

Do not treat every removal message as a rejection, a routine bug-fix request, or an outdated-app warning. Apple's [app-removal guidance](https://developer.apple.com/help/app-review/safe-and-trusted-store/app-removals/) separates live-app removals by severity. Its 90-day App Store Improvements process is different; use the [outdated app removal notice guide](/blog/app-store-outdated-app-removal-notice/) for that path.

## App Store removal response decision tree

Start with the exact wording in Apple's message:

| What the message says | Storefront state | Primary response |
| --- | --- | --- |
| Less severe issue with a resolution window | App may remain distributed temporarily | Submit a compliant update within the stated window; Apple currently documents 14 days |
| Serious safety or legal issue | App may be removed immediately | Contain customer harm, submit a compliant update, and follow Apple's instructions to restore distribution |
| Fundamentally incompatible concept | App is removed immediately and can't be restored | Do not promise reinstatement; Apple says a new app with a compatible concept is required |
| Facts or interpretation appear wrong | Depends on Apple's decision | Reply with precise clarification first, then appeal if clarification is insufficient |

The deadline and outcome in your own message are authoritative. Don't calculate a deadline from the date someone forwarded an email, and don't assume another developer's resolution window applies to your app.

## 1. Preserve the removal notice before changing anything

Create an incident receipt from Apple's message and the current App Store Connect state:

```text
App and Apple ID:
Current public version and build:
Message received:
Cited guideline, agreement term, or legal issue:
Apple's stated evidence:
Resolution deadline and time zone:
Current storefront state:
Countries or regions checked:
Current customer impact:
App Review conversation link or reference:
Decision owner:
```

Save the original wording and attachments. A summary such as “Apple says the app is unsafe” isn't enough to choose a remedy or write an appeal.

Do not copy API keys, signing credentials, private customer records, or production secrets into a general project note. If the issue involves a specific account or report, keep sensitive evidence in an access-controlled system and refer to it by a safe internal identifier.

## 2. Turn every cited issue into a proof table

Apple says a live app may be removed for failing the App Review Guidelines, the Apple Developer Program License Agreement, or applicable law. Its examples include hidden or post-review server-side changes, user-reported behavior that wasn't present during review, and legal, intellectual-property, or government takedown requests.

Build one row for each issue rather than responding to the message as a whole:

| Cited issue | Observed in the public app? | Evidence | Required change or clarification | Verification |
| --- | --- | --- | --- | --- |
| Guideline or term from Apple's message | Yes / no / unknown | Public-build test, configuration record, screenshot, log, or rights document | Code, content, metadata, service configuration, documentation, or factual explanation | Named test on the corrective build and production configuration |

Classify each row:

- **Confirmed:** You can reproduce or otherwise verify the issue.
- **Not reproduced:** Your test didn't show it, but you don't yet have enough evidence to dispute it.
- **Misunderstanding:** The feature or content appears compliant, but App Review lacked accurate context.
- **External claim:** A legal or rights issue needs evidence and, where appropriate, qualified counsel.
- **Unknown:** The message doesn't contain enough detail to identify the failing path.

“Not reproduced” is not the same as “Apple is wrong.” Test the public build, server configuration, account state, country or region, and content path relevant to the notice. Apple’s [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) also make developers responsible for third-party SDKs and services used by the app.

## 3. Choose clarification, correction, or appeal

These are different paths. Mixing them can waste the response window.

### Reply with clarification when facts or test access are missing

Use App Store Connect when you need App Review to identify the affected path, consider relevant evidence, or understand behavior it couldn't reach. Apple's [contact guidance](https://developer.apple.com/help/app-review/after-submitting-for-review/contact-app-review/) says to ask a specific question and provide information that clarifies the app's concept or functionality.

```text
We are responding to the removal message for [app], version [version], build [build].

Cited requirement:
[Exact guideline or term]

Question or clarification:
[One precise point]

Relevant evidence:
- [What the public build does]
- [Numbered path to the feature]
- [Attached document or screenshot and what it proves]

Please confirm whether [specific unresolved question].
```

Don't use a clarification reply as a disguised appeal. If Apple confirms the decision and you still believe the app complies, use the formal appeal path.

### Submit a compliant update when the issue is real

Choose correction when the public app, its content, metadata, service configuration, or supporting material doesn't meet the cited requirement. Scope the release to every confirmed issue in the message, plus the tests needed to prove the remedy.

A corrective plan should name:

- The affected public behavior
- Immediate containment, if one is safe and available
- The code, content, configuration, metadata, or documentation change
- Every cited issue the build must resolve
- Regression checks for adjacent customer paths
- Reviewer access and exact verification steps
- The version and build intended for submission

Use the existing app record and follow the instructions in Apple's message. Launching a duplicate app doesn't erase the original issue and can create new review or customer problems.

### Appeal when you believe the app already complies

Apple's [App Review Board guidance](https://developer.apple.com/help/app-review/after-submitting-for-review/appeal-to-the-app-review-board/) says to clarify the issue in the original App Store Connect conversation first. If that is insufficient, use Apple's **Submit an appeal to App Review** form. File one appeal for the removed app and address every cited violation in it.

```text
App:
Removed version and build:

Decision being appealed:
[Cited guideline or agreement term]

Why the app complies:
1. [Requirement] — [specific behavior and evidence]
2. [Requirement] — [specific behavior and evidence]

How to verify:
1.
2.

Attachments:
- [Relevant evidence only]
```

Avoid popularity, revenue, effort, or business-impact arguments unless they directly prove compliance. A complete appeal still doesn't guarantee reversal.

Don't appeal and submit a replacement at the same time. Apple says that resubmitting while an App Review Board appeal is open starts a new review and closes the appeal. Decide which record you want Apple to evaluate before acting.

## 4. Contain harm without creating another review problem

For an immediately removed app, customer protection comes before storefront restoration. Depending on the issue and systems you already operate, containment might mean removing violating hosted content, disabling an affected server path, suspending a risky integration, or publishing accurate support guidance.

Containment must be narrow, reversible where possible, and tested against existing users. Do not introduce a new hidden feature, download executable behavior, or materially change the app after review in an attempt to work around the notice. Apple explicitly names hidden or post-approval server-side changes as a possible reason for removal.

Record:

```text
Containment:
Who it protects:
Who may still be affected:
Customer-facing consequence:
How it will be verified:
Owner:
Rollback or replacement condition:
```

If installed copies remain usable, test them. Removal from distribution doesn't tell you whether an existing customer can still sign in, access purchased content, export data, contact support, or use a server-backed feature.

## 5. Build one corrective release around Apple's findings

For a build-related issue, create and submit an incremental version through the same app record. Apple documents that an App Store version needs a selected build, required metadata, and complete review information before submission.

Use this release sequence:

1. Reproduce each confirmed issue safely on the public version or preserve the evidence if reproduction could cause harm.
2. Define explicit exclusions so unrelated features don't expand the emergency release.
3. Implement the correction and inspect affected third-party services or SDKs.
4. Test the original path, adjacent paths, a fresh install, and an update from the public version.
5. Upload a uniquely numbered build through an Apple-supported tool.
6. Select the exact tested build and update all affected metadata.
7. Add reviewer steps and any required documentation.
8. Add the version to the draft, then use **Submit for Review**; Apple's [submission instructions](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-app) make clear that **Add for Review** alone does not send it.
9. Reply in the removal conversation with the submitted version, build, and a point-by-point mapping to the cited issues.

After submission, check the App Review section instead of inferring progress from a completed task. **Waiting for Review** means Apple received the submission, **In Review** means review is underway, and **Unresolved Issues** means App Review identified something that still needs attention.

The [iOS hotfix release process](/blog/ios-hotfix-release-process/) provides a fuller fix-forward test and handoff model. A removal response can use that urgency lane, but Apple's message—not the word “hotfix”—defines what must be resolved.

## 6. Give App Review a verification packet

A corrective build is harder to assess when the response only says “fixed.” Make the remedy traceable:

```text
Submitted version and build:

Issue 1: [Cited requirement]
Change:
Verification steps:
Expected result:

Issue 2: [Cited requirement]
Change:
Verification steps:
Expected result:

Demo account or test data:
Required country, hardware, entitlement, or setup:
Attached supporting documents:
Contact:
```

Keep the packet consistent with the selected build and production configuration. If access requires a demo account, special data, hardware, or a non-obvious path, provide it and test it immediately before submission. The [App Review notes guide](/blog/app-review-notes/) has a reusable reviewer-access template.

For legal or intellectual-property notices, include only relevant evidence and get qualified advice when interpretation or disclosure is consequential. A project-management checklist can't determine whether a license, claim, or law is valid.

## 7. Handle immediate removal as a customer incident

When the app has already disappeared, run two workstreams:

**Restoration work**

- Clarify, correct, or appeal through the appropriate Apple path.
- Track the exact version, build, response, and review state.
- Do not announce a return date Apple hasn't confirmed.

**Customer continuity**

- Verify installed-app behavior and server dependencies.
- Keep support, privacy, account, and data-export paths available as required.
- Explain only what customers need to know and what you have verified.
- Track purchase, subscription, data, and service obligations separately from review status.

If Apple says the concept is fundamentally incompatible and the existing app can't be restored, stop planning around reinstatement. Apple says a new app with a compatible concept is required. That does not automatically settle obligations to existing customers; use the [iOS app sunset checklist](/blog/ios-app-sunset-checklist/) to inventory those dependencies if the old product must close.

## 8. Verify resolution instead of stopping at approval

After Apple accepts a corrective update or reverses a removal:

- Confirm the intended version and build in App Store Connect.
- Check representative storefronts where the app should be available.
- Install or update from the public App Store.
- Repeat the exact path tied to every cited issue.
- Verify server configuration, hosted content, demo access, and support links.
- Confirm existing-customer account, purchase, and data paths still work.
- Save Apple's decision, the public verification time, and remaining follow-up work.

Use a closure record:

```text
Apple decision:
Restored or retained version and build:
Public availability verified:
Cited paths retested:
Customer continuity checked:
Containment retained or removed:
Remaining risks:
Checklist change for future releases:
```

Approval, storefront availability, and customer recovery are separate facts. Close the incident only when each relevant fact has evidence.

## Where LaunchBuddy fits in an app-removal response

LaunchBuddy can hold the affected app, a corrective release, version-scoped tasks, default submission checks, and project notes across iPhone, iPad, and Mac through private iCloud sync. Custom checklists require Pro; the free plan includes default checklists and is limited to two apps and two releases.

Use LaunchBuddy to preserve the notice reference, proof table, corrective scope, reviewer packet, customer-support tasks, and public verification. It does not receive Apple's removal message, inspect the binary, determine legal compliance, submit or appeal the app, change storefront availability, or guarantee restoration. App Store Connect, Apple's correspondence, and qualified advice remain authoritative.

When a removal message arrives, <a href="https://apple.co/3iFcjjW">use LaunchBuddy to organize the corrective release, evidence, and submission handoffs</a>.
