---
title: "App Store Guideline 3.1.2 Subscription Rejection: Fix It"
description: "Diagnose an App Store Guideline 3.1.2 subscription rejection, audit every paywall state, choose the right correction, and resubmit with evidence."
pubDate: 2026-12-27
---

**An App Store Guideline 3.1.2 subscription rejection means Apple found that the subscription offer or experience didn’t meet one or more of its requirements.** The issue may involve ongoing value, device availability, how customers receive what they paid for, plan changes, or pre-purchase information. Preserve the exact message and submitted build, identify which state the reviewer saw, and compare it with Apple’s current subscription requirements. Fix the smallest layer that fully resolves the finding, retest it from a known account state, then reply or resubmit with steps App Review can repeat.

Don’t start by rewriting every paywall or creating another subscription. A disclosure problem, an entitlement defect, and a weak recurring-value model need different corrections. The reviewer’s message and screenshot should determine which branch you follow.

## What Guideline 3.1.2 requires

Apple’s [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) divide the subscription rule into three parts:

- **3.1.2(a), permissible uses:** an auto-renewable subscription must provide ongoing value, last at least seven days, and work across all of the user’s devices where the app is available. Apple also warns against false pretenses, bait-and-switch behavior, and taking primary functionality away from customers who already paid for it when an app changes business model.
- **3.1.2(b), upgrades and downgrades:** plan changes should be seamless, and customers shouldn’t inadvertently subscribe to multiple variations of the same offering.
- **3.1.2(c), subscription information:** before purchase, the app should clearly explain what the customer receives for the price. It points to [Schedule 2 of the Apple Developer Program License Agreement](https://developer.apple.com/support/terms/apple-developer-program-license-agreement/), which requires clear disclosure of the subscription title, length, price, and price per unit when appropriate, with Privacy Policy and Terms of Use links accessible in the app.

Apple’s [subscription presentation guidance](https://developer.apple.com/app-store/subscriptions/) makes that last requirement concrete. The sign-up screen needs the subscription name and duration, the included content or service, the full renewal price shown clearly and prominently in the local currency, and a way for current subscribers to sign in or restore purchases. A free trial also needs its duration and the price charged after it ends. The app and App Store metadata must link to the Terms of Use and Privacy Policy.

Treat 3.1.2 as a customer journey, not a single text field. App Review can encounter different prices, offers, languages, account states, and plan-change paths in the same build.

## Preserve the exact rejection state

![App Store Connect App Review submissions history with completed and unresolved statuses](/screenshots/app-store-connect/app-review-history.jpg)

Before editing code, product configuration, or metadata, save the review message and attachment. Create a record that identifies the state Apple actually reviewed:

```text
App version and build:
Guideline subsection, if supplied:
Exact App Review message:
Reviewer device and OS, if supplied:
Screenshot or attachment:

Locale and storefront:
Account state: new / active / expired / restored
Paywall entry point:
Selected subscription:
Offer shown:
Observed result:
Expected result:
```

If the message says only that the subscription doesn’t comply, use Apple’s documented [Reply to App Review](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/reply-to-app-review-messages/) channel to ask one focused question:

```text
We are reviewing the Guideline 3.1.2 finding for version [version],
build [build]. Could you identify the subscription option, locale,
and screen state where App Review observed the issue?
```

Keep the question to the missing fact that separates possible causes. The correction is yours to design.

## Diagnose the rejection in five branches

Use the first branch supported by the reviewer’s evidence. More than one can apply, but each should have its own correction and retest.

| Branch | Evidence to inspect | Typical correction |
| --- | --- | --- |
| Ongoing value | What remains available or changes during every paid period | Clarify the recurring service, or redesign the product when the value is actually one-time |
| Price and terms | Name, duration, billed amount, renewal price, trial conversion, included service, legal links | Correct the rendered purchase screen and matching metadata |
| Access and fulfillment | Purchase, entitlement, unrelated access conditions, sign-in, restore, relaunch, and another supported device | Remove improper conditions or fix StoreKit and account-entitlement handling |
| Plan changes | Group, levels, upgrade, downgrade, crossgrade, duplicate-purchase paths | Correct product grouping, level order, UI, or entitlement behavior |
| Review evidence | Reviewer account, navigation, product availability, screenshot, and notes | Repair access or product information and give exact review steps |

### Branch 1: prove the subscription provides ongoing value

Write one sentence that completes this prompt:

> During each paid period, the subscriber receives or retains access to…

Software as a service, regularly updated content, cloud support, or access to a large or continually updated media library can answer that question. A permanent unlock delivered once may indicate that the product model, not the wording, is wrong.

Create a value ledger for each plan:

| Subscription | Value available during every paid period | What stops after expiration | Evidence in the submitted build |
| --- | --- | --- | --- |
| Example: Pro monthly | Cloud sync and the current Pro tool set | Pro service access | Paywall, account screen, and expiration test |

Compare the promise with the product customers actually receive, the public metadata, and the behavior after expiration. A maintenance claim invented for the table has no evidentiary value. Also compare the advertised offer with the service delivered so the fix doesn’t preserve a bait-and-switch.

If the rejection concerns converting a previously paid app to a subscription, separately list the primary functionality existing customers already bought and verify that it remains available.

### Branch 2: audit the rendered paywall, not the design file

The relevant evidence is the paywall App Review can see in the submitted build. Capture every meaningful state after prices and offers load from the App Store.

For each localized paywall, verify:

- a self-explanatory subscription name;
- the subscription duration;
- the content, features, storage, or service included during that period;
- the **full amount billed** as the most prominent price;
- the price per unit, when appropriate, displayed as supporting rather than dominant information;
- the standard renewal amount and period;
- the free-trial or introductory-offer duration, when present;
- the standard price charged after the offer;
- a working sign-in or restore route for existing subscribers;
- working Terms of Use and Privacy Policy links; and
- a purchase control whose label and nearby copy agree with the selected plan.

An annual option can show a monthly equivalent, but Apple says the amount billed must be the most prominent pricing element. A monthly equivalent or savings figure must be subordinate in position and size. Check the hierarchy on a real device: font size, weight, color, placement, clipping, and accessibility text size can change what appears primary.

Use a rendered-state matrix rather than one approved mockup:

| State | Full billed amount primary? | Renewal terms correct? | Included service clear? | Restore/sign-in works? | Legal links work? |
| --- | --- | --- | --- | --- | --- |
| Monthly, no offer |  |  |  |  |  |
| Annual, no offer |  |  |  |  |  |
| Eligible free trial |  |  |  |  |  |
| Ineligible for trial |  |  |  |  |  |
| Largest supported text size |  |  |  |  |  |

Repeat the matrix for every supported localization involved in the release. A correct English paywall doesn’t prove that a translated price, duration, or service description is accurate or visible.

### Branch 3: test purchase, entitlement, sign-in, and restore

A clear paywall can still fail 3.1.2 if a customer can’t receive the subscription across supported devices. Test the exact product and submitted build:

1. Purchase with a new Sandbox Apple Account, or one whose purchase history you cleared, in a selected storefront.
2. Verify the transaction and grant the intended entitlement.
3. Confirm access doesn’t require unrelated actions such as posting on social media, uploading contacts, or checking in a certain number of times.
4. Relaunch the app and confirm access remains correct.
5. Sign in or restore on another supported device where the app is available.
6. Test expiration and confirm only the subscription-backed access changes.
7. Repeat with a network failure and a delayed product response.

Record the product ID returned by StoreKit, the verified entitlement, and the customer-visible result. A successful button tap isn’t proof that access was granted, and a locally configured StoreKit test doesn’t prove the App Store Connect product matches the submitted build.

If Apple couldn’t locate or restore the purchase rather than objecting to the subscription model, compare the evidence with the broader [Guideline 2.1 app-completeness workflow](/blog/app-store-guideline-2-1-app-completeness-rejection/). Revised review notes can clarify a working path, but they can’t repair an implementation defect.

### Branch 4: inspect plan changes and duplicate-subscription risk

Apple says upgrades and downgrades should be seamless and shouldn’t let customers inadvertently subscribe to multiple variations of the same offering. Reconcile the app’s choices with the subscription groups and level order in App Store Connect.

![App Store Connect Subscriptions page showing the LaunchBuddy Pro subscription group with sensitive values redacted](/screenshots/app-store-connect/subscriptions.jpg)

For each plan pair, record:

```text
From product:
To product:
Same subscription group: Yes / No
Level relationship: upgrade / downgrade / crossgrade
Expected effective time:
Customer-facing explanation:
Entitlement before change:
Entitlement after change:
Test result:
```

Equivalent monthly and annual plans generally belong in one group so a customer can hold only one at a time. Separate groups allow separate active subscriptions and separate billing, so use them only when customers should be able to buy both services. The [subscription-groups guide](/blog/app-store-subscription-groups/) covers level order and transition timing in detail.

Test every directed path. Monthly-to-annual and annual-to-monthly aren’t one test, and an immediate upgrade has a different access transition from a downgrade that takes effect at renewal.

### Branch 5: reconcile App Store Connect and review evidence

Compare four records side by side:

1. the product ID, offer, and entitlement the submitted build uses;
2. the duration, price, availability, localization, and group configured in App Store Connect;
3. the paywall and purchase result visible to the reviewer; and
4. the App Review screenshot, notes, demo access, and submitted item.

The names don’t have to be identical in every internal field, but the customer-facing promise must describe the same service and billing terms. Check priority storefronts rather than assuming a base-country configuration proves all local prices and offers.

If the reviewer needs sign-in, seeded data, or a particular path to reach the paywall, keep that access active throughout review. The [In-App Purchase review guide](/blog/submit-in-app-purchase-for-review/) explains the product screenshot, notes, and submission packet. Put credentials only in App Store Connect’s private review fields, never in a public task or repository.

## Choose the correction layer

Map every finding to the system that owns it before making changes:

| Finding | Owning layer | Likely handoff |
| --- | --- | --- |
| App Store metadata or editable product information is inaccurate | App Store Connect | Correct it, then follow the controls shown for the unresolved submission |
| Reviewer access or instructions are incomplete | App Review information | Repair access and reply with exact steps |
| Paywall layout or copy is bundled in the app | App binary | Build, test, upload, and select a replacement |
| Purchase, restore, entitlement, or plan-change behavior is wrong | App or server implementation | Fix the behavior and provide a tested build or verified server correction as applicable |
| Recurring value is missing | Product model | Redesign the offering; wording alone doesn’t create ongoing value |

Apple says a metadata rejection can use the same build after the metadata issue is corrected. That doesn’t make every subscription correction metadata-only. [Reply without resubmitting](https://developer.apple.com/help/app-review/after-submitting-for-review/review-status/) when Apple only needs information or after a metadata or server-side correction; resubmitting starts a new review, after which App Review can no longer reply to the previous message. If code, bundled copy, entitlements, or packaged content changed, upload and submit the tested replacement build.

A submission is approved only when all its items are approved. If some items were accepted and you want to continue with them, Apple’s Unresolved Issues workflow says to [edit and resubmit or remove the rejected items](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/manage-a-submission-with-unresolved-issues/). After a correction that does require resubmission, open the submission with **Resolve** and verify the app version, build, subscription, group, and item status instead of treating a sent reply as proof of resubmission.

## Run a clean-account retest

Start each scenario from a known state. For new-customer and offer tests, use a new Sandbox Apple Account or [clear its purchase history](https://developer.apple.com/documentation/storekit/testing-in-app-purchases-with-sandbox). For restore and expiration tests, use an account that has already purchased.

| Scenario | What to verify |
| --- | --- |
| New customer, no offer | Correct plan, duration, full billed amount, renewal, purchase, and entitlement |
| New customer, eligible offer | Offer duration and price, post-offer renewal, purchase, and entitlement |
| Customer ineligible for offer | Standard terms replace the offer cleanly |
| Existing subscriber | Accurate current access plus working sign-in or restore |
| Upgrade, downgrade, and crossgrade | Correct timing, billing explanation, and entitlement transition |
| Another supported device | The subscription-backed access is available |
| Expired subscription | Subscription-backed access changes as designed; previously purchased primary functionality remains available when the app converted from a paid model |
| Offline or StoreKit error | No stale price, false eligibility, or misleading purchase state |

Save screenshots of the rendered terms and a test receipt for each corrected branch. Redact test credentials and unrelated account data before attaching evidence to App Review.

## Write a response App Review can repeat

Keep the reply tied to the cited finding:

```text
Guideline 3.1.2
App version: [version]
Build: [build] (new / unchanged)
Subscription product: [customer-facing name and product ID]

Finding:
[What App Review observed and the verified cause.]

Correction:
[Exact product, metadata, paywall, entitlement, or review-access change.]

Retest:
1. [Starting account state, storefront, and locale.]
2. [Navigation to the subscription.]
3. [Plan or offer to select.]
4. [Purchase, restore, or plan-change action.]

Expected:
[Visible terms and customer access after the action.]

Review access:
[State where private credentials or setup details were supplied.]
```

“3.1.2 fixed” is too vague by itself. Name the affected subscription and observable change. If Apple cited multiple localizations or products, use one finding, correction, and retest block for each.

Save the completed rendered-state matrix and retest results with the build number. That evidence is more useful on the next release than a generic “paywall checked” task, though it still can’t guarantee approval.

## Where LaunchBuddy fits

In LaunchBuddy, you can plan the affected app version on a taskboard, add tasks for each 3.1.2 finding, reviewer evidence, and pre-submission verification, and run a default submission checklist. These tools are available on the Free plan. Pro adds unlimited apps and releases plus custom reusable checklists.

LaunchBuddy doesn’t read the rejection, inspect a paywall, interpret App Review policy, configure subscriptions, test StoreKit, verify entitlements, reply to Apple, or guarantee approval. App Store Connect, the submitted build, your StoreKit test evidence, and App Review remain authoritative.

<a href="https://apple.co/3iFcjjW">Use LaunchBuddy to keep the 3.1.2 correction and resubmission checks attached to the release Apple reviewed</a>.
