---
title: "Consent for Subscription Offer Conversions: Korea Guide"
description: "Plan subscription offer conversions in Korea with the right consent branch, Apple messaging cadence, support handoff, and post-offer checks."
pubDate: 2026-12-11
---

**For customers in the Republic of Korea, Apple may request consent before a free or discounted introductory or subscription offer converts to the standard paid subscription. Apple handles the request through email, an in-app sheet, or push notification. The consent path does not apply when an active subscriber redeems the offer or when the offer price is equal to or higher than the standard subscription price.**

This is a conversion rule, not a general requirement to add your own consent screen. For developers, the practical work is to identify which offers can enter Apple's flow, record when that flow starts, make the standard terms clear, and verify the outcome instead of assuming every redemption becomes a paid renewal.

Apple's current reference documents the Republic of Korea specifically. Recheck the [consent for subscription offer conversions](https://developer.apple.com/help/app-store-connect/reference/in-app-purchases-and-subscriptions/consent-for-subscription-offer-conversions/) page before each campaign because storefront policies and communication schedules can change. This guide is an operational workflow, not legal advice; use qualified counsel for legal interpretation.

## Separate offer conversion from a price increase

An offer conversion occurs when a free or discounted offer reaches its end and the subscription is due to continue at the standard price. Examples include an introductory free trial moving to its normal monthly price or a renewing offer code reaching the end of its offer period.

A subscription price increase is different. It changes the price of an existing standard subscription. Apple has a separate notice-and-consent policy for that event, which is covered in the [subscription price increase guide](/blog/app-store-subscription-price-increase/).

Keep the two records separate:

| Question | Offer conversion | Standard price increase |
| --- | --- | --- |
| What changes? | An offer ends and standard pricing begins | An existing standard price changes |
| Which date matters? | Offer redemption, offer duration, and expected conversion | Scheduled price-change date and subscriber renewal |
| Which Apple policy applies? | Storefront-specific offer-conversion consent | Subscription price-increase notice or consent |
| What should you measure? | Offer-to-paid conversion and later churn | Renewal, cancellation, and proceeds by price cohort |

Avoid copying the timing from a price-increase runbook into an offer campaign. Apple explicitly says the timing and frequency for Korean offer conversions may differ from standard price-increase communications.

## Step 1: Put every Korean offer through two checks

Start with the subscriber state and the actual offer price. Apple's documented exceptions are narrow:

1. **The customer already has an active subscription.** Apple does not collect conversion consent for an offer redeemed by an existing subscriber. Its examples include promotional and retention offers.
2. **The offer price is equal to or higher than the standard subscription price.** Apple does not collect consent in this case either. Its example is a two-month pay-up-front offer priced at the standard monthly price.

When either exception applies, the offer converts to the standard price without a consent request, and Apple's special messaging cadence does not apply.

Use this triage table before launch:

| Offer path | Subscriber state to verify | First consent check | Then verify |
| --- | --- | --- | --- |
| [Introductory offer](https://developer.apple.com/help/app-store-connect/manage-subscriptions/set-up-introductory-offers-for-auto-renewable-subscriptions/) | New or returning customer eligible for the group offer | Not covered by the active-subscriber exception | Compare configured offer price with standard price |
| [Offer code](https://developer.apple.com/help/app-store-connect/manage-subscriptions/set-up-subscription-offer-codes/) | New, active, or expired, according to code eligibility | Active subscribers are exempt; do not treat new and expired customers as active | Compare offer price with standard price and confirm renewal is enabled |
| [Promotional offer](https://developer.apple.com/help/app-store-connect/manage-subscriptions/set-up-promotional-offers-for-auto-renewable-subscriptions/) | Existing or previously subscribed customer | An active subscriber is exempt; a previously subscribed customer needs a separate branch | Compare offer price with standard price |
| [Win-back offer](https://developer.apple.com/help/app-store-connect/manage-subscriptions/set-up-win-back-offers/) | Lapsed subscriber | Lapsed is not the active-subscriber exception | Compare offer price with standard price |
| Retention offer | Customer with an active subscription | Apple's active-subscriber exception applies | Preserve the configured terms as evidence |

This matrix is a preflight, not a substitute for Apple's live storefront behavior. In particular, “promotional offers are exempt” is too broad. Apple ties the exception to an already active subscription, while promotional offers can also be presented to previously subscribed customers.

If you are still designing the acquisition path, the [introductory-offers guide](/blog/app-store-introductory-offers/) covers eligibility and setup. For redeemed campaigns, use the [subscription offer-code workflow](/blog/app-store-subscription-offer-codes/) to preserve the code audience, renewal choice, and test evidence.

## Step 2: Record the consent window from the offer duration

Apple's schedule is based on the offer duration, not the standard subscription's billing period. Preserve the exact duration selected in App Store Connect and map it to the current schedule:

| Offer duration | Apple starts the consent window | Follow-up cadence Apple documents |
| --- | --- | --- |
| 3 days | 24 hours after redemption | No follow-up |
| 7 days | 24 hours after redemption | At three days from renewal: push notification, email, and in-app sheet |
| 2 weeks | 24 hours after redemption | Every 7 days by push notification, email, and in-app sheet |
| 1 month | 24 hours after redemption | Every 7 days by push notification, email, and in-app sheet |
| Longer than 1 month | 30 days before renewal | Every 7 days by push notification, email, and in-app sheet |

Apple's seven-day row says “3 days from renewal date,” which is ambiguous about direction. Preserve that wording in support planning; do not calculate a dated promise without rechecking the live page.

Build a conversion record for each materially different Korean offer:

```text
App and subscription group:
Subscription product:
Offer reference and type:

Republic of Korea included: Yes | No
Eligible subscriber state: New | active | expired
Offer mode: Free | pay as you go | pay up front
Offer duration:
Offer price:
Standard subscription price and period:
Auto-renew to standard price: Yes | No

Active-subscriber exception: Yes | No
Offer-price exception: Yes | No
Apple consent path expected: Yes | No | recheck required

Redemption date used for test:
Expected consent-window start:
Expected standard-price conversion date:
Terms and support copy reviewed:
Owner:
Evidence reviewed on:
```

Skip a home-grown effective-monthly-price formula for the exception. Save the configured offer and standard price, then apply Apple's current wording. If a bundled duration, local price, or unusual sequence makes the comparison unclear, stop and get a definitive answer before promoting the offer.

## Step 3: Test the terms and entitlement path, not Apple's production message

[StoreKit Testing in Xcode](https://developer.apple.com/documentation/xcode/setting-up-storekit-testing-in-xcode) is a local environment, while Apple's [Sandbox](https://developer.apple.com/help/app-store-connect/test-in-app-purchases/overview-of-testing-in-sandbox/) uses App Store infrastructure. Together they can exercise product presentation, offer redemption, transactions, and accelerated subscription events. Neither environment proves that a production customer in Korea received Apple's production email, push notification, or in-app consent sheet on a particular date.

Use a bounded test plan:

1. In Sandbox, use an account associated with the Republic of Korea storefront; Apple documents the storefront setting in [Sandbox Apple Account settings](https://developer.apple.com/help/app-store-connect/test-in-app-purchases/manage-sandbox-apple-account-settings/).
2. Confirm the intended subscriber state before redemption.
3. Verify the product, offer type, duration, local price, and standard renewal terms.
4. Redeem the offer through the supported path.
5. Grant access only from verified transaction state.
6. Advance through expiration or conversion in the test environment.
7. Verify entitlement behavior after every transaction change and app relaunch.
8. Save the environment, account state, dates, and observed transaction outcome.

Test at least one path covered by an exception and one path expected to enter the consent flow. The goal is not to imitate Apple's messaging. It is to prove that your app remains correct whether the subscription converts, stays in an offer period, or no longer provides an active entitlement.

Avoid promising a production conversion outcome that Apple's special consent page does not document. Use verified subscription state as the authority for access, and direct customers to Apple's subscription-management flow for their own status.

## Step 4: Prepare support without impersonating Apple

Your paywall and campaign copy should already state:

- the offer price and duration;
- whether the offer renews automatically;
- the standard price and billing period after the offer;
- how to manage or cancel the subscription;
- any eligibility or expiration conditions you control.

For a Korean campaign that can enter the consent path, give support a separate brief:

```text
Campaign and offer reference:
Eligible subscriber states:
Offer and standard terms:
Apple consent path expected for:
Documented exceptions:
Expected Apple communication window:
Where the customer manages the subscription:
What support can verify:
What support cannot see or change:
Escalation owner:
```

Support should not tell a customer that replying to your email, accepting an in-app prompt built by your team, or opening a ticket counts as Apple's consent. It also should not claim a customer ignored a message that you cannot verify they received.

A useful response stays within observable facts: identify the configured offer, explain the standard terms, show where subscriptions are managed, and ask for non-sensitive evidence of the current status when troubleshooting. Never ask for an Apple Account password, complete payment details, or raw purchase credentials.

## Step 5: Launch in cohorts and verify the complete sequence

Separate a configuration check from an outcome check.

**Before launch or distribution**

1. Reopen the offer and compare it with the conversion record.
2. Confirm that the Republic of Korea is included where the offer supports storefront selection.
3. Recheck customer eligibility and whether the offer renews to the standard price.
4. Review the two consent exceptions.
5. Test purchase and entitlement behavior.
6. Approve customer and support copy.
7. Save a baseline for offer volume, paid subscriptions, and churn.

**After redemption begins**

1. Confirm that the intended Korean audience can redeem the offer.
2. Record actual redemption dates for the cohort.
3. Wait until the applicable consent and conversion windows have elapsed.
4. Verify current entitlements from transaction state.
5. Review support cases without assuming that silence means consent.
6. Analyze offer conversion only after the cohort has had time to reach standard pricing.

Apple's [Offers dashboard](https://developer.apple.com/help/app-store-connect-analytics/monetization/offers) includes offer volume, conversion to paid subscriptions, churn, lifecycle metrics, billing status, territory, and acquisition source. Filter by territory and offer where possible. Keep raw counts alongside rates, especially for a small Korean cohort.

Use an outcome table that prevents three different events from collapsing into “conversion”:

| Cohort | Redemptions | Consent path expected | Reached conversion date | Paid conversions | Churn after offer | Billing issues | Decision |
| --- | ---: | --- | ---: | ---: | ---: | ---: | --- |
| Korean new subscribers | Count | Yes / No / recheck | Count | Count | Count | Count | Continue / revise / stop |
| Korean active subscribers | Count | No under active-subscriber exception | Count | Count | Count | Count | Continue / revise / stop |
| Korean expired subscribers | Count | Yes / No / recheck | Count | Count | Count | Count | Continue / revise / stop |

A redeemed offer is not a paid conversion. A paid conversion is not a later renewal, and a cancellation is not proof that the consent flow caused it. Review cohorts only after they have reached the event being judged.

## Worked example: one offer code, three subscriber states

Suppose a monthly subscription has a one-month discounted offer code in Korea. The code is available to new, active, and expired subscribers and renews at the standard monthly price.

One undifferentiated campaign row would hide the important difference. Split it:

1. **Active subscribers:** Apple's active-subscriber exception means no conversion-consent request. Verify the terms and entitlement sequence.
2. **New subscribers:** the active-subscriber exception does not apply. Check whether the offer-price exception applies; if not, plan against the one-month cadence.
3. **Expired subscribers:** previous subscription history does not make the customer active. Run the same price check and cadence planning as a separate cohort.

Now the support brief, expected dates, and analytics interpretation match the customer's state. If paid conversion is lower only in one branch, you have a useful investigation target instead of a blended rate with no explanation.

## Where LaunchBuddy fits

App Store Connect is authoritative for offer configuration and Apple's Offers analytics. StoreKit supplies transaction state; your app or server must verify that state and enforce entitlements. Apple owns the Korean consent request and its delivery channels.

LaunchBuddy does not determine whether a customer must consent, show their consent state, send Apple's messages, configure subscription offers, or replace offer-level reporting. Use it for the surrounding release work: keep the conversion record, test cases, copy review, support handoff, and dated cohort review with the relevant app and release.

Release planning, taskboards, default submission checklists, limited project notes, and iCloud sync are available on LaunchBuddy's Free plan for up to two apps and two releases. With App Store Connect API credentials, Pro adds selected subscription metrics, but the Apple Offers dashboard remains the authority for offer conversion and churn.

<a href="https://apple.co/3iFcjjW">Download LaunchBuddy and keep your Korean offer-conversion checks with the release plan</a>.
