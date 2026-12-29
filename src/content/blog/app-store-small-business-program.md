---
title: "App Store Small Business Program Enrollment Checklist"
description: "Check the $1 million proceeds tests, associated developer accounts, app transfers, Paid Apps Agreement, enrollment, and ongoing eligibility."
pubDate: 2026-12-29
---

**The App Store Small Business Program is open to new developers and to existing developers whose combined proceeds, including Associated Developer Accounts, are no more than $1 million USD in both the previous-calendar-year test and the current-year test.** The Apple Developer Program Account Holder must enroll, accept the latest Paid Apps Agreement, and disclose every associated account.

Apple describes a reduced 15% commission on paid apps and Apple In-App Purchases for qualifying participants. That headline rate isn't universal: for example, Apple's [March 2026 China announcement](https://developer.apple.com/news/?id=dadukodv) sets a 12% rate for qualifying Apple In-App Purchase transactions on the China mainland storefront on iOS and iPadOS. Treat the current agreement and storefront-specific terms as authoritative.

Use this checklist to decide whether you're ready to enroll, prepare the required account inventory, and monitor the threshold after approval. It's an operating checklist, not tax or legal advice, and Apple makes the eligibility decision.

## App Store Small Business Program checklist

- [ ] Confirm the person doing the enrollment is the Apple Developer Program **Account Holder**.
- [ ] Review and accept the latest **Paid Apps Agreement** in App Store Connect.
- [ ] Inventory every Apple Developer Program account that owns, controls, is owned by, or is controlled by your account.
- [ ] Confirm your account and every Associated Developer Account are in good standing.
- [ ] Collect the name, Team ID, Account Holder email, and relationship description for each associated account.
- [ ] Reconcile prior-year proceeds across your account and every Associated Developer Account.
- [ ] Confirm the combined prior-year total is no more than $1 million USD.
- [ ] Calculate a separate current-year total and confirm it is still no more than $1 million USD.
- [ ] Identify every app transfer initiated or accepted during either relevant year.
- [ ] Submit the enrollment and save a dated receipt of exactly what was disclosed.
- [ ] Verify when adjusted proceeds begin rather than assuming approval changes earlier transactions.
- [ ] Monitor current-year proceeds and changes in ownership or control.
- [ ] Recheck eligibility at each calendar-year boundary.

Most mistakes happen in the two proceeds tests, associated-account disclosure, or transferred-app attribution. The steps below turn each one into evidence you can review.

## 1. Put the Account Holder in charge

Apple's [Small Business Program page](https://developer.apple.com/app-store/small-business-program/) says enrollment requires the Account Holder, the latest Paid Apps Agreement, and a list of Associated Developer Accounts when applicable.

Start with this control record:

```text
Developer account:
Team ID:
Account Holder:
Latest Paid Apps Agreement accepted:
Associated-account inventory owner:
Financial-report owner:
Transfer review owner:
Enrollment submitted:
Apple approval:
First adjusted proceeds period:
Next eligibility review:
```

Don't delegate the final submission to someone who can inspect reports but cannot act as the Account Holder. Apple allows Account Holder, Admin, or Finance roles to view Payments and Financial Reports, but only the Account Holder can accept the Paid Apps Agreement. If the agreement isn't current, follow the [Paid Apps Agreement status guide](/blog/app-store-agreements-status-meanings/) before treating the program application as ready.

Keep bank details, tax records, and agreement files in App Store Connect or your approved financial system. The control record needs owners, dates, status, and evidence locations—not copies of sensitive financial data.

## 2. Build the associated-account inventory before doing the math

An Associated Developer Account is broader than an account with the same company name. Apple says an account is associated when either account owns or controls the other.

Use these four tests:

1. Do you have a majority interest, over 50%, in another Apple Developer Program account?
2. Does another member have a majority interest in your account?
3. Do you have ultimate decision-making authority over another member account?
4. Does another member have ultimate decision-making authority over yours?

If any answer is yes, add that account to the inventory. For each one, Apple asks for:

- the individual or organization name;
- the Team ID;
- the Account Holder email address;
- a description of the relationship.

Use a table that separates identification from financial evidence:

| Account | Team ID | Relationship | Prior-year evidence | Current-year evidence | Owner confirmed |
| --- | --- | --- | --- | --- | --- |
| Primary account | Record in the secure source | Applicant | Report location and period | Report location and period | Account Holder |
| Associated account A | Record in the secure source | Describe control relationship | Report location and period | Report location and period | Account Holder |

Don't infer “not associated” merely because accounts have different legal names, apps, or bank accounts. Conversely, ordinary collaboration doesn't automatically prove ownership or ultimate control. When the relationship is unclear, get qualified advice and ask Apple Developer Support rather than engineering an answer around the threshold.

Apple's current [Schedule 2](https://developer.apple.com/support/downloads/terms/schedules/Schedule-2-and-3-English.pdf) also requires the applicant and associated accounts to be in good standing and requires updated associated-account information when a relationship changes. Make membership, ownership, and control changes immediate review triggers, not annual cleanup items.

## 3. Calculate two different proceeds tests

The threshold is based on **proceeds**. It isn't based on customer billings, gross sales, downloads, revenue shown in an analytics chart, or the cash balance in one bank account.

Apple defines proceeds as sales net of its commission and certain taxes and adjustments. It applies the $1 million USD limit to:

1. the 12 Apple fiscal months that occur within the previous calendar year; and
2. the current calendar year's proceeds to date.

For each test, combine your proceeds with the proceeds of every Associated Developer Account.

Create two separate totals:

| Evidence row | Prior calendar year | Current calendar year | Currency method | Reviewed by |
| --- | ---: | ---: | --- | --- |
| Primary account |  |  |  |  |
| Associated account A |  |  |  |  |
| Associated account B |  |  |  |  |
| Transfer adjustments requiring review |  |  |  |  |
| **Combined total** |  |  |  |  |

For a prior-year estimate, Apple tells developers with a USD bank account to add App Store payments deposited during the year, then account for taxes and adjustments in Payments and Financial Reports. For a non-USD bank account, Apple says to convert payments into USD using a publicly available exchange rate corresponding to the end of each fiscal month, then apply the tax and adjustment details. Preserve the source and rate used for every month so another reviewer can reproduce the estimate.

Use Apple's [Payments and Financial Reports](https://developer.apple.com/help/app-store-connect/getting-paid/view-payments-and-proceeds/) as the financial evidence. Apple notes that in-period proceeds can still be estimated and the amount received can differ because of exchange rates, withholding tax, or bank fees. A live dashboard is useful for an early warning, but it doesn't replace finalized financial records or Apple's calculation.

## 4. Review app transfers as a separate eligibility branch

App transfers are allowed, but they create a special attribution rule. Apple says that an app's proceeds for the calendar year are associated with **all accounts that initiate or accept its transfer**. A transfer can therefore affect both transferor and recipient eligibility even though only one account owns the app afterward.

Add a transfer register beside the account inventory:

```text
App:
Transfer date:
Transferor Team ID:
Recipient Team ID:
Calendar-year proceeds evidence:
Prior-year test affected:
Current-year test affected:
Apple guidance or case:
Reviewed by:
```

Don't add a transfer row blindly to totals that already include the same proceeds. The register is a reconciliation control: it helps you find the app, every transfer party, and the relevant reporting periods before you rely on the combined figure. If an app changed hands more than once or the reports don't make Apple's attribution clear, ask Apple to confirm the calculation.

The [App Store app transfer checklist](/blog/app-store-app-transfer-checklist/) covers the operational handoff. Small Business Program attribution is an additional account-level review; transfer completion alone doesn't settle it.

## 5. Enroll and keep a decision receipt

Once the account inventory and both proceeds tests are reviewable:

1. Have the Account Holder open Apple's Small Business Program enrollment path.
2. Confirm the latest Paid Apps Agreement is accepted.
3. Enter every Associated Developer Account and the requested relationship details.
4. Review the transfer register.
5. Submit only after the Account Holder confirms that the disclosure is complete.
6. Save the submission date, disclosed accounts, evidence period, and Apple's response.

Accuracy matters here. Schedule 2 says false or inaccurate qualification information can lead to disqualification, and Apple may withhold payments for violations. If account control or transfer attribution is uncertain, resolve it with qualified advice or Apple before submitting.

Use a compact receipt:

```text
Enrollment date:
Submitted by:
Prior-year combined estimate:
Current-year combined estimate as of:
Associated accounts disclosed:
Transfers reviewed:
Evidence locations:
Apple response:
Approval date:
First adjusted proceeds period:
Next review trigger:
```

Apple says adjusted proceeds take effect 15 days after the end of the fiscal calendar month in which enrollment is approved. Record the approval and effective period separately. Don't backdate a forecast to the application date or assume every transaction immediately uses the adjusted rate.

## 6. Monitor the threshold after approval

Approval is not a permanent rate guarantee. Apple says that when combined proceeds exceed $1 million USD during the current calendar year, the standard commission applies to future sales for the rest of that year.

Set a review cadence based on how close you are to the threshold:

| Position | Review approach | Trigger |
| --- | --- | --- |
| Well below the threshold | Reconcile after each closed fiscal month | New associated account, transfer, or unusual proceeds change |
| Approaching the threshold | Reconcile more frequently and forecast conservatively | Any report revision or transfer |
| Threshold exceeded | Preserve the date and Apple evidence; update forecasts | Verify subsequent proceeds against Apple's financial reports |

Choose your own warning level. A fixed percentage presented as an Apple rule would be misleading; Apple publishes the $1 million limit, not a required internal alert threshold.

If combined proceeds later fall to no more than $1 million in a future calendar year, Apple says the developer may re-qualify in the following calendar year. That means “below the threshold again” and “back on the reduced commission today” are not the same state.

## A worked eligibility review

Suppose an indie studio has:

- $720,000 in prior-year proceeds in its primary account;
- $190,000 in an Associated Developer Account;
- one app transferred during the same calendar year.

The visible account subtotal is $910,000, but the review isn't finished. The studio must reconcile the transferred app under Apple's transfer-party rule before relying on that figure. It also needs a separate current-year total. If both Apple-calculated combined totals remain at or below $1 million, the numerical tests are satisfied; the Account Holder still needs to complete enrollment and Apple still decides eligibility.

This example shows why “my main account is below $1 million” is not enough. The useful artifact is a reproducible account-and-transfer ledger, not a screenshot of one dashboard total.

## Where LaunchBuddy fits—and where it doesn't

LaunchBuddy can keep each app, release, taskboard, checklist, and project note organized across a portfolio. It has no documented account-level Small Business Program record, so keep the authoritative ledger in Apple's reports or your approved financial system. For app-specific follow-up, add a dated task or note to each managed app or release that is affected:

```text
Task: Check Small Business Program impact
Evidence location:
Prior-year test status:
Current-year estimate date:
Associated-account review:
Transfer review:
Next trigger:
Affected app or release:
```

LaunchBuddy's App Store Connect analytics can provide revenue context, but it isn't the authoritative Small Business Program ledger. The analytics integration requires an App Store Connect API key; Free includes a seven-day preview and full analytics requires Pro. LaunchBuddy doesn't enroll you, accept agreements, identify associated accounts, inspect ownership, calculate Apple's eligibility total, read Payments and Financial Reports, or change commission rates. Keep the financial decision in Apple's records and use LaunchBuddy only for app-specific follow-up work and portfolio impact. The [App Store Connect analytics guide](/blog/app-store-connect-analytics/) explains the difference between estimated proceeds and financial reconciliation, while the [indie app portfolio workflow](/blog/indie-app-portfolio-management/) can help you record the effect across multiple apps.

Finish by assigning the Account Holder, reconciling both proceeds periods, and reviewing every associated account and transfer. Then <a href="https://apple.co/3iFcjjW">download LaunchBuddy to keep the follow-up work attached to the apps and releases it affects</a>.
