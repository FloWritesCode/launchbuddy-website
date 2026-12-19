---
title: "App Store Digital Goods and Services Questionnaire Checklist"
description: "Complete Apple’s Digital Goods and Services questionnaire with an app-by-app, region-by-region payment-path inventory and an EU lock review."
pubDate: 2026-12-19
---

To complete the **App Store Digital Goods and Services questionnaire**, first document whether customers can consume digital content, features, subscriptions, or other digital experiences in the app. If they can, map how they pay for or access them in every country or region where they’re offered. Then open **Apps → your app → App Information → Digital Goods and Services in Your Apps**, select **Get Started**, answer the questions, review the confirmation page, and save.

An Account Holder, Admin, or App Manager can complete the form. Apple says no action is required when the questionnaire doesn’t appear for an app. Before saving, give every European Union answer a second review: [Apple’s questionnaire instructions](https://developer.apple.com/help/app-store-connect/manage-app-information/complete-the-digital-goods-and-services-questionnaire/) say those choices remain locked for 12 months after submission and can’t be changed.

## Digital Goods and Services questionnaire checklist

- [ ] Confirm the questionnaire appears for this app.
- [ ] Assign an Account Holder, Admin, or App Manager to submit it.
- [ ] Inventory every digital good or service customers can consume in the app.
- [ ] Include content, features, subscriptions, and other digital experiences.
- [ ] Record how each item is paid for or accessed in each applicable country or region.
- [ ] Distinguish Apple In-App Purchase, alternative payment processing, and out-of-app offers where they’re actually used.
- [ ] Verify the inventory against the production build, storefront configuration, entitlements, and customer-facing purchase paths.
- [ ] Route payment-policy or legal uncertainty to a qualified owner before choosing an answer.
- [ ] Review the generated confirmation page against the inventory.
- [ ] Have a second person verify every European Union choice before saving.
- [ ] Save a dated completion record and the evidence used.
- [ ] Add change triggers so future payment or regional changes reopen the review.

## 1. Start with what customers consume

Apple defines digital goods and services as content, features, subscriptions, and other digital experiences offered or consumed within an app. That definition is broader than a list of products in App Store Connect.

Audit the customer experience in the production app:

- permanent feature unlocks;
- renewable or fixed-duration access;
- credits, virtual currency, or other consumable units;
- paid digital content;
- access purchased elsewhere and recognized after sign-in;
- links or calls to action that lead to an out-of-app offer;
- alternative payment processing exposed inside the app;
- free access that becomes paid in another account state or region.

Don’t answer **No** merely because there’s no paywall on the first screen or no new In-App Purchase in the current release. The question is whether customers can consume digital goods or services in the app, not whether this version added one.

If the product model is unclear, first use the [In-App Purchase types guide](/blog/in-app-purchase-types/) to separate the customer promise from the StoreKit product type. That analysis informs the inventory, but it doesn’t answer the questionnaire by itself.

## 2. Build one row per offering and region

The form branches after the first answer. Apple says that if customers can consume digital goods or services, you must confirm whether the app uses Apple In-App Purchase exclusively or select the available payment options for each country or region where those goods or services are offered.

A single app-level note such as “we use StoreKit” is too coarse when access paths vary. Use a matrix:

| Digital offering | Country or region | Consumed in app? | Apple IAP | Alternative processing | Out-of-app offer | Evidence | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Premium lesson library | Germany | Yes | Yes | No | No | Paywall build, product ID, purchase test | Monetization owner |
| Premium lesson library | Region with a different production path | Yes | No | Verified actual setting | Verified actual setting | Production configuration and tested path | Monetization owner |
| Printed workbook | All selected regions | No digital consumption from this item | Not applicable | Not applicable | Not applicable | Product specification and fulfillment path | Product owner |

The second row is deliberately not a legal template. Replace it with the app’s actual production behavior and the choices shown in the live questionnaire. Regional payment rules and permitted options can change; a checklist shouldn’t guess which model an app is entitled to use.

Create separate rows when the same subscription or feature has different access paths. Also separate physical goods or offline services from digital experiences rather than assuming one purchase model describes the whole app.

## 3. Reconcile three sources of truth

Before entering answers, compare the matrix with three kinds of evidence:

1. **Product evidence:** what the customer receives, where it’s consumed, and which account state unlocks it.
2. **Technical evidence:** the release build, storefront checks, entitlements, remote configuration, paywall routes, external links, and server-side access logic.
3. **Commercial evidence:** the active In-App Purchase catalog, approved regional payment setup, and current customer-facing offer.

Test a representative account for every distinct path. A source-code flag doesn’t prove the deployed service honors it, and an App Store Connect product record doesn’t prove the submitted build presents or unlocks it correctly.

Keep safe references rather than secrets in the working record:

```text
App and Apple ID:
Build or production version reviewed:
Digital offering:
Country or region:
Consumption path:
Payment or access path:
Evidence checked:
Policy or legal owner:
Technical verifier:
Decision:
Decision date:
Next recheck trigger:
```

Don’t put credentials, payment tokens, private keys, or confidential legal documents in a release task. Record the owner and controlled evidence location instead.

## 4. Keep app availability separate from payment-path answers

App availability tells you where the app can be downloaded. The questionnaire asks how customers consume and access digital goods and services across regions. They are related checks, but they aren’t interchangeable.

Use the app’s selected storefronts as the starting set, then verify where each digital offering and payment path is actually enabled. Apple’s [app availability documentation](https://developer.apple.com/help/app-store-connect/manage-your-apps-availability/manage-availability-for-your-app-on-the-app-store/) notes that a customer’s Apple Account country or region determines the App Store storefront used for purchases.

Likewise, In-App Purchase availability is product-specific. Apple provides a separate [availability control for each In-App Purchase](https://developer.apple.com/help/app-store-connect/manage-in-app-purchases/set-availability-for-in-app-purchases/), and an available product may still be unavailable for purchase because of its status. The [In-App Purchase availability guide](/blog/in-app-purchase-availability/) explains how to verify those storefronts without confusing them with app availability or review status.

This separation catches useful mismatches:

- the app is available in a region where a paid feature is disabled;
- the feature is available, but only one of several payment paths is active there;
- an existing subscriber can consume access bought elsewhere even though no purchase button appears;
- a remotely configured offer differs from the submitted build’s default path.

Record the observed behavior. Don’t collapse a mixed regional setup into the answer that applies to the largest market.

## 5. Treat the European Union choices as a lock gate

Apple’s documented 12-month lock changes the risk of the final Save action. It isn’t a routine “fix it later” field for European Union choices.

Use a specific pre-save gate:

```text
EU countries or regions reviewed:
Production payment paths compared:
Out-of-app offers compared:
Alternative processing compared:
Apple IAP use compared:
Policy or legal review completed by:
Technical verification completed by:
Second reviewer:
Confirmation page matched to inventory:
Approved to save at:
```

If any EU row is unresolved, stop before Save and use Apple’s contact route or qualified advice. This article can organize evidence, but it can’t decide whether a payment option is permitted, whether an entitlement applies, or which answer is legally correct.

## 6. Complete the form in App Store Connect

With the inventory approved:

1. In App Store Connect, open **Apps** and select the app.
2. Under **General**, open **App Information**.
3. Scroll to **Digital Goods and Services in Your Apps**.
4. Select **Get Started**.
5. Answer whether customers can consume digital goods and services in the app.
6. If the answer is **No**, select **Next**.
7. If the answer is **Yes**, confirm exclusive Apple In-App Purchase use or select the payment options actually available in each applicable country or region, then select **Next**.
8. Compare the Confirmation page with the approved matrix.
9. Make any corrections before submission.
10. Select **Save**.

Apple says saved answers can later be opened with **Edit**, subject to the 12-month European Union lock. Capture the date, submitter, answer scope, and evidence version after Save. A screenshot of the confirmation alone is weaker than a completion record that also explains why the answers were selected.

## 7. Reopen the review when the payment path changes

The questionnaire is app-level information, but its evidence can become stale as the app changes. Add a release trigger for:

| Change | Review to reopen |
| --- | --- |
| First digital feature, content purchase, or subscription | Initial Yes/No answer and every offered region |
| New StoreKit product | Digital-offering inventory and affected regional paths |
| Website purchases become available in the app after sign-in | Out-of-app access path |
| New external link, call to action, or alternative processing | Affected countries or regions and policy review |
| Remote configuration changes purchase routes | Production-path evidence |
| App or In-App Purchase availability changes | Region matrix |
| Payment provider, entitlement, or commercial model changes | Technical, policy, and regional verification |
| New platform with different purchase behavior | Whole app-level answer set |

For the rest of the submission surface, pair this check with the broader [App Store Connect release checklist](/blog/app-store-connect-release-checklist/). The trigger should name the affected offering and region; “questionnaire checked” doesn’t preserve enough context for the next release.

## Where LaunchBuddy fits

LaunchBuddy can track the inventory, second review, and future recheck as release tasks, with a safe evidence reference in a project note. Release planning and taskboards are included on the Free plan within its limit of one app and two releases per app; project notes are limited. Custom reusable checklists and unlimited apps, releases, and project notes require Pro.

LaunchBuddy doesn’t inspect the binary, discover payment paths, interpret payment rules, choose answers, edit this App Store Connect field, or submit the questionnaire. App Store Connect remains the official record, while the developer and qualified policy or legal owners remain responsible for accurate answers.

Before a regional payment change reaches production, <a href="https://apple.co/3iFcjjW">download LaunchBuddy and add the questionnaire review to the release that changes it</a>.
