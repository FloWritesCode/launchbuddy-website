---
title: "App Store Guideline 2.2 Rejection: Fix Beta Testing"
description: "Fix a Guideline 2.2 rejection by separating beta testing from a finished release, correcting the build and metadata, and replying with evidence."
pubDate: 2027-01-02
---

**An App Store Guideline 2.2 rejection means Apple considers the submitted app a demo, beta, or trial version rather than a finished product for customers.** Preserve the rejection, find every signal that makes the release look provisional, and choose one path: move unfinished testing to TestFlight, or remove the beta behavior and submit a production-ready build. Retest the exact customer experience, reconcile the product page, and reply with build-specific evidence.

Don't solve this by deleting the word “beta” from the subtitle while the app still expires, exposes debug controls, or promises unfinished core features. Guideline 2.2 is about what you distribute, not one label.

## What Guideline 2.2 requires

Apple's [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/#beta-testing) draw a distribution boundary:

- Demos, betas, and trial versions don't belong on the App Store; Apple directs developers to TestFlight instead.
- A TestFlight app should still be intended for eventual public distribution and comply with the App Review Guidelines.
- TestFlight access can't be compensation for testers, including a crowdfunding reward.
- Significant beta updates should pass TestFlight App Review before testers receive them.

This doesn't mean every app with limited free access violates 2.2. Apple separately supports free trials for auto-renewable subscriptions and a documented In-App Purchase route for time-based trials in non-subscription apps. The problem is submitting a provisional edition of the app itself as though it were the finished App Store product.

## Preserve the rejection before changing the release

![App Store Connect App Review history showing completed and unresolved submissions; sensitive values are redacted](/screenshots/app-store-connect/app-review-history.jpg)

Open the unresolved submission in App Store Connect and save the exact message, version, build, attachments, and reviewer path. Then freeze the public surfaces Apple reviewed:

```text
App version and build:
Guideline and exact message:
Reviewer device and OS, if supplied:
Screen or behavior cited:
App name, subtitle, and description:
Screenshots and previews:
Review notes:
Server flags and account state:
Date received:
```

Don't overwrite the rejected configuration before recording it. If a remote flag changes after review, the same binary may no longer reproduce Apple's result.

Translate the message into a testable concern:

```text
In version [version], build [build], App Review encountered
[wording, restriction, expiration, missing feature, or test behavior]
at [path], which made the submitted app appear to be [demo, beta, or trial].
```

If Apple's message doesn't identify the relevant path, reply with one narrow question instead of changing several unrelated surfaces. Apple's [review-status guidance](https://developer.apple.com/help/app-review/after-submitting-for-review/review-status/) says a request for information doesn't require a new submission.

## Diagnose the rejection in five branches

Start with the evidence Apple supplied, then inspect the submitted build and store record. More than one branch can apply.

| Branch | Signals to inspect | Likely correction |
| --- | --- | --- |
| Pre-release positioning | “Beta,” “preview,” “early access,” “test build,” or “not final” in the product page or app | Remove the claim only if the product is genuinely final; otherwise use TestFlight |
| Deliberately incomplete product | Placeholder screens, disabled core flows, “coming soon” in place of the advertised purpose | Finish or remove the promised scope, then submit a tested replacement |
| Test-only behavior | Debug menus, tester surveys, diagnostics, staging data, forced feedback prompts, expiring access | Remove test behavior from the App Store build and keep it in the beta channel |
| Time-limited app edition | The whole app expires, becomes unusable, or asks the customer to obtain a separate final build | Implement an Apple-supported purchase or subscription offer, or remove the expiry model |
| Review misunderstanding | A production feature, demonstration mode, or legitimate free trial was mistaken for a beta edition | Clarify the exact path and policy basis with reproducible evidence |

This classification matters because a metadata edit can't repair provisional behavior in the binary. Conversely, rebuilding isn't the first move when the production app already complies and the reviewer simply needs a precise path.

### Separate 2.2 from app completeness

Guidelines 2.1 and 2.2 can look similar, but they answer different questions:

- **2.1 App Completeness:** Is the submitted app final, functional, reviewable, and free of temporary content or obvious technical problems?
- **2.2 Beta Testing:** Are you trying to distribute a demo, beta, or trial version through the customer App Store instead of TestFlight?

A crashing release may be complete in concept but fail 2.1. A stable, polished build can still fail 2.2 if it is explicitly an expiring beta. If Apple cited both rules, resolve both. Use the [Guideline 2.1 app-completeness workflow](/blog/app-store-guideline-2-1-app-completeness-rejection/) for broken access, placeholders, dependencies, purchases, and binary defects.

## Audit every surface for beta signals

Reviewers don't see only the screen named in the message. Build an inventory across the complete submitted experience:

| Surface | Exact signal | Intended customer meaning | Production state | Decision |
| --- | --- | --- | --- | --- |
| App Store metadata | Copy the wording | What should a customer expect? | Final or provisional | Keep, rewrite, or remove |
| Screenshot or preview | Caption or visible UI | What does it promise? | Present in submitted build? | Keep or replace |
| Onboarding | Banner, badge, or limitation | Is it a product tier or a beta warning? | Permanent or temporary | Clarify or remove |
| Main flow | Disabled or placeholder feature | Is the app's primary purpose complete? | Working, deferred, or absent | Finish, descope, or TestFlight |
| Settings | Debug, staging, or feedback control | Is this customer-facing? | Production-safe? | Remove or explain |
| Account and server | Expiry, allowlist, or test tenant | Can an ordinary customer keep using the app? | Stable after launch? | Replace or document |
| Support and legal pages | “Beta terms” or test instructions | Do public documents describe a test? | Matches final release? | Update or move |

Also test alternate entry points: widgets, notifications, deep links, restored state, paywalled paths, and regional configurations. Removing a badge from the home screen doesn't help if a deep link still opens a tester-only form.

Avoid a blind text replacement. “Preview” can describe a legitimate content preview, and “beta” can be part of third-party factual content. The question is whether the signal describes the submitted app as a provisional edition.

## Choose the right recovery path

### Path A: the app is still a beta

Withdraw the public-release attempt and continue through TestFlight. Apple's [TestFlight overview](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview/) says to keep improving and distributing beta builds until issues are resolved before App Review submission.

![App Store Connect TestFlight builds list with a build ready to submit; sensitive values are redacted](/screenshots/app-store-connect/testflight.jpg)

Create a beta handoff record:

```text
Beta version and build:
Unfinished or uncertain scope:
Internal test goal:
External test goal, if any:
What to Test:
Required account, device, or service:
Blocking exit criteria:
Feedback owner:
Production-candidate conditions:
```

For external testing, supply current beta information and follow the TestFlight App Review status shown in App Store Connect. The first submitted external build requires a full review; later builds for the same version might not. The [TestFlight Beta App Review guide](/blog/testflight-beta-app-review/) covers submission, status, notification, and rejection recovery.

Don't describe TestFlight as a way to bypass review. TestFlight builds must comply with the guidelines, external distribution can require Beta App Review, and testers can't receive access as compensation.

### Path B: the product is ready, but the submitted build isn't

Make the smallest correction that produces an honest finished release:

1. Remove tester-only controls, expiry behavior, staging dependencies, and provisional notices.
2. Finish the core path or remove unfinished scope from both the app and product page.
3. Use production services and stable customer account behavior.
4. Increment the build number and upload a release candidate.
5. Inspect the uploaded candidate rather than relying on a local debug build.
6. Reconcile screenshots, previews, description, support pages, and review notes with that build.

If in-app behavior or bundled copy changes, submit a replacement build. A metadata-only correction may use the same build, but only when the binary was already a finished production app and every issue Apple identified is resolved.

### Path C: Apple mistook a supported trial for a trial version

First prove which mechanism the app actually uses.

For an auto-renewable subscription, Apple's [introductory-offer documentation](https://developer.apple.com/help/app-store-connect/manage-subscriptions/set-up-introductory-offers-for-auto-renewable-subscriptions/) defines a free trial as one supported introductory-offer type. For a non-subscription app, Guideline 3.1.1 documents a time-based trial using a zero-price non-consumable In-App Purchase named in the “XX-day Trial” format, with duration, lost access, and downstream charges disclosed before it begins.

Record:

```text
Trial mechanism:
App Store Connect product:
Eligibility source:
Duration shown before start:
Features or services lost after trial:
Price or full-unlock terms shown:
Purchase and restore test:
Why this is a production offer rather than a beta edition:
```

Then reply with the exact production path and the relevant App Store Connect configuration. Don't cite a supported free-trial mechanism if the submitted app actually uses an independent expiry switch or distributes a separate “trial build.”

### Path D: the app is final and the signal was misunderstood

Reproduce the cited path from a clean install. Capture the precise screen, account state, and result. If “demo” refers to a reviewer-access mode rather than the customer product, explain that boundary. Apple allows a fully featured demonstration mode in certain review-access situations, but that doesn't authorize a reduced demo edition for customers.

Reply first when no build or metadata change is needed. If your audit finds provisional wording or behavior along the way, correct it instead of arguing from intent.

## Run a production-readiness matrix

Test the exact build you plan to resubmit:

| State | Test | Pass condition |
| --- | --- | --- |
| Clean install | Complete onboarding without developer intervention | Customer reaches the advertised primary value |
| Fresh account | Use ordinary production registration or access | No allowlist, tester provisioning, or staging dependency |
| Core flow | Complete each product-page promise | No placeholder or “coming soon” substitutes for promised scope |
| Relaunch and restore | Return after termination and restore purchases if applicable | State and entitlements remain accurate |
| Time boundary | Cross any former beta expiry or remote-flag boundary | Production access doesn't fail because a test window ended |
| Offline or service failure | Exercise a supported failure state | App fails clearly without revealing debug UI |
| Alternate entry points | Open widgets, notifications, deep links, and gated paths | No tester-only or provisional experience remains |
| Product page | Compare copy and media with the candidate | Every claim exists in the submitted build |

Record the device, OS, build, account state, steps, result, and evidence. A successful local run isn't enough when the uploaded archive uses a different configuration.

The final candidate can be the build your team tested in TestFlight. Apple says builds already added in TestFlight appear in App Store Connect for selection when you're ready to publish. The important part is that the selected build now represents a finished customer release, not that it avoided beta distribution earlier.

## Write a response App Review can verify

```text
Guideline 2.2
App version:
Submitted build:
Replacement build, if applicable:

Finding:
[The exact beta, demo, or trial signal Apple encountered.]

Correction:
[What was removed, completed, moved to TestFlight, or clarified.]

Production status:
[Why the selected build is a finished customer release.]

Verification:
1. Install version [version], build [build].
2. [Starting account or device state.]
3. [Navigate to the cited path.]
4. [Complete the primary flow.]
Expected: [Observable final behavior without provisional restrictions.]

Metadata:
[Fields or media reconciled with the build.]

Trial configuration, if relevant:
[Supported IAP or subscription mechanism and disclosure path.]
```

Keep the response factual. Don't promise that a future update will finish the core feature. Don't say “beta wording removed” if the app still expires. Put private credentials in App Store Connect's review fields, not in the message body or a project task. The [App Review notes guide](/blog/app-review-notes/) has a fuller structure for accounts, hardware, and non-obvious flows.

## Decide whether to reply or resubmit

Use the change, not the desired speed, to choose:

- **Reply without resubmitting** when App Review needs information and the submitted production implementation is already correct.
- **Correct metadata and reply** when the issue exists only in editable metadata and the build is final.
- **Upload and resubmit a replacement build** when code, bundled copy, configuration, expiry behavior, debug surfaces, or packaged content changes.
- **Stay in TestFlight** when the app is still gathering evidence about whether its core customer experience is ready.

Apple says resubmitting starts a new review and closes the previous conversation. Resolve every cited issue first, then verify the submission status in App Store Connect.

## Save a 2.2 completion receipt

```text
Version and build:
Exact rejection preserved:
Beta-signal inventory reviewed:
Core advertised flows complete:
Tester-only behavior removed:
Production services and account path verified:
Trial mechanism verified, if applicable:
Metadata and screenshots match:
Clean-install matrix passed:
Review notes updated:
Response names the correct build:
App Store Connect status after action:
Owner and next check:
```

Keep the exit criteria with your wider [TestFlight release-management workflow](/blog/testflight-release-management/). “Testing complete” is too vague; “build 318 passed the clean-install matrix and every product-page claim” is an auditable release decision.

## Where LaunchBuddy fits

LaunchBuddy can hold the version-scoped recovery plan: manually record a non-sensitive summary of the 2.2 issue, assign build, metadata, TestFlight, and retest tasks, and run a default App Store submission checklist. Release planning, taskboards, and default checklists are available on the Free plan within its one-app and two-releases-per-app limits. Pro adds unlimited apps and releases plus custom checklists.

LaunchBuddy doesn't ingest the rejection, inspect the binary, detect beta wording, manage TestFlight builds or testers, change App Store metadata, reply to App Review, or guarantee approval. Xcode, the uploaded build, App Store Connect, TestFlight, and App Review remain authoritative.

## Frequently asked questions

### Does Guideline 2.2 prohibit App Store free trials?

No. It prohibits distributing a demo, beta, or trial **version** of the app through the App Store. Apple separately documents subscription free trials and a non-subscription time-based trial mechanism. Those production offers still need the required App Store configuration, disclosures, purchase behavior, and review access.

### Can the same build move from TestFlight to the App Store?

Yes. When testing is complete, an eligible build already uploaded to TestFlight can be selected for the App Store version and submitted for review. Before selecting it, verify that its configuration and customer experience are final and that the product page matches it.

<a href="https://apple.co/3iFcjjW">Use LaunchBuddy to keep the 2.2 correction, production-readiness tests, and App Review response attached to the release you are resubmitting</a>.
