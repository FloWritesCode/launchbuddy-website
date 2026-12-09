---
title: "App Store Purpose String Requirements: Fix Missing or Unclear Prompts"
description: "Fix App Store purpose string issues by finding protected-resource access, adding the right usage description, localizing it, and testing the shipped build."
pubDate: 2026-12-09
---

To meet **App Store purpose string requirements**, every protected-resource access for which Apple defines a usage-description key needs that entry in the relevant built bundle. Its text must clearly and completely explain the app's specific use of the resource. The string can't be blank, generic, or merely repeat the permission name. Localize it for every language your app supports, and test the prompt and the denied state in the release build.

If App Review or an upload warning names a missing key, there are only two valid fixes:

1. The access is intentional: add the correct key with an accurate, user-facing explanation.
2. The access isn't needed: remove the code, entitlement, SDK, or library reference that causes it.

Don't add a fictional explanation just to satisfy validation. Apple holds you responsible for protected-resource access from third-party code as well as your own code.

## Diagnose the failure before changing the string

Purpose-string problems usually fall into one of four categories:

| Symptom | Likely problem | First check |
| --- | --- | --- |
| `ITMS-90683: Missing purpose string in Info.plist` | The built bundle references a protected-resource API or has a related entitlement, but lacks the named key | Read the exact bundle path and key in the message |
| The app exits or crashes when a feature requests access | The required usage description is absent or invalid in that build | Reproduce while watching Xcode's runtime issue |
| App Review says the explanation is unclear | The key exists, but its text doesn't explain the concrete use | Compare the sentence with the feature and data flow |
| The prompt appears in the wrong language | The localized value is missing, stale, or not included in the target | Run the built app in each supported localization |

Apple's [protected-resource documentation](https://developer.apple.com/documentation/uikit/requesting-access-to-protected-resources) says a purpose string must be nonblank, use the expected value type, stay below 4,000 bytes, and accurately and specifically explain why the app needs access. A typical string is one complete sentence.

Start from the error, not from a list copied from another app. Record:

```text
Version and build:
Bundle path named by Apple:
Missing or challenged key:
Feature expected to use the resource:
First screen or action that requests access:
Owning target:
Owning code or SDK:
Current source value:
Current built value:
Supported localizations:
```

This keeps three different failures separate: the key may be absent from the source configuration, excluded from the target, or present in source but missing from the archived product.

## Build a protected-resource inventory

Audit the app and every included SDK for protected-resource access. Then map each access to a real feature before deciding what belongs in the build.

```text
Resource:
Usage-description key:
Feature:
Why the feature needs the resource:
Code or SDK owner:
Request trigger:
Expected behavior after Allow:
Expected behavior after Don't Allow:
Target or bundle:
Purpose string:
Localized strings:
Test build:
```

Use Apple's current [protected resources reference](https://developer.apple.com/documentation/bundleresources/protected-resources) to choose the key. Representative examples include:

| Access | Common key | What the sentence needs to explain |
| --- | --- | --- |
| Camera | `NSCameraUsageDescription` | What the person captures or scans and how the app uses it |
| Microphone | `NSMicrophoneUsageDescription` | What audio the app records and for which feature |
| Photos, read access | `NSPhotoLibraryUsageDescription` | Which photos the feature reads or selects and why |
| Photos, add-only access | `NSPhotoLibraryAddUsageDescription` | What the app saves to the library |
| Contacts | `NSContactsUsageDescription` | What contact data the feature uses and what result it creates |
| Location while in use | `NSLocationWhenInUseUsageDescription` | Which foreground feature needs location and what it provides |
| Location in the background | `NSLocationAlwaysAndWhenInUseUsageDescription` | Why location is needed beyond foreground use |

This isn't a complete or timeless key list. Frameworks can have different authorization levels and platform-specific requirements. Follow the documentation for the exact API and deployment target instead of assuming that one location, calendar, photo, or health key covers every access mode.

Also keep purpose strings separate from adjacent privacy work:

- A purpose string explains a system permission request to the person using the app.
- App Privacy answers describe the app's data practices on its App Store product page.
- A privacy manifest reports the categories of data collected and the required-reason APIs used by applicable code and SDKs.
- An entitlement authorizes a capability in cases where Apple requires one.

One artifact doesn't replace another. Add all applicable checks to the wider [App Store Connect release checklist](/blog/app-store-connect-release-checklist/).

## Verify the value in the archived app, not only the project

Modern Xcode projects may generate the information property list from target settings, so finding text in a source file isn't proof that it reached the submitted binary. Archive the same scheme and configuration you intend to distribute, then inspect the built product.

For an unencrypted local archive, you can inspect an app bundle's resolved values:

```sh
plutil -p "/path/to/Archive.xcarchive/Products/Applications/YourApp.app/Info.plist"
```

Check the exact key that Apple named. If the warning points to an extension or another nested bundle, inspect that bundle's `Info.plist` too. Then compare:

```text
Expected key:
Expected source text:
Value in archived bundle:
Target membership or build setting:
Configuration archived:
Bundle identified by Apple:
```

Don't add every known usage-description key "for safety." Extra permission explanations can become stale, hide unnecessary API access, and make the privacy audit harder to reason about. The inventory should explain why each shipped key and each protected-resource reference exists.

## Write a string that answers what, why, and when

Apple's [App Review guidance for Guideline 5.1.1(ii)](https://developer.apple.com/help/app-review/guideline-reference/5-1-1-purpose-strings/) rejects wording that only names the resource or promises a vague benefit. Apple recommends one brief, complete sentence in active voice, sentence case, with a period.

Use this drafting formula:

```text
The app uses [resource or data] to [specific action or outcome]
when you [feature trigger, when useful].
```

The trigger is optional when the feature is already unmistakable. The action and outcome aren't.

| Too vague | Specific draft |
| --- | --- |
| "Camera access is required." | "The app uses the camera to scan a receipt you add to an expense." |
| "We need your microphone for a better experience." | "The app records your voice to attach an audio note to the selected task." |
| "Allow photo access." | "The app reads the photo you select so you can add it to your project update." |
| "Location helps improve the app." | "The app uses your location while you plan a run to show nearby routes." |

These are writing patterns, not text to paste without checking. If the app uploads a recording, shares contact data, uses location for advertising, or continues location access in the background, the sentence must describe the actual behavior. A polished but incomplete sentence still fails the informed-choice goal.

Check each draft against the implementation:

- Does it name the feature or user-visible outcome?
- Does it describe what the app actually does with the resource?
- Does it avoid passive voice, marketing, and pressure?
- Would a person understand why the prompt appeared at this moment?
- Does it remain true for the submitted build?

## Request permission at the feature boundary

A clear sentence can still feel suspicious if it appears without context. Apple's [privacy design guidance](https://developer.apple.com/design/human-interface-guidelines/privacy) recommends requesting access only when a feature needs it, ideally after the person shows interest in that feature. Avoid asking at launch unless the resource is necessary for the app to function and the reason is obvious.

For example:

```text
Good sequence:
Open "Scan Receipt" → explain the scan action if needed → request Camera

Weak sequence:
First launch → request Camera, Photos, Contacts, and Location in a row
```

A custom explanation before the system prompt can prepare someone for an unfamiliar request, but it doesn't replace the system purpose string. Don't design the pre-prompt to pressure people, imitate the system alert, or block the feature without explaining a usable alternative.

After a denial, check authorization state before trying again. Apple notes that the system remembers the choice and later access attempts fail in a resource-specific way. The app should preserve unrelated functionality and explain how to continue without access where that is possible.

## Audit third-party SDK access instead of guessing

An SDK can reference protected-resource APIs even when your product code doesn't call them directly. Apple's current guidance says the app developer remains responsible.

Use this decision path:

```text
Does the submitted binary reference the protected resource?
├─ No → document the evidence; don't add an unrelated key.
└─ Yes
   ├─ The app intentionally uses that SDK feature
   │  → add an app-specific, accurate purpose string and test the flow.
   └─ The app doesn't use that access
      → remove or replace the API reference, SDK feature, or SDK version.
```

Ask the vendor which code path causes the reference, which resource it accesses, when it requests authorization, and whether a build without that component is available. Rebuild and inspect the new archive. Simply naming the SDK in the purpose string doesn't tell a person what your app does with their data.

## Localize and test every prompt

Apple requires localized purpose strings for apps that support multiple localizations. Keep them in an `InfoPlist.xcstrings` catalog or the localization mechanism appropriate to the project, and include that resource in the correct target. Apple's [string-catalog documentation](https://developer.apple.com/documentation/xcode/localizing-and-varying-text-with-a-string-catalog) explains how Xcode discovers localizable text during a build.

Use a locale test matrix:

| Locale | Trigger | Expected localized meaning | Prompt observed | Denied state observed | Result |
| --- | --- | --- | --- | --- | --- |
| English | Scan Receipt | Camera use for receipt scan |  |  |  |
| German | Scan Receipt | Same scope, natural German |  |  |  |
| Japanese | Scan Receipt | Same scope, natural Japanese |  |  |  |

Test on a clean permission state. Apple's protected-resource guide documents **Settings > General > Transfer or Reset iPhone > Reset > Reset Location & Privacy** for iOS testing; note that this resets location and privacy choices across services on that device. Use a dedicated test device when that disruption matters.

For each supported resource and locale:

1. Launch the release candidate in the intended language.
2. Navigate to the feature that needs access.
3. Confirm no request appears earlier than expected.
4. Read the actual system prompt, not the catalog entry.
5. Grant access and verify the feature's promised outcome.
6. Reset the test state, deny access, and verify the fallback.
7. Change authorization in Settings and confirm the app responds correctly.

Localization review should preserve meaning, not mirror English word order. Add it to the [App Store localization workflow](/blog/app-store-localization-workflow/) whenever a new resource, feature, or locale ships.

## Respond to App Review with evidence

After fixing a rejection, give App Review a short verification path. Don't argue that the API comes from an SDK or that the permission is standard.

```text
Issue addressed:
- Version/build:
- Bundle and key:
- Root cause:
- Change made:
- Where the permission is requested:
- What the feature does after approval:
- What happens after denial:
- Localizations tested:
- Test steps:
  1.
  2.
  3.
```

If the protected-resource code was removed, say what was removed and provide the path that now proves the app doesn't request that permission. If the key was added, quote the final purpose string and identify the feature that makes it true. Keep any non-obvious setup in your [App Review notes](/blog/app-review-notes/).

## Keep the release gate narrower than the privacy audit

LaunchBuddy can keep the inventory review, localization checks, SDK owner, denial-path test, and App Review response attached to a specific release. Its default App Store submission checklists are available on the Free plan; custom reusable checklists require Pro.

LaunchBuddy doesn't inspect an Xcode project, SDK, archive, `Info.plist`, entitlement, privacy manifest, or binary. It can't determine which key an app needs, validate a purpose string, trigger a permission prompt, or certify compliance. Xcode, the built product, runtime tests, App Store Connect, and App Review remain the evidence sources.

A practical release gate is:

- [ ] Every protected-resource reference has an identified owner.
- [ ] Every intentional access maps to the correct current key.
- [ ] Every shipped string describes a concrete feature and actual data use.
- [ ] The expected value exists in the archived bundle Apple will receive.
- [ ] Every supported localization shows the intended prompt.
- [ ] Grant, denial, and changed-in-Settings paths pass on the release build.
- [ ] Unneeded SDK or API references are removed rather than explained away.
- [ ] Reviewer steps match the submitted version and build.

Turn that gate into an owned release checklist: <a href="https://apple.co/3iFcjjW">download LaunchBuddy and keep every purpose-string fix tied to the build it protects</a>.
