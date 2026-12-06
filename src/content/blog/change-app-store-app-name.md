---
title: "How to Change Your App Store App Name"
description: "Change an App Store app name by separating the store listing from the on-device name, updating localizations, submitting a version, and verifying release."
pubDate: 2026-12-06
---

**To change the name of a published App Store app, create or open an editable version in App Store Connect, open App Information, select each localization, replace its Name, and save. Then review the renamed version with the intended build and submit it to App Review.** Apple limits each localized name to 2–30 characters. The new name doesn't become public merely because you saved the field; it travels with the version review and release.

Decide separately whether the label under the installed app icon should change. The localized App Store Name and the build's on-device display name are different values, so editing only one can leave customers seeing two names.

## Separate the three names before editing anything

![App Store Connect App Information page with localized name and subtitle fields; sensitive values are redacted](/screenshots/app-store-connect/app-information.jpg)

A rename can touch three different identities:

| Name | Where it comes from | Where customers encounter it | How it changes |
| --- | --- | --- | --- |
| App Store Name | Localized **Name** in App Store Connect | App Store product pages and the install experience | Edit an eligible version's localized app information and submit the version |
| On-device display name | The build's bundle metadata, usually `CFBundleDisplayName` | Under the app icon and in Siri | Change the build configuration, test it, and ship the updated binary |
| Developer name | Apple Developer account identity | Beneath the app name on the product page and during installation | Not part of an app rename |

Apple defines [`CFBundleDisplayName`](https://developer.apple.com/documentation/bundleresources/information-property-list/cfbundledisplayname) as the user-visible bundle name used by Siri and shown on the Home Screen. If that key isn't present, the system can use `CFBundleName`. Meanwhile, Apple's [App Information reference](https://developer.apple.com/help/app-store-connect/reference/app-information/app-information/) defines Name as localized App Store information.

Write down which surfaces should change. A branding rename may need both the App Store Name and the on-device display name. A search-positioning change might affect only the store listing. Don't change the developer name, bundle ID, or SKU as substitutes: those identify different parts of the record, and an uploaded build's bundle ID and the app record's SKU aren't rename fields. Apple's [developer-name instructions](https://developer.apple.com/help/app-store-connect/create-an-app-record/set-your-developer-name/) say individuals use their legal name; an organization can choose an eligible alternative only while adding its first app, and can't edit that name later.

## Prepare a rename record

Before creating the version, make a small source-of-truth record:

```text
Current public name:
Proposed public name:
Reason for the change:

Localizations:
- Locale:
  Current name:
  Proposed name:
  Character count:
  Language reviewer:

On-device display name:
- Keep / Change
- Proposed value:
- Tested build:

Related surfaces to review:
- Subtitle and keywords
- Description
- Screenshots and previews
- Support site and privacy policy
- In-app branding
- App Review notes

Release version:
Owner:
Rollback name:
Decision date:
```

The 30-character limit applies to every localized App Store Name, not to the concept in your planning document. Check each locale independently; a translation that fits in English may not fit elsewhere.

Apple's [App Review Guideline 2.3.7](https://developer.apple.com/app-store/review/guidelines/#accurate-metadata) requires a unique app name and prohibits stuffing names with trademarked terms, popular app names, pricing, or irrelevant phrases. Treat acceptance by App Store Connect and App Review as the gate. A preferred phrase in a brainstorming document isn't proof that Apple will accept it or that you have the right to use it.

## Step 1: Decide whether the installed name changes too

Every new app version submitted to App Review needs a selected build. The separate decision is whether that build should also present the new name after installation. Changing the App Store Name doesn't require a new bundle ID.

Keep the current on-device display name when:

- the store rename only clarifies positioning;
- the icon label is already the intended short brand;
- changing the icon label would create an unnecessary product change.

Update the on-device display name when:

- the old brand appears under the icon;
- Siri should recognize the new visible bundle name;
- the product itself is being rebranded, not merely repositioned in search.

If you change the build value, install the release candidate on every supported device family and check the icon label, truncation, search results on the device, Siri references, upgrade behavior, and any in-app use of the old brand. If the project supplies localized display names or different values by target, test each affected configuration. Saving the store name doesn't verify any of those build surfaces.

## Step 2: Create an editable App Store version

For an app that is already live, Apple says the current version must be **Ready for Distribution** before you can create another version:

1. Open **Apps** in App Store Connect and select the app.
2. Select the add button beside the platform in the sidebar.
3. Enter the next incremental App Store version number.
4. Choose **Create**.
5. Review the metadata copied from the current version.

Apple documents that sequence in [Create a new version](https://developer.apple.com/help/app-store-connect/update-your-app/create-a-new-version/). Creating the version doesn't rename the live app and doesn't submit anything. It opens the workspace in which the new name and release can be reviewed together.

If another submission is already active, check Apple's live status before editing. The Name is editable until submission and later only when the version status permits it. Don't plan a rename around the assumption that every review state is editable.

## Step 3: Change the name in every intended localization

The App Store Name is localized, so there is no safe “change it once and assume every storefront follows” shortcut.

Name is app information shared across the platforms in one app record. Include every platform product page and every affected binary in the review, even though you edit the shared localized field in one place.

For each existing localization:

1. Open **App Information** under General.
2. Use the language menu at the top right to select a locale.
3. Replace the localized **Name**.
4. Confirm it is 2–30 characters.
5. Save.
6. Reopen that locale and verify the saved value.

Apple's [localization instructions](https://developer.apple.com/help/app-store-connect/manage-app-information/localize-app-information/) allow the Account Holder, Admin, App Manager, or Marketing role to manage languages, and only while the app status is editable. Submission is narrower: Apple's [submission instructions](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-app/) require the Account Holder, Admin, or App Manager role.

Use an explicit matrix rather than translating from memory:

| Locale | Old name | New name | Fits limit | Reviewer | Saved in ASC |
| --- | --- | --- | --- | --- | --- |
| English (U.S.) |  |  |  |  |  |
| German |  |  |  |  |  |
| Japanese |  |  |  |  |  |

If a locale should keep the old name, record that decision. Mixed naming may be deliberate, especially when a brand has different recognition by market, but it shouldn't be an accidental omission. For a wider copy and asset review, use the [App Store localization workflow](/blog/app-store-localization-workflow/).

If App Store Connect won't accept the proposed name, don't work around the conflict by changing the bundle ID or SKU. Recheck the spelling, length, rights, and uniqueness, then choose a name the record accepts. The [App Store Connect app-record guide](/blog/app-store-connect-app-record/) covers name conflicts during initial setup.

## Step 4: Audit the product page as a renamed whole

A valid 30-character name can still conflict with the rest of the listing. Review each surface against the selected build:

- **Subtitle:** Does it repeat words added to the new name?
- **Keywords:** Are you wasting space on terms now covered by the name, or using unrelated terms?
- **Description:** Does the opening still identify the product clearly?
- **Screenshots and previews:** Do captions, title cards, or visible UI show the old brand?
- **Icon:** Could the icon and new name look like different products?
- **Support and privacy pages:** Will a customer recognize that the old and new names refer to the same app?
- **What's New:** If the rename is meaningful to customers, does the version explain it plainly?
- **App Review notes:** If the build and listing use different names intentionally, have you explained the distinction?

Apple's accurate-metadata guidelines require metadata to reflect the app's core experience and remain current. They also require the app name and icons to be similar enough to avoid confusion.

This is a rename-specific consistency check, not an excuse to rewrite every field at once. If you want to measure whether the name affected discovery or conversion, changing the subtitle, screenshots, price, and campaign traffic simultaneously will weaken the conclusion. The [App Store metadata management guide](/blog/app-store-metadata-management/) can help separate required consistency edits from optional experiments.

## Step 5: Attach the intended build and submit

Finish the version as you would any other update:

1. Upload and select the tested build.
2. Confirm its bundle ID, version number, and build string match the intended record.
3. If the on-device name changed, install that exact build and verify it again.
4. Complete required version metadata and the release option.
5. Compare every localized name with the rename record.
6. Submit the app version to App Review.

Saving a name isn't the same as approval. Keep the old public name in support and launch notes until the renamed version is approved and released.

If you discover a bad name while the version is in review, use the status shown in App Store Connect to choose the next action. Don't silently change unrelated metadata and assume the submitted version picked it up. Apple's status reference determines what remains editable; when necessary, follow the documented [remove-from-review workflow](/blog/remove-app-store-submission-from-review/) and resubmit after the record is correct.

## Step 6: Verify the live rename by locale and device

Apple's [app-information FAQ](https://developer.apple.com/help/app-store-connect/create-an-app-record/view-and-edit-app-information/) says updates may take up to 24 hours to appear in some countries or regions. Once the renamed version is released, record the release time and check:

```text
Version and build:
Released at:

Storefront:
Device language:
Expected App Store Name:
Observed App Store Name:
Product page URL checked:

Fresh install:
- App Store Name during install:
- Home Screen display name:

Upgrade from previous version:
- Home Screen display name:
- In-app brand:

Checked by:
Checked at:
Mismatch owner and next action:
```

Test a representative storefront for each naming pattern. If the on-device display name changed, perform both a fresh install and an upgrade. A correct product page doesn't prove the binary label changed, and a correct icon label doesn't prove every localized store name was saved.

Allow Apple's documented propagation window before treating an old name as a failed update. If it remains wrong after that window, compare the live locale, released version, saved App Information, and language fallback before opening a support case.

## Plan the rollback before release

A released rename isn't an instant toggle. Changing the public name again follows the same version and status boundaries, so decide the rollback name and trigger before submission.

Useful triggers include:

- customers can't recognize the product in support requests;
- an important localization is misleading;
- the store name and installed name create sustained confusion;
- App Review approves a name that conflicts with rights or brand guidance you later receive.

Avoid declaring success or failure from a short, noisy metric window. Preserve the before-and-after name, release time, concurrent metadata changes, campaigns, and relevant App Store analytics. That record won't prove causation, but it prevents the next decision from relying on memory.

## Where LaunchBuddy fits

LaunchBuddy doesn't edit App Store names, change `CFBundleDisplayName`, check trademark rights, upload a build, submit a version, or verify a live storefront. App Store Connect, Xcode, the released build, and the public App Store remain authoritative.

LaunchBuddy can hold the release plan around the rename:

- attach locale, build, metadata, review, and live-verification tasks to the renamed version;
- use a default App Store submission checklist on Free, within the two-app and two-release limits;
- build a reusable rename checklist with Pro;
- keep a Pro ASO experiment record for the before-and-after hypothesis without treating it as proof that the name caused a metric change;
- sync the planning record across iPhone, iPad, and Mac through the user's private iCloud account.

A safe rename coordinates two identities: the reviewed App Store listing and, when intentional, the tested on-device name. <a href="https://apple.co/3iFcjjW">Download LaunchBuddy and turn the rename matrix into an owned release checklist</a>.
