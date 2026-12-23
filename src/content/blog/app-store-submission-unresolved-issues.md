---
title: "App Store Submission Unresolved Issues: What to Do"
description: "Fix an App Store submission with Unresolved Issues by mapping accepted and rejected items, choosing edit or removal, and preserving accepted review work."
pubDate: 2026-12-23
---

**When an App Store submission shows Unresolved Issues, App Review has rejected at least one item in the submission. Open the submission, read every item status and message, then either correct every rejected item and resubmit or remove the rejected items you no longer want reviewed. Don't cancel the whole submission just to fix a rejected item: cancellation also discards any accepted review work.**

If another item is marked **Accepted**, it isn't the problem, but it can't publish while a sibling item remains rejected. Apple considers the submission approved only when all remaining items are accepted.

The safest recovery is to treat the submission as a packet, not as one app-status label.

## 1. Open the submission, not just the app version

![App Store Connect App Review submissions history with completed and unresolved statuses](/screenshots/app-store-connect/app-review-history.jpg)

In App Store Connect:

1. Open **Apps** and select the affected app.
2. Select **View App Review Issues & Messages**.
3. In **In Progress**, select **Resolve** beside the submission.
4. Read the submission status, every item status, and every related message.

Apple defines these at three different levels:

| Level | Status to look for | What it tells you |
| --- | --- | --- |
| Submission | **Unresolved Issues** | App Review rejected one or more items in the packet |
| Item | **Accepted** | This item passed, but another item in the same submission did not |
| Item | **Rejected** | This item must be corrected and resubmitted or removed |

Reading all three levels prevents two common wrong turns: editing an accepted app version because it isn't public yet, and fixing one rejected item while missing another. Apple's [status reference](https://developer.apple.com/help/app-store-connect/reference/app-and-submission-statuses/) says all items in the submission must be accepted before any can publish.

The packet is also locked against expansion at this point: Apple doesn't allow new items to be added while the submission has Unresolved Issues. Resolve the current set rather than trying to replace it inside the same submission.

Before changing anything, save the review message and create a submission snapshot:

```text
App / platform:
Submission reference:
Version and build, if included:
Submission status:

Item:
Item type:
Item status:
Apple's stated issue:
Guideline or requested information:
Owner:
Proposed action: edit / remove / clarify / appeal
Required evidence:
```

Add one item block for every app version, In-App Purchase, subscription or group, In-App Event, custom product page, product page optimization test, Apple-hosted asset pack, or Game Center component in the packet. Apple's [submission overview](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/overview-of-submitting-for-review/) lists those as reviewable item types.

## 2. Classify each rejection before choosing a button

A rejection message describes what App Review observed. It doesn't automatically tell you whether the fix belongs in metadata, configuration, code, or the review conversation.

Use this triage table:

| Finding | Likely recovery | Evidence before resubmission |
| --- | --- | --- |
| Missing or unclear information | Reply in the existing App Review conversation | A complete answer, attachment, or exact reviewer path |
| Editable metadata is inaccurate | Correct the rejected item | Before-and-after text plus a field check |
| App behavior is broken in the submitted build | Fix, retest, and select a valid replacement build where required | Reproduction, fix, regression result, version and build |
| A related item isn't ready but isn't required for this release | Remove that rejected item | Dependency decision and a future-submission task |
| You believe the reviewed facts comply with the cited rule | Clarify first; appeal only if the factual disagreement remains | Guideline-by-guideline evidence tied to the reviewed build |

Apple allows you to reply and attach supporting files in the App Review section. It also says a metadata issue can use the same build after the metadata is corrected. A binary or runtime defect is different: changing an explanation doesn't change the build Apple tested.

Write down what happened, not what you think the reviewer intended. Record “Apple couldn't reach the upgrade screen using the supplied account,” not “the reviewer misunderstood subscriptions.” The first statement can be tested; the second is a guess.

## 3. Choose one of the two Unresolved Issues recovery paths

Apple's current [Unresolved Issues instructions](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/manage-a-submission-with-unresolved-issues/) provide two ways forward.

### Path A: edit and resubmit every rejected item

Use this path when each rejected item still belongs in the release.

1. Select **Edit** beside a rejected item.
2. Make the smallest correction that fully addresses Apple's message.
3. Return the corrected item to the submission. Apple's general flow labels this **Add for Review**; some item-specific flows use an update control such as **Update Review**.
4. Repeat for every rejected item.
5. Reopen the submission details and verify that no rejected item was skipped.
6. Select **Resubmit to App Review**.

Apple says items in the submission can be edited once before resubmission. Treat that as one deliberate correction pass: diagnose all cited problems, prepare the complete fix, and review it before using the available edit action. Don't spend the pass on a speculative wording change.

Resubmission starts another review of the corrected packet. Preserve the new time, item list, version and build in a separate receipt rather than overwriting the first one.

### Path B: remove rejected items and continue with accepted work

Use removal only when the accepted items can ship correctly without the rejected item.

1. In the submission's **Resolve** view, point to the rejected item.
2. Select the delete button (**–**).
3. Recheck the remaining packet and the product dependency.
4. Repeat only for rejected items you intentionally want to defer.

Apple says that after all rejected items are removed, the submission moves to **Completed** and is ready for release. “Ready for release” isn't the same as “already public”: the app's release option, processing, agreements, and storefront availability can still affect distribution.

A removed item can't be added back to the same submission. Record where it will go next before deleting it:

```text
Removed item:
Why the accepted items can continue without it:
Customer-facing effect:
Future submission:
Dependency to restore:
Owner:
Verification:
```

## 4. Check dependencies before removing an item

An available delete button doesn't make removal a sound release decision. Run two checks first.

**Apple submission dependency:** Does Apple require this item to travel with another item? For example, Apple says the first consumable, non-consumable, auto-renewable subscription, and non-renewing subscription of each type must be submitted with a new app version. A new subscription group must be submitted with at least one subscription; Apple's current In-App Purchase instructions also identify when the group belongs in the packet. If you remove one of those items, its later submission still has to satisfy Apple's current pairing rules.

**Product dependency:** Does the accepted build expose UI or behavior that depends on the rejected item? An accepted app version may be technically able to continue while its rejected In-App Purchase is removed, but shipping a paywall whose product isn't ready can still create a broken customer path.

Use a small dependency record:

| Accepted item | Rejected item considered for removal | Required together by Apple? | Required together by the product? | Decision |
| --- | --- | --- | --- | --- |
| App version 3.2 | Monthly subscription | Check first-of-type and group rules | Yes, upgrade screen launches in 3.2 | Keep, correct, and resubmit |
| App version 3.2 | Future In-App Event | No release dependency found | No, event starts next month | Remove and submit separately later |

Don't rely on an old checklist for these rules. Confirm the affected item type in Apple's current documentation before removal.

## 5. Don't confuse item removal with submission cancellation

These controls solve different problems:

| Action | Use it when | Cost |
| --- | --- | --- |
| Edit rejected items | The packet still represents the intended release | Corrected items go through review again |
| Remove rejected items | Accepted items can continue without them | Removed items can't return to this submission |
| Cancel Submission | The whole packet is no longer safe or intended | Accepted items must be resubmitted and review restarts |
| Reply to App Review | Apple needs information or clarification | Doesn't repair a defective build |
| Appeal | A clarified factual or policy disagreement remains | Must be supported by evidence; isn't a shortcut for fixing an issue |

Apple's cancellation guidance says accepted items must be resubmitted after **Cancel Submission**. Use the dedicated [submission-removal guide](/blog/remove-app-store-submission-from-review/) when the whole packet needs to leave review. If the packet is sound except for rejected siblings, stay in the Unresolved Issues flow and preserve the accepted work.

If you believe App Review's decision is factually wrong, use the [App Review appeal guide](/blog/app-review-appeal/) to separate clarification, correction, and appeal. Don't resubmit while an appeal is open; Apple says a new review closes the appeal.

## Worked example: an accepted version with a rejected subscription

Suppose a submission contains:

- app version 3.2, build 410 — **Accepted**;
- a new subscription group — **Accepted**;
- monthly subscription — **Rejected** because its review information doesn't reach the purchase flow;
- annual subscription — **Rejected** because its localization doesn't clearly describe the included service.

The app version isn't the blocker. Editing its accepted metadata or cancelling the submission would create extra work without addressing either rejection.

The recovery sequence is:

1. preserve both rejection messages and the exact reviewed build;
2. verify that the monthly review account and navigation work in build 410;
3. correct the monthly subscription's review information;
4. correct and proofread the annual subscription localization;
5. return both rejected subscriptions to the submission;
6. verify that the accepted app version and group remain in the packet;
7. resubmit once, after both corrections are complete;
8. record the new submission status and time.

If the annual plan is genuinely not ready, removal may be valid. The developer should first confirm that the group and monthly product still form a coherent offer, that Apple's first-subscription requirements remain satisfied, and that build 410 doesn't present the annual plan. The removed annual product then needs its own future submission record.

## Keep the recovery work attached to the release

App Store Connect remains the source of truth for review messages, item status, submission controls, and release state. LaunchBuddy doesn't read the Unresolved Issues packet, edit review items, reply to App Review, remove items, resubmit, or guarantee approval.

LaunchBuddy can hold version-scoped correction tasks and submission checks around that Apple-side work. The Free plan includes release planning, taskboards, and default App Store submission checklists within its one-app and two-release-per-app limits. Custom checklists require Pro.

A focused recovery checklist could be:

```text
[ ] Snapshot every item and App Review message
[ ] Classify every rejected item
[ ] Decide edit, removal, clarification, or appeal
[ ] Check Apple and product dependencies
[ ] Correct and test each retained item
[ ] Verify every rejected item is resolved or removed
[ ] Resubmit once
[ ] Record the new App Store Connect status
[ ] Verify release state after review
```

Use the broader [App Store submission tracker](/blog/app-store-submission-tracker/) to connect that incident record to the selected build, release notes, and post-review checks.

## Common mistakes that prolong Unresolved Issues

### Fixing only the first rejected item

The submission stays blocked until every rejected item is corrected or removed. Inventory the entire packet before editing.

### Editing an accepted item

Accepted means that item passed. Focus on rejected siblings unless a verified dependency requires a broader correction.

### Using Cancel Submission as a reset button

Cancellation throws away accepted review work and starts the review process over. It isn't the normal fix for Unresolved Issues.

### Removing an item without a dependency check

An Apple rule or the shipped app may require that item. “The delete control was available” isn't release evidence.

### Treating Completed as proof that the app is live

Completed describes the review submission. Verify the app's official release status and public storefront separately.

Resolve the packet item by item, preserve what App Review already accepted, and verify the resulting release state. <a href="https://apple.co/3iFcjjW">Download LaunchBuddy to keep the correction plan and resubmission checks attached to your release</a>.
