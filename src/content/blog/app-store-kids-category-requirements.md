---
title: "App Store Kids Category Requirements: Release Checklist"
description: "Check age bands, parental gates, privacy, SDKs, ads, accounts, social features, metadata, and App Review evidence before submitting a Kids Category app."
pubDate: 2026-12-17
---

To meet the **App Store Kids Category requirements**, build the app specifically for children ages 11 and under, choose one of Apple's three age bands, keep links and purchases behind a parental gate, audit every data flow and third-party SDK, complete accurate privacy and age-rating disclosures, and give App Review a reproducible path through the submitted build.

The decision is durable. After App Review approves an app marked **Made for Kids**, Apple says the selection can't be changed. Guideline 1.3 also says later updates must keep meeting Kids Category expectations even if the category is deselected. A visionOS app can't be marked Made for Kids, and an app that has been in the Kids Category can't later be made available on visionOS. Make the designation only after product, engineering, privacy, and distribution owners have reviewed the consequences.

This checklist is a release-control aid, not legal advice. Apple requires compliance with applicable children's privacy laws worldwide, so use qualified counsel for the countries and regions where the app will be available.

## App Store Kids Category checklist

- [ ] Confirm the app is designed specifically for children ages 11 and under.
- [ ] Choose the age band that matches the primary audience: 5 and under, 6–8, or 9–11.
- [ ] Accept the permanent Made for Kids and visionOS consequences in the designation record.
- [ ] Put purchases, external links, social-network links, and other child-facing distractions behind a parental gate.
- [ ] Test every gated path from a fresh install and after state changes.
- [ ] Inventory first-party collection, third-party SDKs, network destinations, and data sent from adult-only areas.
- [ ] Remove third-party analytics and advertising unless a documented limited exception applies.
- [ ] Confirm that any permitted contextual ads are human-reviewed for age appropriateness.
- [ ] Audit accounts, profiles, chat, uploads, sharing, and other personal-information paths.
- [ ] Publish an accurate privacy policy and App Store privacy responses.
- [ ] Complete the age-rating questionnaire from current-build evidence.
- [ ] Keep “For Kids” or “For Children” wording within Apple's metadata rules.
- [ ] Test filtering, reporting, blocking, and support contact paths for any user-generated content.
- [ ] Prepare working reviewer access, gate instructions, SDK and data-flow notes, and test evidence.
- [ ] Save a dated sign-off and reopen it when the app adds a link, purchase, SDK, data type, account path, ad, or social feature.

## 1. Decide on Made for Kids before treating it as metadata

The Kids Category isn't a general “family friendly” label or an App Store optimization tactic. Apple's [category guidance](https://developer.apple.com/app-store/categories/) defines it as iOS and iPadOS apps designed specifically for children ages 11 and under. A Made for Kids app can still be discovered in another primary and secondary category, such as Games, Education, or Entertainment.

Before selecting it, write a designation record:

```text
App and version:
Primary child audience:
Chosen age band:
Why the app is specifically designed for that band:
Content and interaction evidence:
Primary and secondary store categories:
Children's privacy review owner:
visionOS impact accepted by:
Decision owner and date:
```

Choose the band from the app's primary audience, not the broadest age range that might use it:

| Age band | Product evidence to review |
| --- | --- |
| 5 and under | Reading level, audio support, motor demands, navigation, content, and adult handoff for pre-literate children |
| 6–8 | Instructions, independent-use expectations, learning or play complexity, and gated adult actions |
| 9–11 | Content depth, social or sharing features, account behavior, and whether the experience remains designed primarily for children |

This table is a product-review framework, not an Apple scoring formula. Apple defines the three bands but doesn't publish a checklist that calculates which one applies.

Complete the [App Store age rating questionnaire](/blog/app-store-age-rating-questionnaire/) and, in that same setup, choose Made for Kids when the calculated rating is 4+ or 9+. Under **Age Categories and Override**, choose **Made for Kids**, select the age range, save, and preserve the result with the release.

## 2. Build a parental-gate inventory

[Apple describes a parental gate](https://developer.apple.com/kids/) as an adult-level task that must be completed before continuing to a protected action. Guideline 1.3 requires links out of the app, purchasing opportunities, and other distractions to kids to stay in a designated area behind such a gate.

Start with every path a child can trigger, including secondary menus and promotional surfaces:

| Child-facing trigger | Destination or action | Gate required? | Expected result after gate | Test evidence |
| --- | --- | --- | --- | --- |
| “Buy more levels” | Apple In-App Purchase flow | Yes | Adult completes the gate before reaching the purchase opportunity | Fresh-account recording |
| Publisher logo | External website | Yes | Link opens only after the adult task succeeds | URL and device result |
| “More apps” card | Another App Store product | Yes | Store destination remains unavailable before the gate | Clean-install result |
| Share progress | Share or social destination | Review carefully | Protected destination follows the Kids rules and privacy design | Recipient and payload check |
| Privacy policy in parent area | External policy page | Keep in a designated adult area | Adult can reach the current policy | URL and content check |

Don't copy the example outcomes without checking the shipped design. Inventory settings, help, credits, ads, subscription prompts, restore-purchase controls, web views, push-notification destinations, and error screens. A child may reach an external path from places the main purchase flow never touches.

Apple doesn't prescribe one universal puzzle, gesture, timer, or arithmetic question. Define an adult-level task appropriate to the app, test that it doesn't accidentally reveal the answer, and make the result consistent across every protected path. For pre-literate children, Apple suggests a voice prompt that tells them to involve a parent.

A parental gate is not the same as parental consent to collect personal data. Apple's privacy guideline makes that distinction explicit. Treat the gate as an interaction control; obtain and document any legally required consent through a process reviewed for the applicable child-privacy law.

## 3. Audit SDKs and data by observed behavior

Begin with a clean preference: no third-party analytics and no third-party advertising. Apple's guidelines say Kids Category apps should not include either. The limited exceptions are narrow enough that a vendor's “kids mode” checkbox isn't sufficient evidence.

For every first-party module and third-party dependency, create a data-flow row:

```text
SDK or service:
Version:
Purpose in the app:
Data read on device:
Data transmitted:
Identifiers included:
Network destinations:
Behavior in child and adult areas:
Vendor's public Kids Category policy:
Applicable Apple exception, if claimed:
Build and network test:
Keep / reconfigure / remove:
Owner:
```

Guideline 1.3 says Kids Category apps may not send personally identifiable information or device information to third parties. Apple's Kids guidance also warns against transmission from sections intended for adults unless a parent explicitly consents. Don't treat consent as a blanket exception: it must satisfy applicable law and the rest of Apple's rules. The limited analytics exception excludes collection or transmission of IDFA, identifiable information about children, location, and device, network, or other information that could identify users or devices alone or in combination.

Limited third-party contextual advertising has a separate bar: the service must publish Kids Category practices and policies that include human review of ad creatives for age appropriateness. Guideline 2.5.18 also prohibits targeted or behavioral advertising based on data from kids, requires age-appropriate ads, and requires a way to report inappropriate or age-inappropriate ads.

Check runtime behavior rather than relying only on documentation:

1. List every dependency in the submitted target, including transitive SDKs.
2. Read its current privacy manifest, integration settings, and vendor policy.
3. Capture network destinations and payload categories in a controlled test.
4. Repeat the test before and after consent, in child and adult sections, and with analytics or ads disabled.
5. Compare observed collection with the privacy policy and App Store privacy answers.
6. Remove or replace anything whose behavior or exception can't be verified.

Apple's [third-party SDK requirements](https://developer.apple.com/support/third-party-SDK-requirements/) make the developer responsible for all code an SDK adds. Xcode's combined privacy report can support this audit, but a manifest describes declared practices; it doesn't prove the Kids Category exception applies.

These restrictions aren't avoided merely by skipping the Made for Kids selection. Guideline 5.1.4 also says apps intended primarily for kids should not include third-party analytics or third-party advertising.

## 4. Review accounts, personal information, and social features

Guideline 5.1.4 calls out names, addresses, email, location, photos, videos, drawings, chat, other personal data, and persistent identifiers when discussing apps that collect, transmit, or can share information from a minor. Audit capabilities, not only the data present in a test account.

Use a surface matrix:

| Surface | Child can provide or expose | Recipient | Control and legal review | Release decision |
| --- | --- | --- | --- | --- |
| Profile | Name, avatar, age-related information | First party or other users | Minimize fields; document purpose and visibility | Keep, redesign, or remove |
| Drawing upload | Child-created media | Storage service or community | Data flow, moderation, retention, deletion, and consent review | Keep, redesign, or remove |
| Chat | Text, media, identifiers | Other users and service providers | Age-appropriate access, safety controls, privacy review | Keep, redesign, or remove |
| Parent contact | Email or other contact data | First party or processor | Collect only for a reviewed lawful purpose | Keep, redesign, or remove |

If a login isn't essential to significant account-based features, App Review Guideline 5.1.1(v) says to let people use the app without one. If the app creates accounts, its release work also needs the [in-app account deletion requirements](/blog/app-store-account-deletion-requirements/).

User-generated content creates another complete workstream. Filtering, reporting, blocking, published contact information, moderation, and age-appropriate access don't disappear because the app uses a parental gate. Run the [user-generated content requirements checklist](/blog/app-store-user-generated-content-requirements/) for every upload, profile, feed, message, shared creation, and generated-content surface.

Treat an unresolved child-safety or data-sharing question as a release blocker. A roadmap task to add moderation or consent later doesn't change the behavior in the submitted build.

## 5. Align the privacy policy and App Store disclosures

Apple requires a privacy policy for every app. For Kids Category apps and apps that handle personal information from minors, the policy must also support compliance with applicable children's privacy statutes.

Your policy and implementation review should answer:

- What data does the app or service collect?
- Which first and third parties receive it?
- Why is each item required?
- How is consent obtained and withdrawn where applicable?
- How long is data retained, and how can it be deleted?
- What changes between child-facing and parent-facing areas?
- Which countries or regions require a different consent or age-assurance path?

Then reconcile three records:

1. **Runtime evidence:** what the submitted app and its partners actually collect and transmit.
2. **Public policy:** the current explanation of collection, use, sharing, retention, consent, and deletion.
3. **App Store Connect:** the app-level privacy answers for the live version or version being prepared.

Apple's [app privacy instructions](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy/) require answers to include both the developer's practices and those of integrated third-party partners. Keep them current when an SDK, feature, or platform changes.

## 6. Check content, metadata, purchases, and store records

Complete the age-rating questionnaire from the exact release behavior. A Kids Category designation doesn't replace honest answers about advertising, messaging, user-generated content, sensitive content, or in-app controls.

Review the product page and in-app commerce together:

- The age band matches the app's primary child audience.
- Screenshots, previews, icons, description, and promotional text accurately represent the child-facing experience.
- “For Kids” and “For Children” wording is used only within Apple's Kids Category rules; apps outside the category don't use metadata that implies children are the main audience.
- In-App Purchases shown on the product page match the available products and their child-facing presentation.
- Every route to a purchase opportunity passes through the parental gate.
- Restore and subscription-management behavior is understandable in the adult area.
- The privacy label matches the submitted build and every integrated partner.
- The primary and secondary categories remain accurate alongside the Kids Category.

Ask to Buy can let a child request an App Store purchase from a parent or guardian, but don't treat it as a replacement for the app's required parental gate. They are separate controls at different points in the flow.

Finally, record the platform consequence. App Store Connect doesn't offer Made for Kids for visionOS apps. Apple's [Vision Pro availability documentation](https://developer.apple.com/help/app-store-connect/manage-your-apps-availability/manage-availability-of-iphone-and-ipad-apps-on-apple-vision-pro/) also says an app that has been in the Kids Category can't be made available on visionOS. Include both constraints in the designation decision rather than discovering them during a later platform plan.

## 7. Give App Review a reproducible packet

App Review needs to see the real controls, not a policy-only description. Prepare a private packet for the selected build:

```text
Version and build:
Kids age band:
Devices and OS versions tested:

Parental gate
- Entry points:
- Adult task:
- Expected success and failure behavior:

Purchases and links
- Purchase path:
- External-link path:
- “More apps” or social destinations:

Privacy and SDKs
- Data-flow inventory reviewed:
- Third-party analytics or ads present: yes / no
- If yes, exception evidence and configuration:
- Privacy policy and App Store privacy answers checked:

Accounts and social features
- Demo account roles:
- UGC, chat, sharing, or profile paths:
- Filtering, reporting, blocking, deletion, and support paths:

Review contact:
Known configuration or regional differences:
```

Test every instruction with a clean reviewer account immediately before submission. Put credentials only in App Store Connect's private review fields, not in a public issue or general project note. If a capability is difficult to discover, use concise [App Review notes](/blog/app-review-notes/) to explain where it is and what the reviewer should observe.

## 8. Close each release with a Kids Category receipt

The Made for Kids decision is persistent, but compliance evidence can go stale. Save one receipt per release:

```text
Release and build:
Age band and age rating reviewed:
Parental-gate paths tested:
Purchases and external destinations tested:
SDK inventory and network behavior reviewed:
Analytics and advertising decision:
Personal-information and social surfaces reviewed:
Privacy policy and App Store privacy answers reconciled:
Account deletion and UGC checks completed, if applicable:
visionOS restriction acknowledged:
Reviewer packet verified:
Open exceptions:
Release decision and owner:
Verified at:
```

Reopen the audit after adding or updating an SDK, data type, login, purchase, link, ad placement, web view, upload, chat, social feature, remotely delivered content source, or platform. Also reopen it when privacy law, Apple's guidelines, or a vendor's documented data practices change.

## Where LaunchBuddy fits

LaunchBuddy can keep the designation record, gate tests, SDK audit tasks, privacy reconciliation, reviewer packet, and final sign-off attached to an app release. Release planning, taskboards, and default App Store submission checklists are available on the Free plan within its limit of two apps and two releases. Reusable custom checklists require LaunchBuddy Pro.

LaunchBuddy doesn't inspect binaries, SDK traffic, parental gates, ads, content, privacy policies, or App Store Connect answers. It doesn't determine legal compliance, certify a Kids Category app, change the Made for Kids selection, or guarantee approval. The shipped app, qualified privacy review, Apple's current guidance, and App Store Connect remain authoritative.

Before the next Kids Category submission, <a href="https://apple.co/3iFcjjW">download LaunchBuddy and turn this audit into an owned release checklist</a>.
