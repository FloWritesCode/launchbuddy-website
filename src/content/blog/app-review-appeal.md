---
title: "App Review Appeal: How to Build a Complete Case"
description: "File an App Review appeal with the right decision path, a guideline-by-guideline evidence packet, one complete submission, and a safe pending-appeal plan."
pubDate: 2026-12-21
---

**To appeal an App Review rejection, first reply to Apple in App Store Connect and try to resolve the factual disagreement. If clarification doesn't resolve it and you still believe the app complies, file one appeal to the App Review Board. Cite every guideline involved, explain point by point how the reviewed app satisfies each requirement, and include only evidence that proves those facts.**

Don't resubmit the app while the appeal is open. Apple says resubmission starts a new review and closes the appeal. If you fixed the issue or changed the build, resubmit instead of appealing.

## Decide whether an appeal is the right path

An appeal disputes Apple's decision; it isn't a general escalation channel. Apple's [App Review Board guidance](https://developer.apple.com/help/app-review/after-submitting-for-review/appeal-to-the-app-review-board/) identifies three appropriate cases:

- an app was rejected or removed, but you believe it follows the App Review Guidelines and Apple Developer Program License Agreement;
- an account is facing termination, but you believe it complies; or
- you believe review involved unfair or biased treatment.

Route the issue before writing anything:

| What happened | Correct first action | Why it isn't an appeal |
| --- | --- | --- |
| App Review asks for information, documentation, credentials, or test steps | Reply in App Store Connect | Apple still needs information to complete review |
| The build, metadata, service configuration, or review access is actually wrong | Correct it, test it, and follow the resubmission path Apple presents | You are replacing or repairing the reviewed facts |
| You don't understand the finding | Ask one specific question in the existing conversation | A clarification may resolve a misunderstanding without a formal appeal |
| You need a status update or faster review | Use Apple's relevant contact or expedited-review path | The App Review Board doesn't provide status updates or expedite reviews |
| The account is already terminated | Use the contact path Apple provides | Apple says the appeal form isn't for reinstating an already-terminated account |
| Clarification failed and the reviewed app still complies with the cited rule | File an appeal | This is a dispute about the review outcome |

For a live app that Apple removed, start with the separate [App Store app removal response guide](/blog/respond-to-app-store-app-removal/). Removal can create customer, storefront, and corrective-release work beyond the appeal itself.

## 1. Preserve the exact decision under appeal

![App Store Connect App Review submissions history with completed and unresolved statuses](/screenshots/app-store-connect/app-review-history.jpg)

Open the App Review section for the affected submission and create a decision receipt before changing the build, metadata, server state, or review information:

```text
App and Apple ID:
Platform:
Submitted version and build:
Submission or message reference:
Decision received at:
Every cited guideline or agreement term:
Apple's stated observation:
Reviewer attachments:
Current submission status:
Clarification sent at:
Apple's response:
Appeal owner:
```

Copy Apple's finding accurately. Keep Apple's observation separate from your diagnosis:

```text
Apple observed:
[What the message says happened]

We verified:
[What a controlled test of the reviewed build showed]

Remaining disagreement:
[The exact fact or interpretation in dispute]
```

This distinction matters. “We couldn't reproduce it” doesn't prove Apple was wrong. Recheck the submitted build, reviewer account, region, device conditions, backend state, and the path shown in Apple's evidence. If the rejection concerns incomplete access or behavior, use the [Guideline 2.1 diagnosis workflow](/blog/app-store-guideline-2-1-app-completeness-rejection/) before deciding that an appeal is justified.

Keep credentials, API keys, private customer data, and confidential legal material out of an ordinary project note or task. Put reviewer credentials in Apple's designated review fields and keep sensitive supporting material in an access-controlled system.

## 2. Reply with one focused clarification first

Apple requires a reply to the rejection, removal, or pending-termination message before an appeal. Its [contact guidance](https://developer.apple.com/help/app-review/after-submitting-for-review/contact-app-review/) says App Store Connect is the best place to ask about an ongoing submission because the responding specialist has context for the app.

Use the reply to test whether the disagreement is factual:

```text
We are replying about version [version], build [build], under Guideline [number].

App Review reported:
[Concise observation from Apple's message]

Clarification:
[One relevant fact about the reviewed app]

Verification path:
1. [Starting state]
2. [Navigation]
3. [Action]
Expected result: [Observable result]

Evidence:
[Attachment name and the single fact it demonstrates]

Please confirm whether [one precise unresolved question].
```

Apple's App Store Connect instructions allow Account Holder, Admin, and App Manager roles to reply and attach files. A reply is useful when the reviewer missed a path, lacked working access, or needs a specific fact. It shouldn't be a disguised appeal or a broad argument about the app's value.

Wait for the response and preserve it. If Apple accepts the clarification, follow the submission controls it provides. If Apple confirms the decision and the app still complies, the clarified disagreement becomes the core of the formal appeal.

## 3. Build a guideline-by-guideline evidence matrix

An App Review appeal should answer a narrow question: **How did the app Apple reviewed satisfy each requirement Apple says it failed?**

Create one row per cited issue:

| Cited requirement | Apple's observation | App behavior in reviewed build | Evidence | Reproduction path |
| --- | --- | --- | --- | --- |
| Exact guideline or term | What Apple reported | Specific behavior, not a conclusion | Screenshot, short video, configuration record, rights document, or dated test | Numbered steps and expected result |

Break compound guidelines into separate requirements. “The app follows Guideline 2.1” is a conclusion. “Build 241 accepts the supplied demo account, opens the populated sample workspace, and reaches the cited export screen in four steps” is testable.

Use evidence only when it closes a factual gap:

- **A screenshot** can prove a visible state, but not a full interaction.
- **A short screen recording** can prove a path and outcome, but should begin from a clear starting state.
- **A test receipt** can identify the build, device, account state, time, and observed result.
- **A rights or policy document** may support a legal or contractual fact, but should include only relevant material and may require qualified advice.
- **Reviewer instructions** can make a non-obvious feature reachable, but can't repair a broken build.

Remove claims based on popularity, revenue, development effort, launch deadlines, or customer demand unless they directly establish compliance with the cited rule. Apple explicitly recommends relevant information and a point-by-point compliance explanation.

## 4. Write one complete appeal

Apple says to submit only one appeal per rejected or removed app and to address every cited violation in that appeal. The form can include up to five rejected or removed apps, but each app still needs its own complete case. Don't split one app's findings across repeated submissions.

Use this structure:

```text
App:
Platform:
Reviewed version and build:
Decision date:

Decision under appeal:
[Every cited guideline or agreement term]

Prior clarification:
[Question asked in App Store Connect and Apple's response]

Guideline [number or term]
Requirement:
[The specific requirement]

How the reviewed app complies:
1. [Requirement mapped to app behavior and evidence]
2. [Next requirement mapped to app behavior and evidence]

How to verify:
1. [Starting state and required account or region]
2. [Exact navigation]
3. [Action]
Expected result: [Observable result]

Attachments:
- [File name] — proves [one relevant fact]

Requested outcome:
Please reconsider the review decision for version [version], build [build].
```

Before submitting, run a contradiction check:

- Does the appeal name the same version and build Apple reviewed?
- Does it address every cited issue, including secondary findings?
- Do the steps work from a clean starting state?
- Are demo access and required services still available?
- Does each attachment prove the fact assigned to it?
- Did any metadata, server, or binary change make the evidence stale?
- Does the appeal ask for reconsideration rather than a status update or expedited review?

A complete appeal can make review easier, but Apple states that completeness doesn't guarantee reversal.

## Worked example: appeal a factual access disagreement

Suppose Apple rejects version 3.4, build 241 because a core export feature appears inaccessible after login.

The developer tests the exact reviewer account on build 241 and finds that the populated sample workspace and export action are available. They reply in App Store Connect with four navigation steps and a short recording. Apple responds that the supplied evidence doesn't change the finding.

The evidence matrix now contains a bounded disagreement:

```text
Cited requirement:
Guideline named in Apple's message

Apple's observation:
The reviewer could not reach the core export feature after login.

Verified behavior:
The review account opens a populated sample workspace and exposes Export
from the workspace menu in build 241.

Evidence:
Clean-install test receipt and a recording from login through successful export.

Verification:
Sign in with the review account -> open Sample Workspace -> open the menu
-> choose Export -> confirm the exported file appears.
```

That is appeal-ready because it binds the claim to the reviewed build, exact account state, observable path, and prior clarification. If the developer had changed the menu in build 242 to make Export visible, the case would be different: the reviewed build wasn't corrected, so the proper route would be a tested replacement and resubmission.

## 5. Freeze conflicting submission actions while the appeal is open

Apple's [review-status guidance](https://developer.apple.com/help/app-review/after-submitting-for-review/review-status/) says resubmitting initiates a new review and closes the appeal. Treat that as an operational lock, not a reminder.

Record:

```text
Appeal submitted at:
Reviewed version and build:
Appeal owner:
Submission lock: Do not resubmit while appeal is open
People who can change the submission:
Safe work allowed during the wait:
Next check triggered by:
```

You can investigate a possible fix, prepare a future build, or improve internal checks while waiting. Don't attach that work to a new review of the disputed submission unless you deliberately choose to abandon the appeal path. Keep “appeal the existing decision” and “replace the reviewed facts” as separate release decisions.

Apple doesn't publish a fixed appeal turnaround in its process guidance. Avoid promising a response date. The App Review Board sends its result through App Store Connect and may request more information or schedule a call during the investigation.

## 6. Close the appeal with an outcome record

When Apple responds, preserve the decision before making the next release move:

```text
App Review Board response received:
Outcome:
Guidelines addressed:
Version and build covered:
Additional information requested:
Submission status:
Next action:
Public availability checked, if relevant:
Prevention task:
```

If Apple reverses the decision, verify the official submission state; a message by itself doesn't prove the app is approved or available. If Apple upholds it, separate what must change in the binary, metadata, service, or review access, then create a tested correction plan. Don't submit the same unchanged case again.

Save any durable lesson with the release. A specific check such as “test reviewer account from a clean install with sample data” belongs in future [App Review notes](/blog/app-review-notes/) and submission checks. A vague task such as “avoid rejection” doesn't.

## Where LaunchBuddy fits

LaunchBuddy can keep the affected app, version-scoped release tasks, default submission checks, and project notes together across iPhone, iPad, and Mac through the user's private iCloud account. Default checklists are available on Free; custom reusable checklists and unlimited apps and releases require Pro.

For an appeal, use that workspace to track the decision receipt, clarification checkpoint, one task per cited issue, evidence owner, submission lock, App Review Board outcome, and any corrective release. LaunchBuddy doesn't receive Apple's rejection, inspect the binary, interpret policy, file the appeal, change the App Store Connect submission, or guarantee reversal. Apple's messages, App Store Connect, the reviewed build, and qualified advice where needed remain authoritative.

When a rejection becomes a factual dispute, <a href="https://apple.co/3iFcjjW">use LaunchBuddy to keep the appeal evidence, submission lock, and follow-up release work attached to the affected version</a>.
