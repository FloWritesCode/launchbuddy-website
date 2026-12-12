---
title: "App Store Outdated App Removal Notice: Your 90-Day Plan"
description: "Respond to an App Store outdated app removal notice: verify the 90-day deadline, choose update or retire, test a maintenance release, and recover after removal."
pubDate: 2026-12-12
---

**If Apple sends an outdated app removal notice, verify it in App Store Connect, record the 90-day deadline, test the current public version, and choose one of two paths: submit a defensible maintenance update or deliberately retire the app.** Do not wait until day 90 to upload a build. Apple says an app removed through this process can return after you submit an update and it is approved, provided your Apple Developer Program membership remains active.

This notice is part of Apple's **App Store Improvements** process. It is not the same as a developer voluntarily removing an app from sale, an App Review rejection for a new submission, or Apple removing a live app for another guideline issue.

Use this troubleshooting sequence:

1. Confirm the notice, affected app, and deadline in App Store Connect.
2. Determine whether the app still works and whether you intend to maintain it.
3. Choose **update**, **retire**, or **escalate a factual mistake**.
4. If updating, scope the smallest release that restores credible current support.
5. Test every device and dependency on which the app is actually available.
6. Submit early enough to respond to App Review.
7. Verify the app's storefront availability and preserve the decision record.

## Confirm why Apple flagged the app

Apple says the possible-removal notice applies when both of these conditions are true:

- The app has not been updated within the last three years.
- It has not met Apple's minimal download threshold, meaning no downloads or extremely few downloads during a rolling 12-month period.

Apple does not publish a numeric threshold. Your own downloads chart can help with the maintain-or-retire decision, but it cannot reproduce or disprove Apple's internal eligibility test. Treat the notice in App Store Connect as the authoritative trigger.

There is one urgent exception: Apple says apps that crash on launch are removed immediately. If the notice or storefront state points to a launch crash rather than the standard 90-day path, treat it as an incident and start with the crash on supported production devices.

Create a receipt before changing anything:

```text
App:
Bundle ID:
Current public version:
Notice received:
Apple's stated reason:
Update deadline:
Current storefront state:
Apple Developer Program membership owner:
Decision owner:
Evidence or correspondence attached:
```

Keep the original message and timestamps. Do not copy credentials, signing keys, or customer data into the record.

## Diagnose the app before choosing a response

An old release date does not tell you how much work the app needs. Run a short diagnostic that separates storefront evidence, product obligations, and technical health.

| Question | Evidence to collect | Why it changes the plan |
| --- | --- | --- |
| Does the public build launch and complete its core job? | Fresh install and upgrade tests on real compatible devices | A broken core path needs repair, not a cosmetic version bump |
| Where can customers download or run it? | App Store availability plus iPhone-on-iPad, Apple silicon Mac, or Apple Vision Pro compatibility where applicable | The true test surface may be broader than the Xcode target list |
| Which external dependencies can fail? | Login, API, domain, certificate, sync, purchase, and support checks | A successful launch does not prove the app still delivers its promise |
| Are there current customers or paid obligations? | Comparable App Store Connect periods, sales records, subscriptions, support, and reviews | Low discovery does not erase existing obligations |
| Can you support the app after this update? | Named owner, maintenance budget, service horizon, and next review date | One rescue release is not a maintenance strategy |

Apple's [Analytics dashboard](https://developer.apple.com/help/app-store-connect-analytics/overview/analytics-dashboard/) can segment supported metrics by dimensions such as app version, device, platform version, and region. Usage data only includes people who agreed to share it and appears after privacy thresholds are met. A blank chart is missing evidence, not proof of zero use. The [App Store Connect analytics guide](/blog/app-store-connect-analytics/) explains how to compare periods without overstating sparse data.

End the diagnostic with a written finding:

```text
Observed:
The public build completes its core timer flow on the tested devices.

Broken:
The support URL is dead and the settings screen clips in iPhone-on-iPad mode.

Unknown:
No current owner has verified purchase restoration.

Decision:
Update, after the support page and purchase test pass.
```

This makes the release scope traceable to evidence instead of to a vague instruction to “modernize the app.”

## Choose update, retire, or challenge a factual mistake

Use three branches rather than starting a build automatically.

### Update

Choose **update** when the app still has a supportable customer promise and you can test it properly. Define the release around observed problems, current platform behavior, and current review requirements. A maintenance update might repair a launch or dependency failure, adapt a layout, update required metadata, replace an obsolete API, or restore a broken support path.

Do not assume that rebuilding unchanged code with a new version number is enough. Apple's process evaluates whether apps function as expected, follow current App Review Guidelines, and are up to date. The release needs defensible evidence that the app still works for the people who can obtain it.

### Retire

Choose **retire** when you cannot responsibly maintain the app or its service obligations. That decision needs its own plan for current users, data, purchases, subscriptions, support, and external services. Apple's outdated-app action does not complete those tasks for you.

Use the [iOS app sunset checklist](/blog/ios-app-sunset-checklist/) to sequence customer and dependency work. Do not delete the App Store Connect record just to clear the notice; Apple says an app removed through App Store Improvements remains in your account and its name stays associated with it.

### Challenge a factual mistake

If the notice identifies the wrong app, ignores a recent approved update, or contains another concrete discrepancy, preserve the evidence and use the response or appeal path Apple provides. State the exact record, date, version, or storefront fact you believe is wrong. An appeal should not replace a maintenance plan when the app is accurately identified.

## Scope the smallest defensible maintenance update

Start with a release boundary, not a modernization wishlist:

```text
Release goal:
Keep the app's current core promise working on every device where it is available.

Must fix:
- Confirmed launch, core-flow, dependency, and compatibility failures
- Current privacy, support, and App Review blockers

Must verify:
- Fresh install and upgrade
- Purchases, login, sync, and data paths that the app offers
- Store metadata and support URLs

Explicitly deferred:
- New features
- Broad visual redesign
- Unrelated refactors
```

The phrase “smallest defensible” does not mean “fewest changed lines.” It means the smallest scope for which you can show that the public promise is current and testable. If a deprecated backend makes the core experience unreliable, replacing that dependency belongs in scope even when it is larger than a UI fix.

Put each requirement into a named version with an owner and observable completion evidence. The [iOS release management workflow](/blog/ios-app-release-management/) provides a version-scoped structure for build, metadata, review, and follow-up work.

## Test where the app can actually run

Apple says App Review tests on real devices under real-world network conditions. It also warns that an iPhone app may remain available on iPad in compatibility mode, and compatible iPhone or iPad apps may run on Apple silicon Macs or Apple Vision Pro. Removing a supported destination in Xcode does not necessarily remove distribution to that device type.

Build a matrix from actual availability rather than from the device on your desk:

| Surface | Minimum evidence |
| --- | --- |
| Fresh install | Launch, onboarding, permissions, and first successful core action |
| Upgrade from public version | Preserved data, migrations, authentication, and settings |
| Every available device class | Layout, orientation, input, and optional-hardware fallback |
| Real network conditions | Offline, slow response, expired session, and service error behavior |
| Paid features | Purchase, entitlement, restore, and failure handling where applicable |
| External services | API, domain, certificate, email, support, and privacy URLs |
| Store listing | Screenshots, description, privacy answers, age rating, and support details match the build |

Use simulators for breadth, but do not stop there. Apple's [compatible-device testing guidance](https://developer.apple.com/help/app-review/before-submitting-for-review/test-compatible-devices/) explicitly calls for real-device testing on each platform where the app can be used. TestFlight can widen device coverage, but tester activity is evidence only for the builds and paths actually exercised.

Record failures as release tasks, not as notes hidden in a test chat. Retest the exact failing configuration after the fix.

## Submit early and monitor the review

Apple says developers receiving this notice are asked to submit an update within 90 days. That is a submission window, not a recommended day to upload. Leave time for build processing, missing metadata, App Review questions, a rejected build, and a corrected submission.

Before submitting:

- Select the tested build for the intended version.
- Verify required metadata and review information.
- Explain non-obvious setup, hardware, login, or service requirements.
- Confirm that every claim in the release notes exists in the selected build.
- Save the submission time, version, build, and App Store Connect state.

Apple's [submission instructions](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-app/) require the build, metadata, and complete review information before the submission is sent to App Review. If Apple asks a question, answer from the test record and current build rather than promising an unverified fix.

After approval, verify the live product page in representative storefronts and install the public build. Approval is not evidence that your own backend, purchase, account, or support checks still pass in production.

## If Apple already removed the app

For an app removed through App Store Improvements, Apple says:

- There is no time limit to submit an update after removal, as long as your Apple Developer Program membership is active.
- The app can return after an update is submitted and approved.
- The app remains in your developer account, and its name does not become available to another developer through this removal.
- Current users retain access, and Apple's removal itself does not interrupt their use or in-app purchases.

That last point describes Apple's storefront action, not the health of services you control. An installed app can still fail when an API, certificate, domain, account system, or paid entitlement path is broken. Test the current-user path while preparing the update.

Use this recovery record:

```text
Removed from storefront:
Current-user impact tested:
Blocking defect:
Recovery version and build:
Submitted:
App Review result:
Returned to storefront:
Representative storefronts checked:
Public build installed and verified:
Remaining customer obligations:
```

Do not create a replacement app record. Apple's process preserves the existing record; use it for the update unless Apple explicitly instructs otherwise.

## Track the decision in LaunchBuddy without overstating the integration

LaunchBuddy can keep the affected app, a maintenance release, version-scoped tasks, submission checks, and project notes together across iPhone, iPad, and Mac. Pro adds custom checklists and selected App Store Connect analytics when API credentials are configured.

LaunchBuddy does not receive or resolve Apple's outdated-app notice, reproduce Apple's unpublished download threshold, test the binary, submit the build, appeal a removal, or guarantee that the app will remain available. App Store Connect and Apple's correspondence remain authoritative.

For a multi-app portfolio, record the notice as a dated maintenance trigger, then compare the app's customer evidence and obligations with the work required to support it. The [indie app portfolio management guide](/blog/indie-app-portfolio-management/) can help separate a justified maintenance release from an app that needs a deliberate exit review.

The useful outcome is not merely clearing a warning. It is proving that the app still has an owner, a working customer promise, and a supportable next state. <a href="https://apple.co/3iFcjjW">Download LaunchBuddy to organize the maintenance release and its submission checks</a>.
