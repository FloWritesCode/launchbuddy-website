---
title: "How to Fix App Store Guideline 1.4.1 Medical App Rejection"
description: "Fix an App Store Guideline 1.4.1 rejection by auditing medical claims, proving data and methodology, correcting the build, and replying with evidence."
pubDate: 2026-12-30
---

**An App Store Guideline 1.4.1 medical app rejection means Apple found a potential physical-harm risk in medical information, diagnosis, treatment, or a health-measurement accuracy claim.** Preserve the exact rejection and submitted build, inventory every affected claim, then take one of two paths: support the claim with clearly disclosed data, methodology, limitations, and applicable regulatory documentation, or remove or redesign the unsupported capability. Add an appropriate reminder to consult a doctor, retest the reviewer’s path, and reply with build-specific evidence.

A disclaimer by itself doesn't validate an inaccurate measurement. Likewise, declaring that an app isn't a regulated medical device doesn't resolve an unsupported medical claim. The correction has to address what the app actually measures, says, or asks a person to do.

## What Guideline 1.4.1 requires

Apple places [Guideline 1.4.1](https://developer.apple.com/app-store/review/guidelines/#physical-harm) under **Physical Harm**. It says medical apps that could provide inaccurate data or information, or could be used to diagnose or treat patients, may receive greater scrutiny.

The rule gives three concrete checks:

- Clearly disclose the data and methodology supporting health-measurement accuracy claims.
- Remind users to check with a doctor in addition to using the app and before making medical decisions.
- If the app has regulatory clearance, give App Review a link to that documentation.

Apple also names a hard boundary: an app can't claim to take X-rays or measure blood pressure, body temperature, blood glucose, or blood oxygen using only the device's sensors.

Don't mix this rule with **Guideline 1.4.2**, which separately covers drug dosage calculators and who may provide them. If Apple's message cites both subsections, resolve both. A 1.4.1 evidence packet doesn't establish that a dosage calculator meets 1.4.2.

## Preserve the rejection before changing anything

![App Store Connect App Review history showing completed and unresolved submissions](/screenshots/app-store-connect/app-review-history.jpg)

Open the unresolved submission in App Store Connect and copy Apple's message exactly. Save the version, build, attachments, reviewer device and OS when supplied, and the path Apple followed.

Create a frozen rejection record:

```text
App version:
Submitted build:
Guideline and subsection:
Apple's exact concern:
Feature or screen named:
Reviewer steps, if supplied:
Attachment:
Store metadata involved:
Received at:
```

Don't begin by adding a generic “not medical advice” sentence across the app. First translate the message into a testable concern:

```text
In build [number], the app presents [measurement, result, or instruction]
at [screen or step]. Apple could not validate [accuracy, methodology,
diagnostic use, treatment use, or safety boundary].
```

If the rejection doesn't identify the relevant output or path, reply with one focused question. Apple allows developers to correspond with App Review and attach supporting documents until resubmission. Guessing at the disputed claim can produce a new build that leaves the real problem untouched.

## Build a claim-to-evidence ledger

Audit the submitted experience, not only the sentence Apple quoted. A health claim can appear in onboarding, a result card, a chart label, a notification, a widget, a paywall, an App Store screenshot, or the description.

Use one row for every result or instruction that a person could understand as medically meaningful:

| Surface | Exact user-facing claim | Input or data source | Method | Accuracy or performance claim | Limitation shown to the user | Evidence owner | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Result screen | Copy the exact text | Name the sensor, user input, connected device, or record | Name the calculation or model version | Copy the exact claim, or “none” | Copy the visible limitation | Clinical, regulatory, or engineering owner | Keep, narrow, remove, or unresolved |

Don't fill an evidence gap with a confident summary. Mark it unresolved and stop that claim from shipping until the qualified owner decides what the evidence supports.

### Classify what each output does

The correction becomes clearer when each output has one primary job:

| Output type | Question to answer |
| --- | --- |
| Measurement | What is measured, from which input, against which reference, and with what validated accuracy and limitations? |
| Score or prediction | What does the score represent, what data produces it, and what decisions must not be made from it? |
| Diagnostic statement | Does the app identify or rule out a disease or condition, and what evidence and regulatory basis support that intended use? |
| Treatment instruction | Does it recommend, change, or stop treatment, and who is responsible for the clinical and regulatory basis? |
| Source-data display | Is the app faithfully displaying data from a named source without silently turning it into a new medical conclusion? |

This classification isn't a legal determination. It prevents a team from defending a diagnostic output as though it merely displayed source data.

## Choose the correction for each claim

Every disputed claim should end in one of four states.

### 1. Remove an impermissible or unvalidated capability

If the app uses only device sensors for one of the measurements Apple explicitly says isn't permitted, don't try to solve the rejection with copy. Remove or materially redesign that capability.

The same principle applies when the claimed accuracy or methodology can't be validated: stop making the claim. Depending on the feature, that may mean removing an output, changing what the product does, or replacing a medical conclusion with a truthful description of the source data. Have qualified medical and regulatory owners review the change; softer wording must not conceal unchanged diagnostic or treatment behavior.

A binary change requires a new build. Record the removed path and test that no alternate screen, notification, widget, or restored state still exposes it.

### 2. Keep a claim only when the evidence supports it

For a claim the team believes is supportable, prepare a reviewer-readable method record:

```text
Claim:
Intended use:
Input data and source:
Method or algorithm version:
Reference method or comparison:
Validation population:
Validation procedure:
Results that support the exact claim:
Known limitations:
Excluded or unsupported use:
Where data and methodology are disclosed in the app:
Responsible medical or regulatory reviewer:
Controlled evidence link or attachment:
```

Don't invent a study threshold or a required metric that Apple doesn't specify. The evidence has to fit the exact claim, method, hardware, population, and app version. A study of a different sensor, population, or algorithm version isn't automatically evidence for the submitted output.

Also check the user-facing disclosure. A complete attachment for App Review doesn't fix an app that presents an unexplained “medical-grade” result to customers. The data source, method, and relevant limitations need to be clear where the claim is used.

### 3. Narrow misleading copy without hiding the behavior

Sometimes the underlying feature is supportable but the product page or interface overstates it. Reconcile all surfaces:

- App Store name, subtitle, description, screenshots, and previews
- onboarding and permission context
- feature labels, charts, ranges, alerts, and result explanations
- paywalls and upgrade prompts
- notifications and widgets
- support pages or instructions linked from the app

Create a before-and-after diff for each changed claim. “Wellness insight” isn't a safe replacement if the app still diagnoses a condition or directs treatment. Copy should describe the feature's evidenced use, not merely avoid medical vocabulary.

Apple says a rejection limited to metadata can use the same build after the metadata issue is corrected. If code, bundled copy, or behavior changed, upload a new build instead.

### 4. Escalate an unresolved medical or regulatory decision

Stop when the team can't determine the intended use, validation basis, regulatory status, or safe limitation. Route the decision to qualified medical, regulatory, and legal owners as appropriate.

App Review isn't the place to discover the product's intended medical use. The reply should contain a completed decision and verifiable evidence, not an internal debate.

## Add the doctor reminder in the actual decision path

Apple says medical apps should remind users to check with a doctor in addition to using the app and before making medical decisions.

Place the reminder where someone encounters the relevant result or recommendation. A sentence hidden in terms, an onboarding screen that never reappears, or a store description doesn't necessarily help at the moment of decision.

Then test it:

```text
Result or recommendation:
Decision a user might make:
Reminder location:
Reminder visible before that decision: yes / no
Accessible at supported text sizes: yes / no
Included in screenshot or recording for review: yes / no
```

The reminder is a safety control, not a substitute for valid data, methodology, or a permissible capability.

## Keep regulatory clearance and Apple's declaration separate

Guideline 1.4.1 asks for a link when a medical app has regulatory clearance. Give App Review a stable link to the documentation that applies to the submitted product, version, intended use, and region. Don't describe a pending application as clearance or extend a clearance beyond its documented scope.

Apple's **regulated medical device status** in App Store Connect is a separate customer-transparency record. Apple's [declaration instructions](https://developer.apple.com/help/app-store-connect/manage-app-information/declare-regulated-medical-device-status) apply to apps available in the EU/EEA, UK, or US when the documented category or age-rating triggers apply. Completing the declaration doesn't prove that a measurement is accurate, and answering No doesn't exempt an app from 1.4.1.

If the declaration applies, reconcile:

```text
Submitted app and build:
Claimed intended use:
Regions where the app is available:
Regulated-device decision by region:
Clearance or registration evidence:
App Store Connect declaration:
Instructions for use:
Safety information:
Guideline 1.4.1 evidence:
Mismatch owner:
```

Use the [regulated medical device status checklist](/blog/app-store-regulated-medical-device-status/) for that separate declaration workflow.

## Retest the corrected reviewer path

Test the exact release candidate on supported physical devices. Start from a clean install and reproduce the state a reviewer will see.

At minimum, verify:

| Test | Pass condition |
| --- | --- |
| Rejected path | The unsupported claim is gone, or the supported claim has the correct method and limitation disclosure |
| Alternate entry points | Notifications, widgets, deep links, restored state, and paywalled paths don't expose stale claims |
| Input boundaries | Missing, low-quality, out-of-range, or unsupported input doesn't produce a confident medical result |
| Method consistency | The displayed method and limitations match the algorithm and evidence for this build |
| Doctor reminder | It appears before the relevant medical decision |
| Metadata consistency | The product page doesn't promise more than the build provides |
| Evidence access | Reviewer links open without an internal login and attachments contain the intended version |

Don't claim the whole app is “medically accurate” because one path passed. State which claim, method, version, and test the evidence covers.

For non-obvious setup, put concise navigation and test instructions in [App Review notes](/blog/app-review-notes/). Keep private credentials in App Store Connect's review fields, not in a public document or ordinary task.

## Decide whether to reply, resubmit, or appeal

Use the change you actually made:

- **Reply first** when Apple's concern or path is unclear, or when the submitted build already contains the required disclosure and you need to point to it.
- **Correct and resubmit the same build** only when the issue is metadata-only and no binary change is required.
- **Submit a replacement build** when you changed behavior, calculations, in-app copy, safety controls, or bundled content.
- **Appeal** when the submitted build complies and Apple's decision rests on a factual misunderstanding you can address with specific evidence.

Apple's [reply instructions](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/reply-to-app-review-messages/) allow Account Holders, Admins, and App Managers to correspond and attach supporting documents. If you appeal, build a complete guideline-by-guideline record rather than repeating the same assertion; the [App Review appeal guide](/blog/app-review-appeal/) explains that path.

## Write a response App Review can verify

Use factual, build-specific language:

```text
Guideline 1.4.1 issue:
App Review identified [exact measurement, claim, diagnosis, or treatment path]
in version [version], build [build].

Correction:
We [removed / redesigned / narrowed / supported] the cited capability.
[Name the exact screen, metadata field, or behavior changed.]

Data and methodology:
[Concise source and method summary.]
[Where the disclosure and limitations appear in the app.]
[Attachment or public evidence link.]

Medical decision reminder:
[Where the reminder to check with a doctor appears.]

Regulatory documentation:
[Applicable clearance link and scope, or “not claimed”; don't speculate.]

Retest path:
1. Install version [version], build [build].
2. [Starting state.]
3. [Navigation.]
4. [Action.]
Expected: [observable corrected result and visible limitation.]
```

If the disputed feature was removed, say so plainly. If you changed the build, name the replacement build. Don't promise future validation, imply that a disclaimer proves accuracy, or claim Apple approved a broader medical use than the current review covers.

## Save a 1.4.1 completion receipt

Before resubmitting, require one final record:

```text
Version and build:
Exact rejection preserved:
Claim ledger reviewed:
Unsupported capabilities removed or redesigned:
Retained claims linked to data and methodology:
User-facing limitations verified:
Doctor reminder verified in context:
Regulatory documentation linked where applicable:
Regulated-device declaration reconciled separately:
Metadata and binary agree:
Clean-install reviewer path passed:
App Review response approved:
Owner and next status check:
```

This receipt prevents three common handoff failures: replying about the old build, attaching evidence for a different claim, and fixing store copy while the binary still makes the rejected statement.

## Where LaunchBuddy fits

LaunchBuddy can keep the rejection recovery attached to the affected version: manually record a non-sensitive summary of Apple's concern, assign the claim audit and retest tasks, run a submission checklist, and record the selected build and final response. It doesn't ingest App Review messages. Release planning, taskboards, and default App Store submission checklists are available on the Free plan within its one-app and two-releases-per-app limits. Pro adds unlimited apps and releases plus custom checklists.

LaunchBuddy can't inspect medical behavior, validate a methodology, determine regulatory status, certify safety, upload a replacement build, or guarantee approval. Keep clinical and regulatory evidence in systems controlled by the responsible owners, and keep App Store Connect and App Review as the official submission record.

Once the evidence is ready, <a href="https://apple.co/3iFcjjW">download LaunchBuddy and turn the verified 1.4.1 recovery into an owned release checklist</a>.
