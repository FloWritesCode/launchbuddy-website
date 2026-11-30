---
title: "App Store Availability Status Meanings and Fixes"
description: "Decode every country-level App Store availability status, find the owner and next action, and verify an app is live in each intended storefront."
pubDate: 2026-11-30
---

An **App Store availability status** tells you whether your app is live in one specific country or region, waiting for a release or pre-order event, processing a change, or blocked by a regional requirement. Open **Apps → your app → Pricing and Availability → App Availability → Manage**, then read the status beside the affected country or region.

Start with the exact label. **Available** means the app is live in that storefront. A **Processing** status should finish within 24 hours. **Not Available** reflects your distribution selection. Labels such as **Missing App Rating**, **Missing Tax Form**, or **ICP Filing Number Invalid** name a requirement that must be resolved. For **Cannot Sell App**, hover over the status and capture Apple's displayed reason before choosing a fix.

These are country-level storefront statuses. They aren't the same as an app-version status such as Waiting for Review, Pending Developer Release, or Ready for Distribution.

## Find the country-level status before troubleshooting

Apple's [availability instructions](https://developer.apple.com/help/app-store-connect/manage-your-apps-availability/manage-availability-for-your-app-on-the-app-store/) use this path:

1. In App Store Connect, open **Apps** and select the app.
2. Select **Pricing and Availability**.
3. Scroll to **App Availability** and select **Manage**.
4. Under **Availability**, find the affected country or region and copy its exact **App Store status**.

The Account Holder, an Admin, or an App Manager can set app availability. A customer's Apple Account country or region determines the storefront they use; device language or physical location isn't the deciding setting.

Before changing anything, preserve a small incident record:

```text
App and platform:
Country or region:
App Store availability status:
App-version status:
Expected result:
Last availability or release change:
Observed at:
Public product-page result:
Owner:
```

That record keeps a regional availability problem from being mistaken for App Review, build processing, pricing, or a customer-device problem.

## Every App Store availability status and its next action

Use Apple's current [app and submission status reference](https://developer.apple.com/help/app-store-connect/reference/app-information/app-and-submission-statuses/) as the authority. This table adds the operational next step and a practical completion check.

| Availability status | What it means | Next action | Evidence that closes the issue |
| --- | --- | --- | --- |
| **Available** | The app is live for users in that country or region. | Don't change availability just to refresh it. Confirm the reporter is using that storefront and inspect the public product page. | The intended product page is visible in that storefront. |
| **Available on App Release** | The app will become available after its scheduled date or after you manually release it. Apple shows this only when the app has never been released in any region. | Check the version's release option and the event still required. | The release event occurs and the country moves through processing to Available. |
| **Pre-Order Pending Developer Release** | The pre-order will publish after you release a version. | Release the approved version when the pre-order page is ready to go public. | The country enters Processing to Pre-Order, then shows the scheduled pre-order status. |
| **Pre-Order (Scheduled Release [date])** | The pre-order is live; customers can pre-order, but the app won't be downloadable or purchasable there until the displayed date. | Verify the product page and keep the scheduled date under change control. | The live page accepts pre-orders and the displayed date matches the plan. |
| **Processing to Available** | Apple is making the app available. It should finish within 24 hours. | Wait and preserve the start time. Contact Apple if the same country remains in this state for more than 24 hours. | The status becomes Available and the storefront page is live. |
| **Processing to Not Available** | Apple is removing the app from that storefront. It should finish within 24 hours. | Wait; after 24 hours, contact Apple if it hasn't completed. | The status becomes Not Available and the app is absent for new customers in that storefront. |
| **Processing to Pre-Order** | Apple is publishing the pre-order. It should finish within 24 hours. | Wait; after 24 hours, contact Apple if it hasn't completed. | The scheduled pre-order status and public pre-order page are visible. |
| **Not Available** | You indicated that the app shouldn't be distributed in that country or region. | If intentional, document the exclusion. If not, an eligible role should edit Manage Availability and select the region. | The saved selection matches the intended footprint; if added, processing completes and the page becomes live. |
| **Missing App Rating** | The app has no age rating, so it can't be available in that country or region. | Complete an evidence-based age-rating questionnaire, save it, and recheck the affected countries. | The missing-rating label clears and intended storefronts proceed toward availability. |
| **Missing Tax Form** | The app isn't available in Brazil because Brazilian tax information hasn't been submitted. | Route the request to the account owner responsible for tax information and complete only the form Apple requests. Get qualified tax advice when needed. | App Store Connect accepts the required information and Brazil's availability status changes. |
| **Missing Game registration number** | The app isn't available in China mainland because the required approval number and supporting documents from China's National Press and Publication Administration are missing. | Have the responsible legal or publishing owner provide the required approval record and documents. | Apple accepts the information and the country-level status changes. |
| **ICP Filing Number Missing** | The app lacks a valid Internet Content Provider filing number required for China mainland. | Supply the applicable filing number through Apple's documented flow. Don't copy a number from another app or entity. | The missing-number status clears after Apple processes the record. |
| **ICP Filing Number Invalid** | The filing number or app metadata doesn't match the information filed with China's Ministry of Industry and Information Technology, or both. | Compare the Apple record with the authoritative filing, correct the mismatch, and preserve the submitted values. | The invalid status clears after the corrected record is accepted. |
| **Cannot Sell App** | The app can't be sold in that country or region; Apple exposes the specific reason when you hover over the status. | Capture the exact reason, assign that requirement, and contact Apple if the displayed explanation doesn't provide a usable path. | The named blocker is resolved and the country-level status changes. |

Don't turn the color alone into a diagnosis. Apple uses red for unavailable, yellow for action or processing, and green for available, but the label tells you whether to act, wait, or verify.

Removing a country affects new availability, not every prior customer relationship. Apple says people who previously downloaded the app there can continue to receive updates and can redownload it from purchase history while the necessary contract remains active. Don't use **Not Available** as proof that existing users lost access.

## Fix processing statuses without restarting the clock

Apple gives all three country-level processing transitions the same limit: they should complete within 24 hours. Contact Apple if the affected country remains stuck after that point.

Use the first observed time as the timer:

```text
Country or region:
Processing status:
Change that triggered it:
Change confirmed at:
First observed processing at:
24-hour threshold:
Status after threshold:
Apple case, if opened:
```

Avoid deselecting and reselecting a country while Apple is still inside that window. It changes the desired state and weakens the timeline you need for escalation. If only three of 20 added countries remain in Processing to Available, open a case for those three rather than describing the entire launch as stuck.

Apple also says ordinary availability changes take effect immediately but may take up to 24 hours to appear to all users. A green status is the official availability signal; a storefront check confirms the customer-facing result.

## Treat release and pre-order labels as waiting on an event

Three labels describe an app that isn't generally downloadable yet without necessarily indicating an error:

- **Available on App Release** waits for the selected manual or scheduled release event.
- **Pre-Order Pending Developer Release** waits for you to release an approved version so the pre-order page can publish.
- **Pre-Order (Scheduled Release [date])** means the pre-order is already live and the displayed date controls download availability.

Write the missing event beside the status. “Waiting” is too vague:

| Country | Current status | Event still required | Owner | Verification |
| --- | --- | --- | --- | --- |
| United States | Available on App Release | Manual release of approved version | Release owner | Available plus public-page check |
| Canada | Pre-Order Pending Developer Release | Release approved version to publish pre-order | Release owner | Scheduled pre-order status plus page check |
| Japan | Pre-Order (Scheduled Release date) | Scheduled date arrives | Apple; team monitors | Download availability on and after the date |

For the complete distinction between publishing a pre-order page and releasing the download, use the [App Store pre-order guide](/blog/app-store-pre-order/).

## Resolve missing-information statuses with the right owner

Missing information is not a binary or metadata-rewrite problem unless Apple identifies the metadata itself.

### Missing App Rating

Audit what users can encounter, complete every required question, and review the calculated regional results. Don't choose answers merely to clear the status. The [App Store age rating questionnaire guide](/blog/app-store-age-rating-questionnaire/) provides an evidence sheet and current workflow.

### Brazil tax information

Keep the release task free of tax identifiers and documents. Record the status, owner, submission date, and next check; keep sensitive information in App Store Connect and approved financial systems. Apple names the missing form as the cause, but this article can't determine the correct tax answer.

### China mainland requirements

Treat game registration and ICP filing as different records. A missing game registration number calls for the approval number and supporting documents Apple names. A missing ICP number calls for the required filing. An invalid ICP number calls for a comparison between the filed record and Apple's number or metadata.

These are legal and regulatory workflows, not fields to complete by analogy. Use the responsible owner and qualified advice where necessary.

### Cannot Sell App

This is the one availability label whose text doesn't identify the root cause. Hover over it, copy the displayed reason exactly, and diagnose that requirement. Don't assume it means an agreement, tax form, price, or license before reading Apple's explanation.

If the reason points to an agreement, the [App Store agreements status guide](/blog/app-store-agreements-status-meanings/) maps Apple's agreement labels to owners and next steps.

## Separate availability status from app-version status

An app can be **Ready for Distribution** at the version level and still be **Not Available** or blocked in one country. It can also be **Available** in existing storefronts while a new version is still Waiting for Review.

Use two columns whenever the diagnosis is unclear:

| Layer | Question it answers | Example labels |
| --- | --- | --- |
| App-version status | Where is this version in review and release? | Waiting for Review, In Review, Pending Developer Release, Processing for Distribution, Ready for Distribution |
| App Store availability status | Can users in this country or region get the app? | Available, Processing to Available, Not Available, Missing App Rating |

Changing the build won't fix a country you intentionally excluded. Selecting a country won't finish App Review. If both layers are blocked, assign and verify them separately. The broader [App Store Connect troubleshooting guide](/blog/app-store-connect-help/) covers build, TestFlight, submission, review, and account-access problems.

## Work the incident by storefront cohort

For a multi-country problem, group countries by exact status instead of opening one vague “app unavailable” task:

```text
Expected distribution: 12 countries

Available: 7
Processing to Available: 2
Not Available: 1
Missing App Rating: 1
Cannot Sell App: 1

Actions
- Verify one public page from the Available cohort.
- Preserve the start time for both Processing countries.
- Confirm whether the Not Available country was intentionally excluded.
- Assign the age-rating record once; recheck every affected country.
- Capture Apple's displayed Cannot Sell reason and route that requirement.
```

This status diff saves you from repeatedly scanning every country. It also separates a shared account or app requirement from isolated distribution choices and processing delays.

Close each cohort with evidence:

- the final country-level label;
- the public product-page result where availability is expected;
- the person and time of the check;
- the Apple case number if support was required;
- a follow-up trigger when a regional requirement can change.

## Track the work in LaunchBuddy without treating it as Apple state

LaunchBuddy can hold a release task for each status cohort, an owner, the processing threshold, and the final storefront check. Its Free plan includes release planning, taskboards, and default App Store submission checklists within the two-app and two-release limits. Pro adds reusable custom checklists.

LaunchBuddy's documented App Store Connect integration doesn't include these country-level availability statuses. It also doesn't select storefronts, submit tax or regulatory information, resolve legal requirements, or prove that an app is live. App Store Connect and the public storefront remain the sources of truth. Keep sensitive tax, identity, and regulatory documents out of ordinary project notes; store only a safe reference when needed.

Turn the status map into owned release work, then verify every intended storefront: <a href="https://apple.co/3iFcjjW">download LaunchBuddy and add an availability check to your next App Store release</a>.
