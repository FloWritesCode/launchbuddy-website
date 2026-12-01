---
title: "How to Set an App Price in App Store Connect"
description: "Set an initial paid-app price in App Store Connect, choose a base country, review comparable storefront prices, check tax settings, and save a pricing receipt."
pubDate: 2026-12-01
---

**To set an app price in App Store Connect, open the app, choose Monetization → Pricing and Availability, select Add Pricing under Price Schedule, choose a base country or region and a price, review Apple's comparable prices for the other storefronts, then confirm.** You need an Account Holder, Admin, or App Manager role, and the Account Holder must accept the latest Paid Apps Agreement before the app can be sold.

Those eight steps set the price. The remaining decisions are which storefront anchors it, whether to override Apple's comparable prices, and what to record for later review. This guide covers the initial price for a paid app. In-App Purchases and auto-renewable subscriptions have their own pricing workflows.

## Set the initial app price in eight steps

Apple requires a price before you submit a paid app for review. Use its current [Set a price](https://developer.apple.com/help/app-store-connect/manage-app-pricing/set-a-price/) instructions as the interface source of truth:

1. In **Apps**, select the app.
2. Under **Monetization**, open **Pricing and Availability**.
3. In **Price Schedule**, select **Add Pricing**.
4. Choose a base country or region.
5. Choose the price for that base, then select **Next**.
6. Review the comparable prices Apple generated for the other storefronts. Leave a storefront unchanged if you want Apple to manage its tax- and foreign-exchange-related adjustments; selecting another price makes that storefront manually managed.
7. Select **Next** and review the upcoming price.
8. Select **Confirm**.

App Store Connect initially shows 25 commonly used price points for the selected base. **See Additional Prices** exposes more. Apple currently provides up to 800 price points by default and lets developers request access to 100 additional higher points, up to $10,000. The availability of a price point isn't a reason to use it.

Before confirming, answer three questions hidden inside this short flow:

- **Customer price:** what should someone pay in the market you understand best?
- **Storefront ownership:** which local prices should Apple manage, and which will you own?
- **Decision record:** what will the next price review need to know?

## Confirm the paid agreement and financial setup

The Account Holder must accept the latest Paid Apps Agreement. Without it, Apple says you can offer the app only for free. Acceptance can't be undone, so the Account Holder should review the terms rather than treating the agreement as a release checkbox.

Check **Business → Agreements** before troubleshooting the app's price controls. If the agreement isn't active, use the [App Store agreements status guide](/blog/app-store-agreements-status-meanings/) to identify the owner and next action.

Complete any tax or banking requests App Store Connect shows in Business. Banking information is required to receive payments, and Apple requires applicable tax forms before it processes banking information. These jobs are part of selling the app, but they aren't all prerequisites for selecting the price.

Keep these account-level jobs distinct:

| Job | Why it matters | Where to verify |
| --- | --- | --- |
| Accept the Paid Apps Agreement | Allows paid apps and In-App Purchases | Business → Agreements |
| Complete requested banking information | Is required to receive payments | Business |
| Complete applicable tax information | Must precede Apple's banking-information processing | Business |
| Classify the app's tax category | Helps Apple's service calculate applicable transaction tax | Pricing and Availability |

Don't report “paid launch ready” merely because a price was selected. Note any unresolved agreement, banking, or tax work and its owner.

## Choose a base country you understand

The base country or region is the anchor for the schedule. Apple keeps its price unchanged when taxes or exchange rates move, while it may periodically adjust automatically managed prices in other storefronts. Apple says it will notify you before those adjustments.

Choose the base where you can best judge the customer price, not automatically the country with the largest population or the currency you happen to use personally. Useful evidence includes:

- Your intended first customers and their purchasing context
- The storefront where comparable apps and alternatives are best understood
- The currency used in your launch plan and support material
- Whether the price includes taxes in the way customers in that market expect
- The estimated proceeds App Store Connect displays for the candidate price

Save a short base-country record:

```text
Base storefront:
Customer price:
Why this market is the decision anchor:
Comparable customer alternatives reviewed:
Estimated proceeds shown by App Store Connect:
Decision owner and date:
```

“Competitors charge $4.99” isn't enough. A utility that replaces a recurring service, a focused creative tool, and a small companion app solve different jobs even when they share an App Store category. Compare the buyer's outcome, credible alternatives, and the support you'll provide. No single App Store price maximizes proceeds for every app.

## Pick a starting price with a decision sheet

Avoid choosing from Apple's menu while you're still deciding what the app is worth. Prepare a few candidate prices first, then inspect the available price points and estimated proceeds in App Store Connect.

| Candidate customer price | Estimated proceeds | Closest alternative | Required units for target proceeds | Reason to choose or reject | Review trigger |
| --- | --- | --- | --- | --- | --- |
| Price A | Copy from App Store Connect | Free or cheaper alternative | Calculate with your target | Why this price fits or fails the app's promise | Date or observed condition |
| Price B | Copy from App Store Connect | Closest paid alternative | Calculate with your target | Why this price fits or fails the app's promise | Date or observed condition |
| Price C | Copy from App Store Connect | Costlier product or manual workflow | Calculate with your target | Why this price fits or fails the app's promise | Date or observed condition |

This is a decision aid, not a revenue forecast. Customer price and proceeds aren't interchangeable. Apple defines proceeds as the customer price minus applicable taxes and its commission; Sales and Trends proceeds are estimates rather than final payments.

If you need a simple viability check, use your own inputs:

```text
Required paid app units =
  target proceeds for the period
  ÷ estimated proceeds per sale shown by Apple
```

The result isn't a prediction. It shows what the candidate price implies. If the required units look implausible for your audience, revisit the business assumption instead of changing storefront prices at random.

## Decide who owns prices outside the base storefront

Apple generates comparable prices for the other 174 storefronts across 43 currencies. Those prices account for foreign exchange rates, certain taxes, and common local pricing conventions. “Comparable” does not mean a direct currency conversion.

There are two ownership models:

| Model | What you do during setup | What happens later |
| --- | --- | --- |
| Apple-managed comparable pricing | Leave the generated storefront price unchanged | Apple may adjust it for tax or foreign-exchange changes and notifies you in advance |
| Manually managed storefront | Select a different local price | You become responsible for keeping that storefront current |

Manual pricing can be appropriate when you have specific market evidence, but every override creates a maintenance obligation. Record each one:

| Storefront | Apple comparable price | Chosen price | Reason for override | Review trigger | Owner |
| --- | --- | --- | --- | --- | --- |
| Base | Price | Price | Decision anchor | Commercial review date | Name |
| Priority market | Price | Price or unchanged | Evidence | Tax, currency, or positioning change | Name |
| Priority market | Price | Price or unchanged | Evidence | Tax, currency, or positioning change | Name |

Don't manually adjust every storefront merely to make the endings look consistent. If you have no country-specific reason and no owner for future reviews, Apple's comparable price is the more maintainable starting point.

## Check the tax category before submission

Open **Pricing and Availability → Tax Category** and verify that the category accurately describes the app. Apple uses the selection alongside app metadata, legal-entity details, customer attributes, and other inputs when calculating tax in applicable locations.

If you make no change, Apple assigns the **App Store software** category to the app and its In-App Purchases. That default still needs an accuracy check. Apple's [tax-category reference](https://developer.apple.com/help/app-store-connect/manage-app-information/set-a-tax-category) lists other categories and says an inappropriate selection can violate developer agreements and local law.

Tax-category changes affect future transactions and may take up to an hour to appear. They can also change estimated proceeds. Consult a qualified tax adviser when the correct classification isn't clear; a project checklist can't make the legal determination.

## Save an initial-pricing receipt

After confirming, reopen Price Schedule and preserve a compact receipt:

```text
App record:
Confirmed at:
Confirmed by:

Paid Apps Agreement status checked:
Base country or region:
Base customer price:
Estimated base proceeds:
Tax category:

Apple-managed storefronts:
Manual storefront overrides:
Reason for each override:

Pre-order active: Yes / No
Active or upcoming price:
Release that prompted this decision, if any:
Next review trigger:
Verification owner:
```

Pricing belongs to the app record, not an individual version. You can link the decision to the release work that prompted it, but that doesn't make price version metadata. The receipt also prevents two ambiguities: “$4.99” means little without a storefront and currency, while “all prices set” says nothing about who owns future changes.

For a pre-order, check the price alongside the regional launch plan. Apple charges a paid pre-order customer the lower of the price accepted at pre-order and the price on release day. The [App Store pre-order guide](/blog/app-store-pre-order/) covers that wider handoff.

## Verify the price before and after release

Before submission:

- Reopen Price Schedule and confirm the base and upcoming price
- Review the priority storefronts rather than checking only the base
- Confirm every manual override has a reason and owner
- Verify the tax category and displayed estimated proceeds
- Check that product-page copy, campaign material, and support answers don't quote a conflicting price
- Save the receipt with the exact app record

After release, verify the live customer price in the markets that matter most. Record the storefront, expected price, observed price, and time checked. A sample can't prove that all storefronts are correct, so use App Store Connect as the authoritative schedule.

For the first review, read **app units**, **sales**, **proceeds**, and **refunds** together. Apple defines Sales as the amount billed to customers, inclusive of applicable taxes it collects and remits. Proceeds are the estimated amount received after applicable taxes and Apple's commission, not a final payment figure.

Choose the review window and territory segments in advance, and note launches, featuring, campaigns, seasonality, or product-page changes that could explain the result. A weak week doesn't prove the price is wrong, and a strong week doesn't prove the price caused demand. Use the [App Store Connect analytics guide](/blog/app-store-connect-analytics/) for metric definitions and a complete comparison workflow.

## Change the price later without rewriting the initial decision

An initial price is a starting hypothesis, not a permanent promise. Preserve the receipt, then create a separate record when new evidence justifies a global, temporary, or custom change.

Changing the base later takes effect immediately and permanently deletes scheduled app price changes. Associated In-App Purchases also inherit the new base unless their price or base was configured separately. The [App Store price change schedule guide](/blog/app-store-price-change-schedule/) covers those change paths, regional timing, and verification.

## Where LaunchBuddy fits

LaunchBuddy can keep the pricing receipt, prerequisite checks, storefront owners, and post-launch review with the app's planning work. If a release prompted the decision, add the follow-up tasks there without treating price as version metadata.

Release planning, taskboards, and default App Store submission checklists are available on the Free plan within its two-app and two-release limits. Pro adds custom checklists, unlimited apps and releases, and an App Store Connect analytics dashboard when a valid API key is connected.

LaunchBuddy doesn't set, recommend, approve, or verify an App Store price. It doesn't read the Paid Apps Agreement, banking or tax status, choose a tax category, maintain local prices, or replace Sales and Trends or financial reports. App Store Connect remains the source of truth for the price and account state; LaunchBuddy's role is to organize the decision, evidence, and follow-up work.

<a href="https://apple.co/3iFcjjW">Download LaunchBuddy and keep your next pricing decision with the release work it affects</a>
