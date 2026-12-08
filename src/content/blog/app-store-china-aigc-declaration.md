---
title: "App Store China AIGC Declaration: A Developer Checklist"
description: "Complete Apple’s China mainland AIGC declaration with a feature audit, filing details, third-party authorization, verification checks, and a dated receipt."
pubDate: 2026-12-02
---

If your app is available on the App Store in China mainland, you must complete Apple’s **AI-Generated or Synthetic Content (AIGC)** declaration. Select **Yes** when the app offers AI-generation or Synthetic services there, such as an AI chatbot, image or video generation, or voice or face alteration. Select **No** when it doesn’t offer those features in China mainland, including when they’re disabled or geoblocked there.

A Yes answer requires approved Large Language Model (LLM) or algorithm filing details. If another company’s technology powers the feature, Apple also requires an authorization or usage agreement. Every existing app available in China mainland must have its declarations completed and verified by **January 31, 2027** to remain available there.

This is a regulatory declaration, not a judgment to make from a feature name or SDK list. Use Apple’s current [China mainland compliance instructions](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information/) for the App Store Connect procedure, and get qualified regulatory advice when the correct answer or filing path isn’t clear.

## App Store China AIGC declaration checklist

- [ ] Confirm whether the app is intended to remain available in China mainland.
- [ ] Inventory every AI-generation or Synthetic service exposed there.
- [ ] Record whether each service is first-party, third-party, disabled, or geoblocked.
- [ ] Assign a qualified owner to determine the Yes or No answer.
- [ ] For Yes, collect the approved LLM or algorithm filing name and number.
- [ ] For third-party technology, collect an authorization or usage agreement from the technology owner.
- [ ] Check the agreement for every identity and filing detail Apple names.
- [ ] Review the separate Security Assessment declaration.
- [ ] Redact confidential or proprietary information from uploaded documents.
- [ ] Have an Account Holder or Admin submit the declaration in App Store Connect.
- [ ] Track Missing Info, Pending Verification, Verification Failed, or Active without guessing the outcome.
- [ ] Verify China mainland availability and preserve a dated completion receipt.

## 1. Build a feature-to-filing inventory

Start with what users can actually do in China mainland, not with broad labels such as “AI-powered.” Apple names AI chatbots, image or video generation, and voice or face alteration as examples of AI-generation or Synthetic services. That list is illustrative, so an unlisted feature still needs an applicability decision.

Use one row per user-facing surface:

| App surface | User action and output | Available in China mainland? | Technology owner | Filing record | Third-party authorization | Security Assessment follow-up |
| --- | --- | --- | --- | --- | --- | --- |
| Support chat | User asks a question; service generates an answer | Yes | External provider | LLM name and number pending | Required; owner assigned | Regulatory review open |
| Profile studio | User creates a synthetic portrait | Geoblocked; verification pending | First-party | Not entered until answer is confirmed | Not applicable | Confirm geoblock effect |
| Message inbox | Users exchange end-to-end encrypted messages; no generated output | Yes | First-party | AIGC decision recorded separately | Not applicable | Assess under the separate Security Assessment control |

This table prevents three common mistakes:

1. Treating every use of machine learning as the same service.
2. Assuming a third-party API removes the developer’s documentation obligation.
3. Answering the AIGC question while overlooking Apple’s separate Security Assessment declaration.

Don’t store API keys, model credentials, unredacted contracts, filing documents, or security reports in this inventory. Record the responsible owner, safe document reference, last verification date, and next action.

## 2. Make the Yes or No decision for China mainland

Apple’s operational rule is specific:

- Select **Yes** if the app offers AI-generation or Synthetic services to users in China mainland.
- Select **No** if it doesn’t offer those services there, or if they’re disabled or geoblocked in China mainland.

The rule still leaves a legal and factual assessment. A feature flag named `chinaDisabled` isn’t proof that every relevant client, account, and backend path is unavailable. Conversely, an app that uses an algorithm internally doesn’t automatically fit the user-facing examples Apple provides.

Create a short decision record before opening the form:

```text
App and Apple ID:
China mainland distribution intended: Yes | No
Declaration answer: Yes | No | Advice required
In-scope surfaces:
Disabled or geoblocked surfaces:
Evidence checked:
Decision owner:
Advisor or authoritative guidance:
Decision date:
Recheck trigger:
```

If the evidence doesn’t support either answer, stop the submission task and route the decision to qualified counsel or the regulatory owner. Neither Apple’s form nor a release checklist determines whether a model or algorithm has the required filing.

## 3. Prepare filing details for a Yes answer

For a Yes declaration, Apple asks for the **approved filing number** and **registered filing name** for either the app’s LLM or algorithm.

Compare the values character by character with the approved record. Don’t shorten a registered name, substitute an internal model label, or copy a number from a provider’s marketing page. Save a preparation receipt that separates the source record from what will be entered:

```text
Filing type: LLM | Algorithm
Registered filing name:
Approved filing number:
Official source checked:
Record owner:
Compared by:
Compared at:
```

Keep the filing evidence in the controlled system chosen by the legal or compliance owner. The release task needs a safe reference and verification result, not a duplicate document.

## 4. Validate third-party authorization

Using someone else’s model or algorithm doesn’t change the Yes answer when the service is offered in China mainland. Apple requires an authorization or usage agreement issued by the technology owner.

Apple says formats vary by provider, but the document must clearly include:

- the registered name and filing number of the foundation model or algorithm;
- your name or organization as the authorized party; and
- the authorizing entity’s name, matching the owner shown in the official Cyberspace Administration of China approval registry.

Turn those requirements into a document check:

| Check | Value in filing record | Value in agreement | Match confirmed by |
| --- | --- | --- | --- |
| Registered model or algorithm name |  |  |  |
| Filing number |  |  |  |
| Authorized developer or organization |  |  |  |
| Authorizing entity |  |  |  |

An invoice, generic terms-of-service link, or provider logo isn’t automatically the authorization Apple describes. If the agreement doesn’t identify the necessary parties and filing record, ask the provider or regulatory owner for the correct evidence instead of filling the gaps yourself.

## 5. Treat the Security Assessment as a separate declaration

The App Compliance page also has a **Security Assessment** control. Apple gives distributing AI-generated or Synthetic content and enabling end-to-end encrypted instant messaging as examples of features that may require it.

Don’t reuse the AIGC answer automatically. The two controls ask different questions and require different evidence:

| Control | Apple’s documented evidence for an applicable Yes answer |
| --- | --- |
| AI-Generated or Synthetic Content | Approved LLM or algorithm filing name and number, plus third-party authorization when applicable |
| Security Assessment | Proof from the National Internet Security Management Service Platform that the assessment passed, plus the completed report containing the app name, provider name, and official company seal or chop |

Have the responsible owner assess both controls from the same feature inventory. If a Security Assessment applies, follow Apple’s adjacent procedure and the relevant regulator’s guidance. This article can’t determine applicability or replace that assessment.

## 6. Redact documents without removing required proof

Apple instructs developers to redact confidential or proprietary information from compliance documentation. Redaction should minimize unrelated exposure without hiding the names, filing number, authorization relationship, app identity, status, or other elements Apple says it needs to verify.

Use a two-person preflight for uploads:

- one person confirms that confidential or proprietary material not needed for verification is redacted;
- another confirms that every required identity, filing detail, status, and authorization element remains readable;
- both confirm that the file belongs to this app and declaration;
- the uploader checks the final rendered document, not only the editable source.

Keep sensitive compliance files out of general project notes and release comments. A safe task can record “authorization reviewed, controlled reference ABC, uploaded by Account Holder on date” without embedding the agreement.

## 7. Submit the declaration in App Store Connect

An **Account Holder or Admin** can complete the flow:

1. In App Store Connect, open **Apps** and select the app.
2. Under **General**, open **App Compliance**.
3. Next to **AI-Generated or Synthetic Content**, select **Edit**.
4. Declare whether the app offers those services in China mainland.
5. For Yes, enter the approved LLM or algorithm filing details.
6. If third-party technology applies, upload the authorization or usage agreement.
7. Review the answer, entered values, and final attachment.
8. Select **Save**.

Apple moved these declarations to the App Compliance page in its [November 16, 2026 App Store Connect update](https://developer.apple.com/help/app-store-connect/release-notes/). Older instructions that point to an App Information regulations section may no longer match the current interface.

Saving changes the status to **Pending Verification**; it doesn’t prove the declaration was accepted. This per-app compliance check is also different from an [App Store Connect account compliance review](/blog/app-store-connect-compliance-review/), which concerns an individual, legal entity, or bank account.

## 8. Track the status to Active

Apple documents four declaration statuses:

| Status | Meaning | Next action |
| --- | --- | --- |
| **Missing Info** | You answered Yes but haven’t provided all required information or documents | Compare the form with the filing and authorization checklist; supply the missing item |
| **Pending Verification** | Apple is reviewing the submitted information and documents | Preserve the submission time and wait for the result |
| **Verification Failed** | Apple didn’t accept the information or documentation | Capture the exact issue, correct the record, and save it again |
| **Active** | Apple accepted the information and documents; the app is eligible for distribution in the country or region | Verify the intended storefront result and retain a receipt |

If verification fails, Apple says updated declarations are reviewed when you submit the **next app version** to App Review. Put that dependency beside the next release rather than treating another Save as guaranteed immediate re-review.

An approved app version can still release in other selected countries and regions while remaining unavailable in China mainland until the declaration is verified. Keep the version status and the regional compliance status as separate fields. The [App Store availability status guide](/blog/app-store-availability-status-meanings/) explains why a successful global release doesn’t prove every selected storefront is available.

## 9. Close the checklist with storefront evidence

Don’t close the work at Pending Verification or after an email notification. Capture the official status and the customer-facing result:

```text
App:
Declaration answer:
Submitted by and date:
Filing record verified:
Authorization verified, if applicable:
Security Assessment control reviewed separately:
Final AIGC status:
China mainland selected for distribution:
China mainland product page checked:
Checked by and date:
Next recheck trigger:
```

Reopen the record when the app adds or changes an AI-generation surface, changes model or algorithm provider, receives a new filing record, changes its China mainland feature availability, replaces an authorization agreement, or receives a new Apple or regulator request.

For an upcoming version, attach those triggers to the [App Store Connect release checklist](/blog/app-store-connect-release-checklist/) and give App Review reproducible access to relevant AI features through accurate [App Review notes](/blog/app-review-notes/). A reviewer note can explain how to reach a feature; it doesn’t replace the compliance declaration or its documents.

## Where LaunchBuddy fits

LaunchBuddy can hold the non-sensitive planning record: one task per declaration, an owner, a deadline, safe references to controlled evidence, the next release dependency, and a final storefront check. Release planning, taskboards, and default App Store submission checklists are available on the Free plan within its one-app and two-release limits. Pro adds reusable custom checklists.

LaunchBuddy doesn’t determine whether the declaration applies, inspect the app, validate filings, upload compliance documents, read these compliance statuses, change China mainland availability, or guarantee acceptance. Its documented App Store Connect features cover reviews, selected analytics, review-to-task, and approved release-note uploads with API credentials—not this regulatory workflow. App Store Connect and the relevant authorities remain the sources of truth.

Before the deadline becomes a release blocker, <a href="https://apple.co/3iFcjjW">download LaunchBuddy and turn the verified AIGC process into an owned release checklist</a>.
