---
title: "App Store Guideline 2.1 Rejection: Fix App Completeness"
description: "Diagnose an App Store Guideline 2.1 app completeness rejection, reproduce the reviewer path, choose the right correction, and resubmit with evidence."
pubDate: 2026-12-15
---

**An App Store Guideline 2.1 app completeness rejection means App Review couldn't evaluate a final, working submission.** First reproduce the reviewer’s exact path in the submitted build. Then classify the failure as **review access, temporary or missing content, a runtime dependency, an In-App Purchase problem, or a binary defect**. Fix only the failing layer, retest it from a clean install, and reply with build-specific steps and evidence.

Don't upload a new build automatically. A metadata or review-access correction may not require one, while a crash or code defect does. The rejection message, the submitted build, and the result of your reproduction test should decide the path.

## What Guideline 2.1 requires

Apple’s [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) divide app completeness into two parts:

- **2.1(a):** the submission should be final, tested on-device, and free of placeholder content, empty websites, broken required URLs, crashes, and obvious technical problems. Apps with login must give App Review usable access and keep required backend services available.
- **2.1(b):** In-App Purchases should be complete, current, visible to the reviewer, and functional. Review notes should explain any configured product that the reviewer can't find or evaluate in the app.

Apple also says a built-in demo mode can replace a demo account only when legal or security obligations prevent an account **and Apple approves that approach in advance**. A limited mock screen isn't an automatic substitute.

Guideline 2.1 is therefore broader than “the app crashed.” A working binary can still fail if the reviewer reaches an empty account, an expired login, a disabled server environment, an unfinished support page, or a purchase that never appears for the review account.

## Start with the rejection, not a guessed fix

![App Store Connect App Review submissions history with completed and unresolved statuses](/screenshots/app-store-connect/app-review-history.jpg)

Open the submission in App Store Connect and preserve the exact message before changing code or configuration. Record:

```text
App version:
Submitted build:
Guideline subsection, if stated:
Reviewer device and OS, if supplied:
Reviewer steps or screen:
Attachment or screenshot:
Observed result:
Expected result:
Time received:
```

Next, translate the message into one testable statement:

```text
On [device / OS], build [number], starting from [account state],
the reviewer followed [path] and observed [result].
The expected result is [result].
```

“Apple couldn't sign in with the review account” is testable. “Review doesn't understand the app” isn't. If the message doesn't identify the failing screen or state, use Apple’s documented [Reply to App Review](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/reply-to-app-review-messages/) channel to ask one focused question before rebuilding.

## Diagnose the failure in five branches

Use the first branch that explains the reviewer’s evidence. More than one branch can apply, but don't widen the fix until a test proves it.

| Branch | Evidence to check | Likely correction | New build? |
| --- | --- | --- | --- |
| Review access | Credentials, role, sample data, verification flow, region, required hardware | Repair access and give exact steps in App Review Information | Usually not for an access-only issue |
| Temporary or missing content | Placeholder copy, empty pages, required URLs, unfinished metadata | Replace temporary content and verify every public URL | Only if the temporary content is inside the binary |
| Runtime dependency | Backend, feature flag, remote configuration, certificate, API, CDN, account provisioning | Restore the dependency and verify the submitted build against it | Not necessarily; ask Apple to retest when no binary changed |
| In-App Purchase | Product visibility, exact product ID, storefront, account state, purchase and restore path | Complete configuration or fix StoreKit behavior; update reviewer evidence | Yes when app code changed; not necessarily for product information alone |
| Binary defect | Crash, frozen flow, broken navigation, missing bundled asset, incorrect entitlement | Fix code or configuration, increment the build, and upload the tested replacement | Yes |

This table is a routing tool, not proof. For example, a paywall that is empty can come from an unavailable App Store Connect product, a mismatched product ID, a server filter, or app code that mishandles an empty response. Observe each handoff instead of labeling every blank paywall an “IAP issue.”

## Branch 1: verify App Review access end to end

Apple asks for full access to account-based features. Test the review credentials as a reviewer would:

1. Install the submitted build on a clean compatible device.
2. Use the exact username and password entered in App Store Connect.
3. Follow any verification, organization selection, consent, or onboarding steps.
4. Confirm the account has the role, data, and entitlement needed for the cited feature.
5. Repeat the path without relying on a developer-only network, cached session, or manual account repair.

Keep the account active throughout review. If a one-time code, invitation, sample QR code, accessory, location, or other resource is required, provide a reproducible path in App Review Information. Apple’s [App Review page](https://developer.apple.com/distribute/app-review/) says incomplete account or configuration details can delay review or prevent approval.

Don't place live credentials in a public issue, repository, ordinary project note, or LaunchBuddy task. Store them in App Store Connect’s private review fields. Your release task can say “review account verified on build 241” without copying the secret.

If access works only after you manually seed an account, that seeding step is part of the review path. Either automate it safely, provide a stable prepared account, or explain the required setup precisely.

## Branch 2: remove temporary content and test every required URL

Check both the binary and the App Store record for work-in-progress material:

- placeholder text or images;
- “coming soon” screens standing in for a submitted core feature;
- empty support, privacy, or marketing pages;
- URLs that redirect to login, return an error, or fail outside your own session;
- test data that makes the app appear unfinished; and
- metadata or screenshots describing a path absent from the submitted build.

Test URLs in a private browser window and on a network that doesn't share your development authentication. Record the final destination and response, not only the URL you entered.

A harmless empty state isn't automatically a violation. It becomes a review problem when the reviewer has no way to reach the promised functionality or the screen looks like unfinished temporary content. Seed useful demo data or explain how to create it rather than filling the app with misleading content.

## Branch 3: prove the backend state seen by the submitted build

A backend fix is tempting because it avoids a new binary, but “the server is up” is too weak. Verify the complete path:

```text
Submitted build:
Review account:
API environment:
Feature-flag state:
Account or region eligibility:
Request time:
Observed result:
Evidence:
```

Run the test from a clean install. Confirm DNS, TLS, authentication, required API data, remote flags, and account provisioning. Test an error response as well as the happy path so a temporary failure doesn't strand the reviewer on an unexplained blank screen.

If the binary is unchanged and the server-side correction makes the cited path work, explain exactly what changed and ask App Review to retest the submitted build. Don't claim that every server correction qualifies for same-build resubmission; Apple’s message and the controls App Store Connect presents remain authoritative.

Keep the dependency available while review is active. A staging service that sleeps, an expiring test tenant, or a nightly data reset can recreate the rejection after your successful test.

## Branch 4: make each In-App Purchase reviewable

For a 2.1(b) rejection, reconcile three records:

1. the product ID and purchase path requested by the submitted build;
2. the product configuration and status in App Store Connect; and
3. the item and instructions App Review received.

Check that the intended product is complete, available for the test storefront, returned to the app, visible in the cited account state, purchasable, and followed by the expected entitlement. Test restoration when the product supports it.

Apple’s [In-App Purchase information reference](https://developer.apple.com/help/app-store-connect/reference/in-app-purchases-and-subscriptions/in-app-purchase-information/) calls for a review screenshot that clearly shows the offered item or service and allows review notes with test accounts and passwords. The reviewer-facing path should name prerequisites, navigation, expected purchase result, and restore path.

For first-of-type submission dependencies and packet assembly, use the [In-App Purchase review guide](/blog/submit-in-app-purchase-for-review/). A local StoreKit configuration can validate app logic, but it doesn't prove that App Store Connect, the submitted build, and the review storefront agree.

## Branch 5: reproduce and replace a defective binary

If the submitted build crashes, freezes, omits a required asset, or cannot complete the cited flow because of code or bundled configuration, create a new build. Don't try to explain around a reproducible binary defect.

Use a narrow test matrix:

| Test | Why it matters |
| --- | --- |
| Clean install on the reviewer’s device class and OS, when available | Removes your cached session and local state |
| Exact reviewer path | Proves the cited failure changed |
| Adjacent entry and exit paths | Catches a fix that only works from one route |
| Offline, timeout, or service-error state | Prevents another blank or blocked screen |
| Login, purchase, or entitlement state involved in the rejection | Preserves the account conditions that triggered it |
| Upgrade from the current public version, when relevant | Catches migration failures hidden by a clean install |

Increment the build number, upload through an Apple-supported tool, wait for processing, and verify that the replacement build is the one attached to the resubmission. “Latest build” isn't a reliable identifier once another archive exists.

## Choose reply, same-build correction, or replacement build

Use this decision rule:

- **Reply first** when the reviewer’s path is ambiguous or necessary evidence is missing.
- **Correct review information or metadata** when the binary works and the failure is limited to access instructions, credentials, required metadata, or another editable review detail.
- **Document a runtime correction and request a retest** when the submitted binary now works because a backend or account-state problem was fixed.
- **Upload a replacement build** when code, entitlements, bundled configuration, or packaged content changed.

Apple explicitly says a metadata rejection can use the same build after the metadata issue is resolved. That doesn't mean every 2.1 rejection is metadata-only. Conversely, uploading a new binary doesn't repair expired credentials, empty sample data, or a disabled backend.

For general metadata, permission, and submission-state blockers outside 2.1, use the broader [App Store Connect troubleshooting guide](/blog/app-store-connect-help/).

## Write a response that App Review can retest

Keep the reply factual and build-specific:

```text
Guideline 2.1 issue:
App Review reported [observed result] in version [version], build [build].

Root cause:
[Verified cause. Do not include speculation.]

Correction:
[Exact metadata, access, server, product, or binary change.]

Retest:
1. Install version [version], build [build].
2. [Starting state or demo account role.]
3. [Navigation step.]
4. [Action.]
Expected: [observable result.]

Evidence:
[Attachment name or concise test result.]
```

If you changed the binary, state the new build number. If you did not, say that explicitly and name the server, account, product-information, or metadata correction. Attach only evidence that helps reproduce the result, with secrets and unrelated customer data removed.

Review instructions should describe what exists now, not promise what a future build will do. The [App Review notes guide](/blog/app-review-notes/) has a fuller template for login, hardware, and non-obvious feature paths.

## Keep a completion receipt before resubmitting

Run one final evidence pass:

```text
Version / build under retest:
Reviewer path reproduced before fix: Yes / No / Could not reproduce
Verified root cause:
Correction type: review info / metadata / backend / IAP / binary
Clean-install result:
Adjacent-flow result:
Review credentials checked:
Required URLs checked:
IAP visibility and purchase checked, if applicable:
App Review reply updated:
Replacement build selected, if applicable:
App Store Connect status after resubmission:
Owner and next check:
```

Apple’s App Store Connect help says you can correspond with App Review and attach supporting material until resubmission. After correcting the rejected item, follow the controls shown for that submission and verify the new status in App Store Connect. A sent message, uploaded build, or checked task isn't proof that the submission returned to Apple.

## Where LaunchBuddy fits

LaunchBuddy can hold a version-scoped recovery plan: preserve the reported build and path, assign the reproduction and fix tasks, run a default submission checklist, and keep the final decision with the release. Default checklists are available on the Free plan within its two-app and two-release limits; custom reusable checklists and unlimited apps and releases require Pro.

LaunchBuddy doesn't inspect the binary, run device tests, validate credentials, monitor backend availability, configure In-App Purchases, reply to this rejection automatically, submit a build, or guarantee approval. Xcode, StoreKit test environments, App Store Connect, and App Review remain authoritative for those steps.

Once the rejection is resolved, add the missing prevention step to the next [App Store Connect release checklist](/blog/app-store-connect-release-checklist/). Keep the lesson specific: “verify review account with clean-install build 241” is more useful than “check login.”

<a href="https://apple.co/3iFcjjW">Download LaunchBuddy and keep the 2.1 recovery tasks and resubmission evidence attached to the affected release</a>.
