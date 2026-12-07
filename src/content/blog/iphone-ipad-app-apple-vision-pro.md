---
title: "iPhone and iPad App on Apple Vision Pro: Release Checklist"
description: "Test a compatible iPhone or iPad app on Apple Vision Pro, choose whether to keep it available, and plan the handoff to a native visionOS version."
pubDate: 2026-12-07
---

**Your iPhone or iPad app can be available on Apple Vision Pro without a separate visionOS build. After the Account Holder accepts the updated Apple Developer Program License Agreement, Apple makes eligible compatible apps available there by default unless you opt out.** Before leaving that distribution path enabled, test the specific iOS build in visionOS, check hardware-dependent features and critical customer journeys, enable a Vision Pro TestFlight group, and record a keep-available or opt-out decision.

Use this short release checklist:

1. Confirm that the app isn't blocked by the Kids category or an existing native visionOS version.
2. Record the exact iOS version and build under review.
3. Audit features that depend on device hardware, unavailable frameworks, or background behavior.
4. Run the compatible app in Simulator, then test release-critical paths on Apple Vision Pro.
5. Enable **Test iPhone and iPad apps on Apple Vision Pro** for a dedicated TestFlight group.
6. Choose explicitly: keep available, fix and retest, or opt out.
7. Apply the app-level availability setting and verify the customer-facing result.
8. Revisit the decision for every release and before adding a native visionOS platform.

This is a compatibility release, not a native visionOS launch. The existing app still links against the iOS SDK and keeps its iPhone or iPad appearance in a window. A native visionOS version is a separate platform build with different capabilities and a consequential App Store handoff.

## 1. Identify the distribution path before testing

Start by naming what Apple Vision Pro users would receive:

| Path | Binary | Store control | Release consequence |
| --- | --- | --- | --- |
| Compatible iPhone or iPad app | Existing iOS build | **iPhone and iPad Apps on Apple Vision Pro** availability | App-level choice that applies to all iOS versions |
| Native visionOS app | Separate visionOS target and build | visionOS platform in the same App Store Connect record | Publishing it replaces the compatible iOS app on Apple Vision Pro |

Apple's [availability documentation](https://developer.apple.com/help/app-store-connect/manage-your-apps-availability/manage-availability-of-iphone-and-ipad-apps-on-apple-vision-pro/) names two hard boundaries:

- Apps that have been in the Kids category can't be made available on visionOS.
- If the app already supports visionOS through universal purchase, the compatible-iOS availability option isn't available.

Don't try to solve either condition with a testing-group change. The first is an eligibility boundary. The second means the native visionOS platform already owns distribution on Apple Vision Pro.

Create a release receipt before touching the checkbox:

```text
App:
iOS version and build:
Current Apple Vision Pro availability:
Kids category now or previously: yes / no
Native visionOS platform present: yes / no
TestFlight group:
Vision Pro hardware and visionOS version:
Release owner:
Decision due:
```

Tying the decision to a build matters. The availability switch applies to the whole app, but compatibility evidence belongs to the code customers will receive.

## 2. Audit the app before opening Simulator

Apple says many iPhone and iPad apps run unmodified in visionOS, but some frameworks and hardware-dependent features behave differently or aren't available. Make a feature inventory instead of treating a successful launch as a compatibility test.

Start with the app's primary promise. For each critical journey, record its dependencies and fallback:

| Journey | Dependency to inspect | Acceptable visionOS result |
| --- | --- | --- |
| Create the app's main content | Camera, location, motion, files, or another input | Journey completes, or a clear alternative preserves the core task |
| Sign in and manage an account | System prompts, browser handoff, passkeys, or external app | User returns to the correct signed-in state |
| Buy or restore access | StoreKit product, account, and entitlement state | Purchase and restore produce the intended access |
| Open shared content | Universal link, document, share sheet, or custom URL | Content opens without a dead end or lost state |
| Receive time-sensitive updates | Notifications or background behavior | User-facing behavior matches the product promise |
| Complete the main interaction | Adaptive layout and standard or custom gestures | Controls remain reachable and understandable |

Apple's [compatible-app guidance](https://developer.apple.com/documentation/visionos/making-your-app-compatible-with-visionos) specifically calls for availability checks, graceful error handling, adaptive layouts, and truthful alternatives when a feature isn't present. Device-camera capture is one concrete risk: Apple says the device cameras aren't available to a compatible app, although continuity camera and persona capture support narrower alternatives.

Don't turn that example into a universal opt-out rule. A note-taking app might disable new camera capture while still letting someone choose an existing image. A camera-first scanner may lose its primary purpose and should probably opt out until it has a viable path. Judge the customer promise, not the number of unavailable features.

Write the disposition threshold before testing:

```text
Keep available when:
- Every primary journey completes
- Missing hardware has a truthful fallback
- Purchases, accounts, and stored data remain correct
- No issue creates data loss, false entitlement, or an inaccessible core action

Opt out when:
- The app's primary purpose depends on unavailable behavior
- A critical journey has no safe fallback
- Release-critical behavior requires device-only testing the team can't perform
```

## 3. Run a two-stage compatibility test

Apple's current Xcode guidance says Xcode 15 and later adds a **Designed for iPad** runtime destination for iOS projects. Use it for fast iteration, but don't let Simulator close the release gate. Apple notes that some features can only be tested on a device.

### Stage A: Simulator preflight

Run the release branch or candidate code in the Designed for iPad destination and check:

- Launch, first-run state, and migration from existing local data
- Layout at every window size the app supports
- Scrolling, selection, text input, menus, sheets, and alerts
- Empty, loading, offline, permission-denied, and error states
- Unknown-device assumptions in layout or feature-routing code
- Graceful handling for every unavailable capability in the audit

Simulator is best used to find deterministic failures early. It doesn't establish that hardware, store, account, permission, and external handoff paths work on a shipping device.

### Stage B: Apple Vision Pro release pass

Install the selected build through TestFlight on Apple Vision Pro and run a focused matrix:

| Area | Pass condition | Evidence to save |
| --- | --- | --- |
| Install and update | Intended build installs and an existing supported build updates without losing required state | From/to build and result |
| Input and focus | Primary actions work with eyes, hands, and any supported keyboard or pointer path | Completed journey and blocked control, if any |
| Window and presentation | Content remains usable across tested window states; sheets and system UI return correctly | Tested states and result |
| Hardware fallback | Every unavailable feature is hidden, disabled, or explained without blocking unrelated work | Feature and observed fallback |
| Account and data | Sign-in, sign-out, create, edit, sync, and delete paths preserve the intended state | Account state and result |
| Purchases | Products load and applicable buy, restore, and entitlement paths work | Store environment and result |
| Links and files | Required URLs, documents, share flows, and external handoffs return safely | Trigger and destination |
| Accessibility | Supported text sizing, VoiceOver, keyboard, and other declared paths remain usable | Setting and result |

Apple documents that in-app purchases, subscriptions, capabilities and entitlements, on-demand resources, and app thinning continue to work for compatible apps. That means they deserve testing; it doesn't mean a particular app's implementation is automatically correct.

When a test fails, preserve enough context to reproduce it:

```text
iOS version and build:
Vision Pro model and visionOS version:
Account and entitlement state:
Window and input state:
Steps:
Expected:
Observed:
Customer impact:
Decision: fix / provide fallback / opt out
Retest owner:
```

## 4. Create a dedicated Vision Pro TestFlight lane

Apple controls compatible-app beta access at the TestFlight group level. In App Store Connect:

1. Open the app and select **TestFlight**.
2. Select the intended tester group.
3. Open the group's **Settings** tab.
4. Under **Test iPhone and iPad apps on Apple Vision Pro**, select **Enable**.
5. Confirm that the selected build and intended testers are assigned.

Those steps come from Apple's [Vision Pro TestFlight instructions](https://developer.apple.com/help/app-store-connect/test-a-beta-version/test-iphone-and-ipad-apps-on-apple-vision-pro/). Use a dedicated group so a device-specific pass has an identifiable audience, build, and result.

The group setting answers only whether those testers can install compatible builds on Apple Vision Pro. It doesn't change production availability and doesn't prove the app works. Keep build selection, feedback routing, and sign-off in the wider [TestFlight release-management workflow](/blog/testflight-release-management/).

## 5. Choose keep available, fix, or opt out

Turn the test results into one of three decisions:

### Keep the app available

Choose this when every primary journey passes and nonessential limitations have an honest fallback. Save the tested build, device, known limitations, and next-release retest trigger.

### Fix and retest before deciding

Use this when the compatible path is viable but the current build has a correctable blocker. The production switch is app-wide, so don't leave a known broken release available merely because a previous build passed.

### Opt out

Opt out when the app's core value depends on unavailable behavior, a critical path is unsafe, or you can't maintain credible device testing. Apple's [platform assessment guidance](https://developer.apple.com/documentation/visionos/determining-whether-to-bring-your-app-to-visionos) specifically identifies camera-first, navigation, and extension-container apps as categories that deserve extra scrutiny.

Opting out isn't a full rollback for existing customers. Apple says people who already downloaded the compatible app can continue to run it, but they can't download it again or receive iOS-app updates on Apple Vision Pro. Record that support consequence before changing availability.

## 6. Apply and verify Apple Vision Pro availability

An Account Holder, Admin, or App Manager can change the setting:

1. In App Store Connect, open the app.
2. Select **Pricing and Availability**.
3. Find **iPhone and iPad Apps on Apple Vision Pro**.
4. Under **Apple Vision Pro Availability**, select or deselect **Make this app available on Apple Vision Pro**.
5. Select **Save**.

The choice applies to every version of the iOS app. After saving, close the release with two different checks:

- **Official state:** App Store Connect shows the intended app-level selection.
- **Customer state:** after the availability change has propagated and the intended version is live, the compatible app is discoverable and installable on Apple Vision Pro when kept available, or no longer offered to a new customer when opted out.

For a keep-available decision, install or update from the customer-facing path and rerun a short production smoke test. For an opt-out, also update support material and preserve the existing-customer consequence in the release notes for your team.

Finish the remaining build, metadata, review, and release controls with the [App Store Connect release checklist](/blog/app-store-connect-release-checklist/).

## 7. Plan the native visionOS handoff separately

Improving the compatible app and creating a native visionOS app are different projects. A native app uses a visionOS target and can adopt the platform's standard appearance, spatial interface, 3D content, or immersive experiences.

If you add visionOS to the existing app record, Apple's universal-purchase rules apply. Publishing the native visionOS version replaces the compatible iOS version on Apple Vision Pro, and current users automatically receive the visionOS update there.

Treat that as an update migration. Before submitting the first native version, verify:

- Account, local-data, and cloud-data continuity
- Purchases, subscriptions, and entitlement restoration
- URL, document, and handoff behavior
- Feature differences between the compatible and native versions
- Native screenshots, description, support copy, and App Review notes
- Update behavior from the last compatible iOS build

The [universal purchase guide](/blog/app-store-universal-purchase/) covers the shared record, bundle ID, platform metadata, and irreversible platform consequences. Don't add a visionOS platform as a placeholder before the native build and migration plan are ready.

## Copyable iPhone-and-iPad-app-on-Vision-Pro checklist

```text
Eligibility and scope
[ ] Record the exact iOS version and build
[ ] Record current Apple Vision Pro availability
[ ] Confirm the app has never been in the Kids category
[ ] Confirm whether a native visionOS platform already exists

Compatibility audit
[ ] List every release-critical customer journey
[ ] Map hardware, framework, background, and input dependencies
[ ] Define a clear fallback for unavailable nonessential features
[ ] Define keep-available and opt-out thresholds before testing

Preflight
[ ] Run the candidate in the Designed for iPad destination
[ ] Test adaptive layout, system UI, errors, and unavailable features
[ ] Resolve unknown-device assumptions

TestFlight and device pass
[ ] Create or select a dedicated Vision Pro tester group
[ ] Enable iPhone and iPad app testing on Apple Vision Pro
[ ] Assign the selected candidate build
[ ] Install it through TestFlight on Apple Vision Pro
[ ] Pass input, window, account, data, purchase, and handoff checks
[ ] Save reproducible evidence for every blocker

Release decision
[ ] Choose: keep available / fix and retest / opt out
[ ] Record known limitations and the decision owner
[ ] Apply the app-level setting in Pricing and Availability
[ ] Verify App Store Connect state and the customer-facing result
[ ] Add a Vision Pro retest to the next release

Native visionOS future
[ ] Treat the first native version as an update migration
[ ] Test account, data, purchase, and update continuity
[ ] Verify native product-page copy and assets
```

## Where LaunchBuddy fits

LaunchBuddy can keep the compatibility audit, exact-build test tasks, decision owner, and future retest attached to the iOS release. Release planning, taskboards, and default App Store submission checklists are available on the Free plan within its two-app and two-release limits. Pro adds reusable custom checklists.

LaunchBuddy doesn't inspect an iOS binary, run the app in Simulator, enable a TestFlight group, test on Apple Vision Pro, change App Store availability, or add a native visionOS platform. Xcode, App Store Connect, TestFlight, and the result on physical hardware remain authoritative.

Make the platform decision part of the release instead of an inherited default: <a href="https://apple.co/3iFcjjW">download LaunchBuddy and add the Vision Pro checks to your next version</a>. Saving them as a reusable custom checklist requires Pro.
