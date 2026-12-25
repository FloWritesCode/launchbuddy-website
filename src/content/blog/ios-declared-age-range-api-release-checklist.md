---
title: "iOS Declared Age Range API Release Checklist"
description: "Ship the iOS Declared Age Range API with correct age gates, regulated-region handling, significant-change consent, Sandbox tests, and reviewer evidence."
pubDate: 2026-12-25
---

**Use this iOS Declared Age Range API release checklist to verify the entitlement, age-range request, the documented response states your app handles, regional requirements, significant-update consent, revocation handling, Sandbox evidence, and App Review handoff.** Run it against the exact build you plan to ship.

Keep this work separate from the App Store age rating. The rating describes the app's content and capabilities, while this API gives your app a privacy-preserving age range at runtime.

The API doesn't return a birthdate. Your app supplies up to three meaningful age gates, and the system returns the range containing the person when age information is shared. In regulated regions, Apple may use legally required gates instead of the ones you requested. Your legal owner must decide which obligations apply and what each result means for access.

## Declared Age Range API release checklist

- [ ] Identify the feature or legal obligation that needs an age range.
- [ ] Get qualified legal review for every applicable distribution region.
- [ ] Set a minimum supported OS and build with Xcode and the SDK versions required by the features you use.
- [ ] Enable the Declared Age Range capability on every relevant target and configuration.
- [ ] Define no more than three age gates from real product decisions.
- [ ] Handle shared ranges, declined sharing where possible, request errors, and unavailable features.
- [ ] Detect current regulatory features at runtime instead of maintaining a hard-coded country list.
- [ ] Keep the App Store age rating and runtime access rules as separate records.
- [ ] Decide whether the release is a significant change under applicable law.
- [ ] Implement parental approval or adult acknowledgment when the runtime requirement calls for it.
- [ ] Restrict affected access until required consent is granted.
- [ ] Process parental-consent revocation through App Store Server Notifications V2.
- [ ] Test all applicable age, approval, location, and revocation scenarios in Sandbox.
- [ ] Verify the production release build on supported physical devices.
- [ ] Give App Review an accurate audience, regional-difference, and feature-access walkthrough.
- [ ] Save a build-specific release receipt with owners, results, and open exceptions.

This is an engineering and release-control checklist, not legal advice. Apple says developers remain responsible for their age restrictions and compliance with applicable laws.

## 1. Separate runtime age assurance from the App Store age rating

Start with two different questions:

1. **What content and capabilities does the app contain?** Answer this in the [App Store age rating questionnaire](/blog/app-store-age-rating-questionnaire/).
2. **What experience may this person access right now?** Use the Declared Age Range API and your reviewed product rules to answer this at runtime.

An 18+ App Store rating doesn't automatically remove an age-assurance obligation. Apple's [age assurance guidance](https://developer.apple.com/support/age-assurance/) says an app still needs to check age with the API in regions where that is legally required. The reverse is also true: receiving an adult range doesn't change inaccurate App Store Connect answers into accurate ones.

Write a short scope record before implementation:

```text
Feature or experience being gated:
Reason an age range is needed:
Supported platforms and minimum OS:
Distribution regions reviewed:
Product owner:
Engineering owner:
Legal or compliance owner:
Required age gates:
Behavior for each range:
Behavior when sharing is declined, unavailable, or fails:
App Store age-rating answers to recheck:
```

For social or creator features, review age gating alongside filtering, reporting, blocking, and moderation. The [user-generated content requirements checklist](/blog/app-store-user-generated-content-requirements/) covers those separate safeguards.

## 2. Verify the capability, SDK, and target configuration

Apple's [Declared Age Range documentation](https://developer.apple.com/documentation/declaredagerange) lists support from iOS 26, iPadOS 26, Mac Catalyst 26, and macOS 26. Enable **Declared Age Range** under the target's Signing & Capabilities settings. Xcode then adds the `com.apple.developer.declared-age-range` entitlement.

Don't stop at seeing the capability in one development target. Check:

- the app target that ships, plus any separate target that requests the range;
- Debug, Release, and archive entitlements;
- development and distribution signing;
- the oldest OS version on which your chosen code path can run; and
- the framework and SDK requirements for every additional feature.

The base age-range request and later regulatory APIs don't share one availability floor:

- The age-range request starts on iOS and iPadOS 26.
- Apple's current guidance requires Xcode 26.2 or later with the iOS or iPadOS 26.2 SDK or later to enable the complete set of age-assurance technologies available at that level.
- `requiredRegulatoryFeatures` and the system significant-update acknowledgment require iOS or iPadOS 26.4 or later.
- The unified `confirmed` declaration requires iOS or iPadOS 26.5 or later.

Some regional automatic-sharing behavior requires newer system versions. Recheck Apple's regional-obligations table before each release. Guard each API by its documented availability and test the fallback on every older OS version you still support.

A passing build only proves that the project compiles. Archive the release configuration and inspect the signed app's entitlements before calling the capability verified.

## 3. Turn age gates into an explicit access table

Apple's [request guide](https://developer.apple.com/documentation/declaredagerange/requesting-people-share-their-age-range-with-your-app) lets an app provide up to three thresholds, creating at most four ranges. Each resulting range must span at least two years. Pick thresholds because the product changes at those boundaries, not because three inputs are available.

For example, gates at 13, 16, and 18 can return a range below 13, 13–15, 16–17, or 18 and over. The result uses optional lower and upper bounds: a missing lower bound means the person is below the lowest requested gate, while a missing upper bound means the person meets or exceeds the highest gate.

Document decisions before writing conditional branches:

| Result | Example product decision | Evidence required |
| --- | --- | --- |
| Below the lowest gate | Use the child-safe experience; keep restricted features inaccessible | Fresh-account test and feature inventory |
| Between gates | Enable only the features approved for that range | Boundary tests at both ends of the range |
| At or above the highest gate | Enable the reviewed adult experience | Range result plus access test |
| Sharing declined | Apply the reviewed no-age-information path; don't guess an age | Decline-path test and user-facing explanation |
| Request unavailable or failed | Keep the prior safe state and offer an honest retry or support path | Offline, cancellation, and error tests |

That table is a product example, not Apple's prescribed access policy. In some regulated regions, the system supplies an age range automatically and may use different gates. Outside those regions, a person or their parent or guardian can decline sharing. Never treat “declined,” an error, and “adult” as synonyms.

Also record the `AgeRangeDeclaration` state your implementation understands. On iOS and iPadOS 26.5 or later, a confirmed range uses the unified `confirmed` value instead of the earlier per-method confirmation values. Test against the SDK and OS versions you ship rather than persisting an assumption from an older beta or sample.

Age ranges are cached for privacy. When someone crosses one of your gates, Apple says the API can continue returning the previous range until the anniversary of the original declaration unless the person updates it in Settings. Include that behavior in boundary tests instead of assuming a newly reached birthday immediately changes the result.

## 4. Detect obligations at runtime

Regional rules and platform behavior can change faster than a release checklist. Avoid a local list such as `if country == ...`. Apple's current APIs derive requirements from the person's location and account settings:

- `isEligibleForAgeFeatures` indicates that age-related obligations may apply.
- On supported systems, `requiredRegulatoryFeatures` identifies requirements such as declared-age-range sharing, parental consent for a significant app change, or adult acknowledgment.

Keep the runtime result separate from storefront, device locale, language, IP geolocation, and a profile country field. Those values aren't documented substitutes for the API.

On macOS, Apple documents that `isEligibleForAgeFeatures` returns `false`, although an app can still call `requestAgeRange`. Don't assume the iOS regulatory branch and the macOS request path behave identically.

Test what the app does when the requirements set is empty, contains one value, or contains several. A release fails this gate if a regulated path depends on a stale remote flag or if changing locale alone can bypass it.

## 5. Treat significant changes as their own state machine

Some regional laws may require approval when an update materially changes an app. Apple doesn't decide which of your product changes meet that legal definition. Its guidance tells developers to consult counsel.

For each release, record:

```text
Change introduced:
Version first containing the change:
Why it is or is not significant:
Legal decision owner and date:
Runtime regulatory features returned:
Minor flow:
Verified-adult flow:
Unverified or declined flow:
Access blocked while approval is pending:
Acknowledgment stored per person and version:
Cross-device behavior:
```

Apple's [significant-change sample](https://developer.apple.com/documentation/declaredagerange/implementing-age-assurance-and-permissions) demonstrates distinct branches. A minor can send a PermissionKit question to a parent or guardian; a verified adult may receive a system acknowledgment when required; an unverified adult is blocked in the sample until account verification. The sample is a reference implementation, not a legal determination for your app.

Use specific change text. “We made improvements” doesn't tell a parent what they are approving. Describe the affected capability, data use, communication path, or access change in plain language. Until required approval arrives, keep the affected app or feature unavailable.

## 6. Handle consent revocation beyond the device

Approval isn't permanent. Apple documents `RESCIND_CONSENT` in App Store Server Notifications V2 for a parent or guardian withdrawing a child's app consent. Your server needs to verify the signed notification, check the app and environment, restrict consent-dependent access using Apple's signed app transaction information, and let clients refresh to that durable state.

Build a revocation runbook:

1. Verify and parse the server notification using Apple's current server-notification guidance.
2. Check the bundle ID and environment before changing access.
3. Use the notification UUID to identify duplicates, and make the restriction idempotent so retries don't corrupt state.
4. Remove or block consent-dependent capabilities immediately.
5. Invalidate cached client access and refresh signed-in devices.
6. Show accurate, age-appropriate status instead of a generic failure.
7. Preserve a minimal operational record without copying sensitive age data into release notes.

Apple also says the system prevents the app from launching after a parent or guardian revokes consent. Test that platform behavior as well as server processing. Don't mark this item complete because the endpoint returned a success status; the release evidence should show that the Sandbox notification was verified and the test account lost the consent-dependent access.

## 7. Run the age-assurance Sandbox matrix

Apple's [Sandbox testing guide](https://developer.apple.com/documentation/storekit/testing-age-assurance-in-sandbox) supports age ranges, location-based restrictions, approval changes, and consent revocation. On a device with Developer Mode enabled, use the Sandbox Apple Account settings under **Settings → Developer**. App Store Connect can also configure test scenarios.

At minimum, test the current documented cases that fit your app:

| Scenario | What to verify |
| --- | --- |
| Under 13, confirmed, significant change approved | Returned bounds and declaration, child experience, approved access |
| 13–15, confirmed, significant change approved | Middle-range policy and approval transition |
| 16–17, confirmed, significant change declined | Restricted access remains restricted after denial |
| 18+, self-declared, no significant change | Adult path handles a non-confirmed declaration correctly |
| 18+, confirmed, significant change applicable | Adult acknowledgment path, without requesting parental permission |
| Network or request failure | Existing access isn't accidentally broadened |
| Consent revoked | Sandbox `RESCIND_CONSENT` reaches the server and removes dependent access |

Apple's published Sandbox table doesn't include a dedicated declined-sharing preset. Test `declinedSharing` separately with a suitable nonregulated account and sharing setting; no age should be inferred, and the reviewed fallback should remain usable.

For revocation, Apple instructs testers to enter the app's bundle ID under **Revoke App Consent**. With App Store Server Notifications V2 configured, the Sandbox server notification includes app data such as the bundle ID and environment.

Run boundary tests against the exact release build, not only a local debug build. Save the build number, device, OS, Sandbox scenario, expected state, actual state, server result, and evidence location. Use synthetic accounts and safe identifiers; don't put a child's personal data or production credentials in a project task.

## 8. Prepare the App Review handoff

Apple says age assurance doesn't create a separate App Review process. The ordinary submission still needs enough context to review the app accurately. Apple's [complete-review guidance](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review/) asks for the intended audience, significant changes, tested devices and OS versions, external services, regional differences, and working accounts.

Adapt this private reviewer note:

```text
Version and build:
Intended audience:
Age-dependent feature:
Supported devices and OS versions tested:
Regional behavior:

Review path:
1. Start from:
2. Request or share:
3. Expected age-appropriate result:

Significant change in this version:
Expected approval or acknowledgment behavior:
Demo account or test setup:
External service required:
Review contact:
```

Verify every step against the selected build. Don't put Sandbox credentials, production age records, or private server links in a public issue or general project note. For other non-obvious review paths, use the [App Review notes guide](/blog/app-review-notes/).

## 9. Close with a release receipt

A useful completion record proves more than “age API done”:

```text
App, version, and build:
Capability and signed entitlement checked:
SDK and minimum-OS decision:
Age gates and access table approved:
App Store age rating rechecked:
Regulatory-feature branches tested:
Significant-change decision and owner:
Parental approval and adult acknowledgment results:
Declined, unavailable, and error results:
Consent-revocation result:
Sandbox matrix:
Physical-device release-build result:
App Review notes verified:
Open exceptions and release decision:
Approved by and date:
```

Attach that receipt to the version's [App Store Connect release checklist](/blog/app-store-connect-release-checklist/). Reopen it when age gates, account behavior, social or creator features, regions, supported OS versions, consent rules, or server-notification handling changes.

## Where LaunchBuddy fits

LaunchBuddy can track entitlement verification, implementation work, the legal decision, Sandbox matrix, reviewer-note preparation, and final sign-off as release work. The Free plan includes release planning, taskboards, iCloud sync, and default App Store submission checklists within its one-app and two-release-per-app limits. Pro adds unlimited apps and releases plus custom reusable checklists.

LaunchBuddy doesn't add the entitlement, call or implement the API, inspect age responses, determine legal obligations, request parental consent, receive server notifications, run Sandbox tests, edit App Store age ratings, or guarantee approval. Xcode, the shipped app and server, App Store Connect, Apple's documentation, and qualified counsel remain authoritative.

<a href="https://apple.co/3iFcjjW">Use LaunchBuddy to attach this Declared Age Range API release checklist to your next build</a>.
