---
title: "App Store Guideline 2.5.4 Background Modes Rejection"
description: "Fix a Guideline 2.5.4 rejection: audit shipped background modes, remove unused declarations, test legitimate work, and reply with evidence."
pubDate: 2026-12-31
---

**An App Store Guideline 2.5.4 rejection means Apple believes your app is using a background service for something other than that service's intended purpose.** Audit the exact rejected build, map every shipped `UIBackgroundModes` value to a user-facing feature, and remove any declaration the app doesn't need. If the remaining background work is legitimate, test its start and stop behavior on a real device and give App Review a repeatable path. A build or capability change requires a new build; a request for missing information may need only a reply.

Resist the urge to write a longer justification for every checkbox in Xcode. An unused mode is a build defect, not a documentation problem.

## What Guideline 2.5.4 covers

Apple's [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) say that multitasking apps may use background services only for their intended purposes, giving VoIP, audio playback, location, task completion, and local notifications as examples.

The rule is short, but Apple's [background execution documentation](https://developer.apple.com/documentation/xcode/configuring-background-execution-modes) supplies the practical boundary. Apps are normally suspended in the background. A limited set of modes lets the system launch or resume an app to process related events, and Apple says to use those modes sparingly because they can affect performance and battery life.

Apple's short rule leaves two practical questions:

1. What background services does the submitted binary declare or use?
2. Does each service perform the specific work Apple associates with it?

Nearby problems need separate fixes. A background feature that fails can raise an app-completeness issue. Unnecessary battery use may implicate Guideline 2.4.2. Location access also needs accurate privacy-purpose text and permission behavior. Solving one doesn't prove the others are solved.

## Preserve the rejection and rejected build

![App Store Connect App Review submissions history with completed and unresolved statuses; sensitive values are redacted](/screenshots/app-store-connect/app-review-history.jpg)

Open the unresolved submission in App Store Connect and save the exact message and attachment before changing the project. Make a compact incident record:

```text
App version and submitted build:
Guideline and exact reviewer message:
Reviewer device and OS, if supplied:
Feature or background behavior Apple cited:
Screenshot or attachment:
Target and platform involved:
Selected Background Modes in the submitted archive:
Time the issue occurred:
```

If the message doesn't identify the mode or feature, use Apple's documented [Reply to App Review](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/reply-to-app-review-messages/) channel and ask one narrow question:

```text
We are reviewing the Guideline 2.5.4 finding for version [version],
build [build]. Could you identify the background service or feature
whose use App Review considers inconsistent with its intended purpose?
```

Keep the rejected archive available. The current Xcode project may already differ from what Apple reviewed.

## Audit what the shipped app declares

Check the app target in **Signing & Capabilities → Background Modes**, then inspect the built app's `Info.plist`. Xcode adds a `UIBackgroundModes` array and populates it from the selected modes. Check each platform target separately; Apple's documentation notes that a separate WatchKit extension needs the capability on that target.

Use the archive as the final evidence. A source plist alone can miss a target-specific setting, generated value, or stale capability that ended up in the submitted product.

Create one row for every value present in the shipped app:

| Shipped value | User-facing feature | Why it must run in background | Start trigger | Stop condition | Real-device evidence | Keep or remove |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `audio` |  |  |  |  |  |  |
| `location` |  |  |  |  |  |  |
| `remote-notification` |  |  |  |  |  |  |
| `processing` |  |  |  |  |  |  |

Add rows for every other value in the archive. Apple's current [`UIBackgroundModes` reference](https://developer.apple.com/documentation/bundleresources/information-property-list/uibackgroundmodes) includes audio, location, VoIP, external accessory, Bluetooth central and peripheral, fetch, remote notification, processing, Nearby Interaction, Push to Talk, and screen capture, among others. The available modes vary by platform.

A blank or vague row is a finding. “The SDK needs it,” “future use,” and “it might improve refresh” don't identify an intended service. Trace third-party SDK declarations too, but evaluate the behavior your app ships rather than treating the vendor as the owner of the submission.

## Match the mode to the actual background strategy

The phrase “background task” can hide several different mechanisms. Identify what the app really does before deciding that a checkbox is required.

Apple's [background strategy guide](https://developer.apple.com/documentation/backgroundtasks/choosing-background-strategies-for-your-app) separates common cases:

- A short foreground operation that needs time to finish can request limited background time and must end the task when work completes.
- A long file transfer can use a background `URLSession`.
- Deferrable intensive work can use `BGProcessingTask`, with the system choosing when it runs.
- Brief content refresh can use `BGAppRefreshTask`.
- Irregular server changes can use a background push.

Those strategies aren't interchangeable, and “task completion” in the guideline isn't permission to keep an app alive indefinitely. Likewise, don't invent a `UIBackgroundModes` value for wording that appears only in the guideline. Compare the implementation with the modes Xcode and Apple's platform documentation actually provide.

For each implementation, record:

```text
Work performed:
Framework or API:
Declared background mode, if required:
Who or what starts it:
What ends it:
What happens if the system delays or expires it:
Why foreground execution or a narrower strategy is insufficient:
```

This distinction often reveals the smallest correction: remove a stale mode, move work to an appropriate system API, or stop claiming a timing guarantee the system doesn't provide.

## Diagnose the declared modes by purpose

Use the branch that matches the archive rather than applying every item to every app.

### Audio, location, and screen capture

With `audio`, demonstrate the audible media or supported Picture in Picture experience the user intentionally starts. Verify what happens when playback ends, the user pauses, audio is interrupted, or the feature is disabled. Silence, an inaudible loop, or playback used only to prevent suspension doesn't match Apple's description of the mode.

A `location` row should identify the location-based information delivered to the user and why the standard location service is required. Apple recommends a narrower alternative, such as significant-change location updates, when it meets the feature's need. Test permission denial, feature start, background continuation, feature stop, and later permission changes. A valid location purpose string is necessary for privacy, but it doesn't by itself justify continuous background location.

If the archive contains `screen-capture`, show the actual capture-and-stream feature, how the user starts it, and how recording or streaming ends. The presence of a screen-sharing SDK isn't proof that the submitted experience uses the mode.

### Fetch, processing, and remote notifications

For `fetch` or `processing`, identify the scheduled work, the system API used, the completion path, and the expiration path. Test the task on a device and verify that the app remains correct when the system doesn't launch it at the requested time.

A `remote-notification` row should show that a background notification signals new content for the app to download. Apple says these notifications are low priority, may be delayed or throttled, and aren't guaranteed. The feature must tolerate missed and coalesced deliveries instead of treating silent push as a precise timer.

Don't claim that successful foreground refresh proves the background path. Trigger the applicable development test on a physical device, exercise expiration where Apple provides a development method, and verify the resulting user state. Apple's [BGTask development-testing instructions](https://developer.apple.com/documentation/backgroundtasks/starting-and-terminating-tasks-during-development) use device-only debugger functions and warn that a reference to those private functions in an App Store build is itself cause for rejection.

### VoIP, accessories, Bluetooth, Nearby Interaction, and Push to Talk

Map these modes to the corresponding communication or hardware feature. Record the supported hardware, pairing or account state, user action, event that wakes or continues the app, and the point where work stops.

If App Review needs hardware to reproduce the feature, Apple's [complete-review guidance](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review/) requires a video, not a screen recording, showing the app running on a physical Apple device and interacting with the hardware. Also provide a stable account and exact navigation path when the feature isn't available from a clean launch.

## Choose the correction: remove, repair, or explain

### Remove a mode the release doesn't use

When a shipped value has no current intended feature:

1. Remove the unnecessary mode from the correct target's Background Modes capability.
2. Remove or disable code that attempts the unsupported background behavior.
3. Rebuild the release configuration.
4. Inspect the new archive and confirm the value is absent.
5. Test the foreground feature and nearby lifecycle paths for regressions.
6. Upload a uniquely numbered build and verify that App Store Connect has the corrected build selected.

Don't leave the mode enabled for a planned feature or because a package once requested it. App Review evaluates the submitted product.

### Repair a legitimate feature

Keep the mode only when the feature matches its intended purpose. Correct the implementation if it starts too broadly, fails to stop, ignores expiration, or uses background execution as a general keep-alive.

Test the replacement build against the same state Apple encountered. If the feature depends on login, a subscription, location, hardware, a server event, or seeded content, include that state in the test rather than assuming a successful launch proves the fix.

### Explain a correct implementation

Reply first when the shipped mode and behavior are correct but App Review couldn't reach or understand the feature. Provide:

- the exact version and build;
- the `UIBackgroundModes` value at issue;
- the user-facing purpose;
- numbered steps to start the feature;
- what should continue after backgrounding;
- how to stop it;
- the tested device and OS; and
- any demo account, hardware video, or server setup supplied in App Review Information.

An explanation can't rescue an unused declaration or behavior outside the mode's purpose.

## Run a start, background, stop, and expiration test

Test the exact candidate on a real device. Use a matrix that makes overlong or accidental execution visible:

| State | Action | Expected evidence |
| --- | --- | --- |
| Fresh install | Deny relevant permission or setup | Feature fails safely without unrelated background work |
| Ready state | Start the user-facing feature | Correct service starts for the declared purpose |
| Backgrounded or locked | Exercise the supported path | Intended work continues or is scheduled as documented |
| Interrupted or expired | Trigger the applicable interruption or development expiration test | Work saves, cancels, or defers safely |
| User stops feature | Use the normal stop control | Background work and related indicators stop |
| Relaunch | Open the app after termination or restart | State is accurate; work doesn't resume without a valid trigger |

Add rows for offline recovery, denied permission, disconnected hardware, and account expiration when they change the feature. For device coverage and evidence fields, adapt the [compatible-device testing checklist](/blog/app-store-compatible-device-testing-checklist/).

Save the build number, device, OS, steps, result, and evidence for each row. Simulator testing can help during development, but it isn't the final proof of hardware, lifecycle, permission, or system-scheduling behavior.

## Decide whether to reply or resubmit

Apple's [review-status guidance](https://developer.apple.com/help/app-review/after-submitting-for-review/review-status/) draws the boundary:

| Finding | Next action |
| --- | --- |
| App Review needs information and the submitted implementation is correct | Reply with the repeatable path and evidence |
| A mode, capability, bundled implementation, or packaged configuration changes | Upload and submit a new build |
| A server or demo-account correction resolves the issue without a build change | Make the correction and reply |
| Some submitted items were accepted and rejected items should be removed | Remove the rejected items and resubmit the accepted set |

Resolve every issue Apple identified before resubmitting. A resubmission begins a new review, and Apple can no longer reply in the previous conversation. The broader [App Store Connect troubleshooting guide](/blog/app-store-connect-help/) explains the surrounding submission states.

If you believe Apple is mistaken, start with a concise, build-specific reply. If that exchange doesn't resolve the disagreement, review the evidence and the [App Review appeal process](/blog/app-review-appeal/) before escalating.

## Write a response App Review can reproduce

```text
Guideline 2.5.4
App version: [version]
Build: [build] (new / unchanged)
Background mode: [UIBackgroundModes value]

Finding:
[What App Review observed and the verified cause.]

Correction:
[Mode removed, implementation repaired, or reviewer access clarified.]

Intended purpose:
[The user-facing feature and why this background service is required.]

Verification:
1. [Starting account, permission, hardware, or content state.]
2. [How to start the feature.]
3. [Background or lock the app.]
4. [Expected background behavior.]
5. [How to stop the feature and expected result.]

Evidence:
[Tested device and OS; attachment or hardware video location.]
```

Use one block per cited mode. Avoid “background modes fixed” or “required by our app” without an observable feature and test path. Store credentials only in App Store Connect's private review fields. The [App Review notes guide](/blog/app-review-notes/) has a fuller template for non-obvious features and demo access.

## Add a 2.5.4 check to future releases

Before each submission, compare the release archive with a small receipt:

```text
Version and build:
Targets and platforms inspected:
UIBackgroundModes values:
User feature mapped to each value:
Start and stop behavior verified:
Expiration or delay behavior verified:
Real devices and OS versions:
Reviewer path and demo access:
Unused declarations removed:
Archive rechecked after the final build:
```

Repeat the audit after adding an SDK, a new target, a location or media feature, Bluetooth support, notifications, or scheduled processing. The receipt won't guarantee approval, but it prevents a stale checkbox from becoming an unexplained part of the next binary.

## Where LaunchBuddy fits

LaunchBuddy can keep the rejected version, build-correction tasks, real-device retest, reviewer-evidence work, and a default App Store submission checklist together. Release planning, taskboards, and default submission checklists are available on the Free plan; custom reusable checklists require Pro.

LaunchBuddy doesn't inspect an archive, `Info.plist`, entitlements, capabilities, SDKs, battery use, or runtime background behavior. It doesn't read the rejection, choose a background strategy, change Xcode settings, run device tests, reply to App Review, submit a build, or guarantee approval. Xcode, the submitted archive, physical-device evidence, App Store Connect, and App Review remain authoritative.

<a href="https://apple.co/3iFcjjW">Use LaunchBuddy to keep the 2.5.4 correction, device retest, and reviewer evidence attached to the release you are resubmitting</a>.
