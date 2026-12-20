---
title: "App Store Bug Fix Submission: Accept the Offer Safely"
description: "Check whether Apple offered Bug Fix Submission approval, reply without resubmitting, track every deferred issue, and clear the next-update review gate."
pubDate: 2026-12-20
---

An **App Store Bug Fix Submission** offer lets an eligible update move toward approval while you defer additional App Review issues to the next update. Open the rejection message in App Store Connect and look for Apple’s eligibility note. If it appears, reply that you want the current submission approved and will address the listed issues in your next update. **Do not resubmit.** Wait for App Review to confirm and approve the submission.

If the note isn’t present, the submission doesn’t qualify. Resolve the issues before resubmitting. An issue deferred through this process must be fixed in the next update and can’t be deferred a second time.

## Confirm that Apple actually made the offer

Apple, not the developer, determines whether a submission is eligible. Its [Bug Fix Submission documentation](https://developer.apple.com/help/app-review/after-submitting-for-review/bug-fix-submissions/) says the offer is available only for updates to apps previously approved for the App Store or alternative distribution, when the rejected bug-fix update introduces no legal or safety concerns.

The rejection message must begin with this eligibility language:

> “Bug Fix Submissions: The issues we’ve identified below are eligible to be resolved on your next update.”

Treat that sentence as the gate. A production bug, an urgent deadline, or a previously approved app doesn’t create an offer by itself.

Capture a small receipt before changing anything:

```text
App and platform:
Submitted version and build:
Current submission status:
Offer language present: Yes / No
Every issue and guideline listed:
Reviewer attachments:
Message received at:
Decision owner:
```

Save the exact message and attachments. A summary such as “Apple let us defer a rejection” is too weak when the next update reaches review and you need to prove which issues remain open.

## Decide whether accepting is the right release decision

Eligibility answers what Apple will permit. It doesn’t answer whether you should ship the current build.

Accepting can make sense when the update contains a verified, important correction and the newly identified issue is separate from that correction. Fix it now when it:

- breaks or contradicts the bug fix you intended to ship;
- creates another serious customer problem;
- makes your metadata or release notes materially inaccurate;
- can’t be described as a bounded next-update task; or
- leaves you unwilling to release the selected build.

This isn’t a second eligibility test, and it doesn’t override Apple’s legal or safety assessment. It’s your own release-readiness check. The offer is permission to defer specified review work, not proof that the build meets your quality bar.

For a production incident, keep the recovery work in the [iOS hotfix release process](/blog/ios-hotfix-release-process/). The hotfix record should still prove that the selected build fixes the original customer harm.

## Reply without starting a new review

If the offer is present and you choose to accept it:

1. Open the rejection message in App Store Connect.
2. Select the reply action shown for that message.
3. State that you want the current submission approved.
4. Confirm that you’ll address every listed issue in the next update.
5. Send the reply and leave the submission alone while App Review responds.

Use a concise acceptance:

```text
We’d like to accept the Bug Fix Submission offer and have version [version],
build [build], approved.

We will resolve every issue listed in this message in our next update.
We have not resubmitted the app.
```

Don’t argue the merits of the issues in the acceptance message or promise an unverified fix. If a listed issue is unclear, ask a focused question in the same App Review conversation and preserve the answer with the issue record.

Most importantly, **don’t select Submit for Review again**. Apple says resubmitting triggers a new review. Its [review-status guidance](https://developer.apple.com/help/app-review/after-submitting-for-review/review-status/) also notes that App Review can no longer reply to the previous message after a new review begins.

## Verify approval instead of inferring it

A sent reply isn’t approval. Apple’s documented sequence is that App Review replies to confirm and then approves the submission.

Keep the handoff open until you can record:

```text
Acceptance reply sent at:
App Review confirmation received at:
Approved version and build:
Official status after confirmation:
Deferred-issue record created:
Next-update gate assigned to:
```

Check the App Review section in App Store Connect for the official status. Don’t treat an email, a project task, or the absence of another message as a substitute.

If Apple asks for clarification, answer in the existing conversation. If the status and message appear contradictory, use the evidence checklist in [App Store Connect Help](/blog/app-store-connect-help/) before changing the submission.

## Turn every deferred issue into a next-update gate

Apple says all deferred issues must be resolved in the next update. App Review will check them before approving that update, and an issue deferred once isn’t eligible for another deferral.

Create one record per issue rather than one task called “fix App Review”:

```text
Deferred issue:
Apple guideline or reference:
Reviewer’s observed result:
Affected version and build:
Reproduction path:
Required correction:
Proof needed:
Owner:
Target next version:
Status: open / fixed / verified
```

Copy the reviewer’s observed result without embellishing it. Then add reproduction, correction, and verification details as you learn them. That separation keeps Apple’s finding distinct from your diagnosis.

Before submitting the next update, run a hard gate:

- Every deferred issue has a specific correction.
- The correction is present in the selected build or current metadata.
- The original reviewer path has been retested.
- Adjacent behavior changed by the correction has been checked.
- Review notes identify any non-obvious path, setup, or demo access.
- The reply explains what changed without claiming more than the test proves.

Add these checks to your [App Store Connect release checklist](/blog/app-store-connect-release-checklist/). Don’t close them merely because the current bug-fix update became available on the store.

## Choose the correct path when there is no offer

Without the eligibility note, asking Apple to “treat this as a bug fix submission” isn’t the documented process. Route the rejection by what must change:

| Situation | Next action |
| --- | --- |
| App Review needs information and no other issue requires correction | Reply in App Store Connect; don’t resubmit just to answer |
| Editable metadata or a server-side condition can resolve the issue | Make the verified correction and reply with retest details |
| The submitted build contains the defect | Upload the corrected build and resubmit after testing |
| Some submitted items were accepted and others rejected | Remove the rejected items if appropriate, then resubmit the accepted set |
| You believe App Review misunderstood the app or applied a guideline incorrectly | Use Apple’s appeal process, not the ordinary reply as an appeal |
| A critical production fix needs faster review | Submit the correction, then use Apple’s separate expedited-review request |

Apple’s [contact guidance](https://developer.apple.com/help/app-review/after-submitting-for-review/contact-app-review/) says the App Store Connect reply is the right place for questions about an ongoing submission. It specifically directs appeals and expedited-review requests to their separate forms.

These routes aren’t interchangeable:

- **Bug Fix Submission offer:** Apple has already reviewed the update and offers to defer additional issues. Reply; don’t resubmit.
- **Expedited review:** You ask Apple to prioritize a submitted review because of extenuating circumstances. Apple decides whether to expedite it.
- **Appeal:** You ask the App Review Board to reconsider a rejection or removal.
- **Ordinary resubmission:** You correct the rejected submission and send it through review again.

Keep the selected route in your [App Store submission tracker](/blog/app-store-submission-tracker/) so nobody cancels, resubmits, or appeals while another owner is waiting for Apple’s reply.

## Worked example: preserve the urgent fix without losing the follow-up

Suppose version 4.2.1, build 310, fixes a confirmed launch crash. During review, Apple identifies a separate problem in a secondary settings flow and includes the Bug Fix Submission eligibility note.

The developer first verifies that build 310 still fixes the launch crash and that the additional issue doesn’t invalidate the release. They then:

1. Preserve Apple’s message, the submitted build, and the settings-flow evidence.
2. Reply that they accept the offer for version 4.2.1, build 310.
3. Avoid resubmitting or replacing the build.
4. Wait for App Review’s confirmation and official approval status.
5. Create a version 4.2.2 task containing the exact deferred issue, reproduction path, owner, and proof needed.
6. Block the 4.2.2 submission until that task is fixed and verified.

The useful artifact isn’t “remember the settings bug.” It’s a traceable chain from Apple’s message to a tested correction in the next selected build.

## Use LaunchBuddy for the deferred work, not Apple’s decision

LaunchBuddy can keep the affected release, version-scoped tasks, and submission checks together. Its Free plan includes release planning, taskboards, and default App Store submission checklists within the published plan limits. Pro adds unlimited apps and releases plus custom checklists.

For a Bug Fix Submission offer, use LaunchBuddy to record:

- the version and build Apple reviewed;
- the acceptance and confirmation checkpoints;
- one task for each deferred issue;
- the next-update release assignment; and
- the verification evidence required before the next submission.

LaunchBuddy doesn’t read the rejection message, determine eligibility, accept the offer, reply to App Review, change Apple’s submission status, or guarantee approval. App Store Connect and App Review remain authoritative. No App Store Connect API credentials are required for LaunchBuddy’s release planning, tasks, or checklists.

When Apple offers the exception, reply without resubmitting, verify approval, and make every deferred issue a non-negotiable next-update gate. <a href="https://apple.co/3iFcjjW">Download LaunchBuddy to keep that follow-up attached to the release that created it</a>.
