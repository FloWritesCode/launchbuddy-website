---
title: "App Store Compatible Device Testing Checklist"
description: "Build a distribution-first device matrix, test the exact release build on real hardware, cover compatibility modes, and save useful App Review evidence."
pubDate: 2026-12-18
---

**Before submitting to the App Store, test the exact release build on a real device for every Apple platform where customers can use it, including compatibility modes such as an iPhone app on iPad, Apple silicon Mac, or Apple Vision Pro when applicable.** Use simulators for broader coverage and TestFlight to reach hardware you don't own, but don't treat either one as proof that an untested device path works.

The important word is *available*. Your Xcode target list may not describe the app's complete distribution surface. Apple notes that an iPhone app can still be downloaded on iPad in compatibility mode when it doesn't depend on iPhone-only capabilities, even if iPad isn't a supported destination in Xcode.

This checklist starts with where the build can actually be downloaded, turns that inventory into a test matrix, and ends with a release record you can use during App Review.

## 1. Inventory every place the app can run

Start with the exact version and build you intend to submit. Then list the native platforms, device families, and compatibility modes that apply to that build.

| Distribution surface | Include it when | Verify in |
| --- | --- | --- |
| iPhone | The app supports iPhone | Xcode build settings and the uploaded build |
| iPad | The app supports iPad natively | Xcode build settings and the uploaded build |
| iPhone app on iPad | The iPhone app can run in iPad compatibility mode | The app's genuine required-device capabilities and a real iPad |
| Apple silicon Mac | The iPhone or iPad app is offered on the Mac App Store | App Store Connect Pricing and Availability |
| Apple Vision Pro | The compatible iPhone or iPad app remains available there | App Store Connect Pricing and Availability |
| Other native Apple platforms | The submitted app includes that platform or companion experience | Xcode, the app record, and the uploaded build |

Apple's [compatible-device guidance](https://developer.apple.com/help/app-review/before-submitting-for-review/test-compatible-devices/) warns that removing or omitting a supported destination in Xcode doesn't necessarily stop distribution to that device type. Don't turn `UIRequiredDeviceCapabilities` into a preference switch either: Apple says to use it only for genuine hardware dependencies.

For Mac and Vision Pro, check the app-level availability controls rather than guessing from the iOS build. If either surface applies, use the dedicated [Apple silicon Mac release checklist](/blog/iphone-app-apple-silicon-mac/) or [Apple Vision Pro compatibility checklist](/blog/iphone-ipad-app-apple-vision-pro/) for its TestFlight and availability details.

The output of this step should be a distribution receipt:

```text
App:
Version and build:
Native destinations:
Compatibility modes:
Minimum OS by surface:
Required hardware capabilities:
App Store Connect availability checked on:
Owner:
```

## 2. Turn the inventory into a risk-based matrix

“Test on iPhone and iPad” is too vague to reproduce. Give every row a device, OS, build, path, and expected result.

```text
Surface:
Device model:
OS version:
Version and build:
Install path: TestFlight / App Store / Xcode
Install state: clean / upgrade
Network state:
Account and entitlement state:
Input and orientation:
Critical path:
Expected result:
Observed result:
Evidence:
Decision: pass / fix and retest / restrict availability
```

Choose rows by risk, not by trying to own every model Apple has shipped. Apple's instruction is to test on each *platform* where the app can be used. Within a platform, add representative rows when hardware, screen, OS, or user state changes the outcome.

At minimum, cover:

- the oldest OS version the submitted build supports;
- a current OS version;
- the smallest and largest layouts that materially change the interface;
- every supported orientation;
- touch, pointer, keyboard, or spatial input that a distribution surface introduces;
- clean install and upgrade from the current public version;
- signed-out, signed-in, free, paid, or restored states that expose different paths;
- required hardware and the fallback when optional hardware is missing.

Add a row when a dependency creates a new failure mode. A camera-first app needs more hardware coverage than a static reference app. A document app may need more window, keyboard, file-provider, and upgrade coverage.

## 3. Use four test layers without confusing their evidence

Each layer answers a different question:

1. **Simulator breadth:** Does the interface and basic behavior survive more screen sizes, orientations, and OS versions?
2. **Real-device release pass:** Does the exact candidate work with real hardware, permissions, storage, lifecycle events, and network conditions?
3. **TestFlight coverage:** Can trusted testers exercise additional device and account combinations on the distributed beta?
4. **Live smoke test:** After release, can a customer discover, install or update, and complete the primary path on each intended storefront surface?

Apple explicitly asks developers to run the app on real devices, not only simulated environments. A simulator pass is useful evidence, but it doesn't replace the real-device row.

TestFlight widens coverage, but an install or session doesn't prove a workflow passed. Give each tester a build-specific brief and require a result for named paths. The [TestFlight release-management guide](/blog/testflight-release-management/) explains how to keep tester findings attached to the candidate instead of mixing feedback from several builds.

## 4. Run the same critical paths on every applicable surface

Define a small release contract before testing. These are the actions that must work wherever the app is distributed.

Typical critical paths include:

- install, first launch, and onboarding;
- sign in, sign out, account recovery, and account deletion when applicable;
- create, read, edit, sync, and delete for the app's core data;
- purchase, restore, entitlement refresh, and paywall dismissal when applicable;
- permission request, denial, later enablement, and a truthful no-hardware fallback;
- links, document handoffs, sharing, notifications, widgets, or extensions used by the core experience;
- backgrounding, interruption, relaunch, and low-connectivity recovery;
- update from the current public build without losing required state.

Keep the contract short enough to repeat. Put lower-risk feature checks in surface-specific rows rather than making every device run the entire regression suite.

Test real-world network states too. Apple's App Review guidance describes evaluation on real devices connected to networks under real-world conditions. At minimum, check a normal connection, a constrained or interrupted connection, and recovery after connectivity returns. The expected result can be a clear unavailable state; it can't be a crash, data loss, or an endless spinner.

## 5. Test compatibility modes as distinct environments

A compatibility mode is not merely another screen size.

### iPhone app on iPad

Run the iPhone app on a physical iPad when Apple can distribute it there. Check both orientations your app permits, keyboard appearance, sheets, popovers, media pickers, permission prompts, and features that assume iPhone hardware. If optional hardware isn't present, provide a usable alternative or a clear explanation.

Removing iPad from Xcode's supported destinations alone doesn't remove this test obligation. If the app genuinely requires iPhone-only hardware, document that dependency and configure the required-device capability accurately.

### iPhone or iPad app on Apple silicon Mac

Check mouse or trackpad input, keyboard access, window behavior, permissions, links, files, purchases, and any touch-only gesture. Apple controls production availability at the app level, while TestFlight Mac access is enabled per tester group. Test the candidate before keeping it available or making Apple's compatibility verification.

### iPhone or iPad app on Apple Vision Pro

Check input, window behavior, permissions, sign-in, purchases, and hardware-dependent features in the actual visionOS environment. Apple makes eligible compatible apps available there unless you change availability, with exceptions documented in its [Vision Pro availability guidance](https://developer.apple.com/help/app-store-connect/manage-your-apps-availability/manage-availability-of-iphone-and-ipad-apps-on-apple-vision-pro/). A simulator-only result isn't enough for the final compatibility decision.

For each mode, finish with one disposition:

- **Keep available:** critical paths pass and the fallback behavior is honest.
- **Fix and retest:** a release-blocking path fails but is repairable.
- **Restrict availability:** a core dependency can't work safely on that surface and Apple provides an applicable availability control or genuine capability restriction.

Record who made the decision and which build supports it.

## 6. Preserve failures as reproducible release work

Don't reduce a failure to “broken on iPad.” Capture enough context for someone else to reproduce and verify the fix:

```text
Build:
Device and OS:
Compatibility mode:
Install and account state:
Network:
Orientation and input:
Steps:
Expected:
Observed:
Severity:
Decision:
Retest device, OS, and build:
```

Block the release when the primary promise fails, data can be lost, an entitlement is wrong, required access is unavailable, or the app crashes. A cosmetic issue may be deferrable, but save the acceptance reason and the exact affected surface.

Retest on the same configuration that failed. Then run the shared critical path once more so a narrow fix doesn't create a new regression.

## 7. Give App Review a concise device receipt

Apple's [complete-review guidance](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review/) asks developers to list the device models and OS versions tested. It also asks for required-hardware details and says hardware-dependent apps must provide a video, not a screen recording, showing the app running on a physical Apple device and interacting with that hardware.

Summarize the relevant evidence in App Review notes:

```text
Tested build: 4.2 (301)
Tested devices and OS versions:
- iPhone [model], iOS [version]
- iPad [model], iPadOS [version], including iPhone compatibility mode
- Mac [model], macOS [version], if available there
- Apple Vision Pro, visionOS [version], if available there

Required hardware:
Demo account or special setup:
Non-obvious test path:
Known limitation and safe fallback:
```

Only list tests you actually completed. Link or attach required supporting material through Apple's designated review fields; don't turn the notes into an unstructured test log. For account access and reviewer instructions, use the [App Review notes guide](/blog/app-review-notes/).

## Copyable compatible-device testing checklist

```text
Distribution inventory
[ ] Freeze the intended version and build
[ ] Record every native destination
[ ] Check iPhone-on-iPad compatibility
[ ] Check Apple silicon Mac availability
[ ] Check Apple Vision Pro availability
[ ] Record genuine required-device capabilities

Matrix
[ ] Add a row for every applicable platform and compatibility mode
[ ] Cover oldest supported and current OS versions
[ ] Cover materially different layouts, orientations, and inputs
[ ] Define a build-specific critical path
[ ] Assign a real device and tester to every release row

Execution
[ ] Use simulators for breadth
[ ] Run the exact candidate on real hardware
[ ] Test clean install and upgrade
[ ] Test required permissions, hardware, and safe fallbacks
[ ] Test account, data, purchase, and restoration states when applicable
[ ] Test interruption, constrained network, and recovery
[ ] Use TestFlight for additional hardware coverage

Evidence
[ ] Record device, OS, build, state, result, and evidence
[ ] Turn each blocker into a reproducible task
[ ] Retest the original failing configuration
[ ] Choose keep, fix, or restrict for every compatibility mode
[ ] Add tested devices and special setup to App Review notes

After release
[ ] Verify discovery, install or update, and the primary path
[ ] Carry the matrix forward to the next version
```

## Keep the checklist attached to the release

LaunchBuddy can organize the matrix as tasks on the exact app version and add default App Store submission checks to a release. Custom reusable checklists require Pro. It doesn't inspect the binary, run device tests, change Apple's availability settings, or certify compatibility; Xcode, App Store Connect, TestFlight, and your recorded hardware results remain authoritative.

If you want each device pass and retest tied to the version it protects, <a href="https://apple.co/3iFcjjW">download LaunchBuddy and add the checklist to your next release</a>.
