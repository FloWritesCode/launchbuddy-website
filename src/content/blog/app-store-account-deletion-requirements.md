---
title: "App Store Account Deletion Requirements Checklist"
description: "Check the in-app deletion path, retained data, subscriptions, Sign in with Apple revocation, device tests, and reviewer evidence before submission."
pubDate: 2026-12-05
---

If an App Store app supports account creation, Apple requires it to let people **initiate deletion of the account inside the app**. The option must be easy to find, must offer deletion rather than only deactivation, and must cover the account record and associated data that the developer isn't legally required to retain.

The rule also covers accounts created in an external browser and automatically created or “guest” accounts. It applies to every user, not only people in regions where privacy law already requires deletion. A manual process may take a reasonable amount of time, but the app must state the expected timing and confirm when deletion finishes.

Use the checklist below for the exact build you plan to submit. It turns Apple's [account deletion guidance](https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion/) into implementation, test, and review evidence without treating a visible Delete button as proof that the whole system works.

## App Store account deletion checklist

- [ ] Inventory every way the app creates an account, including automatic and guest accounts.
- [ ] Put an easy-to-find deletion option in the app, usually in account settings.
- [ ] Link directly to the completion page if deletion finishes on the web.
- [ ] Offer full account deletion, not only deactivation, suspension, or logout.
- [ ] Map the account record and all associated data to a deletion or permitted-retention outcome.
- [ ] Explain what must be retained, why, and what won't be retained.
- [ ] Use confirmation or reauthentication without adding unnecessary friction.
- [ ] State how long a delayed or manual deletion is expected to take.
- [ ] Confirm completion through a channel the user can still receive.
- [ ] Explain that deleting the app account doesn't cancel an Apple subscription.
- [ ] Keep immediate deletion available even if users can schedule it for subscription expiry.
- [ ] Revoke Sign in with Apple tokens, or handle the documented manual-revocation fallback.
- [ ] Remove local credentials and return every signed-in client to a signed-out state.
- [ ] Test each account type, platform, failure state, and retained-data disclosure.
- [ ] Give App Review working accounts and concise steps to reach and verify deletion.

## 1. Inventory account creation before designing deletion

Start with an account inventory. “We have one login screen” isn't enough because account records can be created through different paths and end with different data.

| Account path | How it is created | Data and content attached | Authentication | Subscription state | Deletion path |
| --- | --- | --- | --- | --- | --- |
| Email member | User completes sign-up | Profile, projects, uploads | Email and password | None | In-app settings |
| Apple member | User chooses Sign in with Apple | Profile, private relay identifier, projects | Sign in with Apple | Active | In-app settings plus token revocation |
| Guest | App creates an identifier automatically | Local draft and server record | Device-bound token | None | In-app settings |
| Team owner | User creates a workspace | Profile, owned workspace, member relationships | SSO | Active | In-app request plus ownership handoff |

These are example rows, not an Apple-prescribed data model. Their value is exposing branches that a single happy-path test misses. Apple's guidance explicitly says automatically generated accounts need deletion too. If the app supports several roles, record whether deleting an owner also deletes a shared workspace, requires an ownership transfer, or leaves other members' data intact.

Don't use account deletion to solve a simpler need. Logout ends a session. Deactivation may preserve an account for return. Deleting the app removes a local binary. None of those deletes the developer's account record.

## 2. Write a deletion contract for every data store

Before implementation, define what “delete my account” does. Build the contract from actual storage and processors rather than from the settings-screen copy.

Use a data map like this:

| Data class | System of record | Delete, anonymize, or retain | Reason and authority | User-facing disclosure | Verification |
| --- | --- | --- | --- | --- | --- |
| Account profile | App database | Delete | Account deletion request | Deleted with account | Lookup returns no record |
| User uploads | Object storage and CDN | Delete | Associated user content | Deleted with account | Origin and cached URL checks |
| Shared posts | App database and search index | Delete unless retention is legally required | Apple includes shared user-generated content | Explain any lawful retention | Public and search checks |
| Purchase record | Payments ledger | Decision by qualified owner | Applicable financial or legal duty | State exactly what remains | Retention-policy audit |
| Authentication token | Server and device | Revoke and delete | End authenticated access | Usually no separate copy needed | Reuse attempt fails |

Apple requires deletion of the whole account record and associated personal data that you aren't legally required to keep. Its guidance specifically includes user-generated photos, videos, text posts, and reviews shared with other people. If law or regulation requires retention, tell users what will and won't be retained and get qualified legal advice for the app's storefronts.

Avoid promising “all data is erased immediately” unless the architecture and retention rules make that statement true. The UI can instead give an accurate completion window and identify permitted exceptions. Keep the public privacy policy aligned: App Review Guideline 5.1.1 also requires it to explain the app's retention and deletion policies.

For apps with shared content, compare this map with the [user-generated content requirements checklist](/blog/app-store-user-generated-content-requirements/). Account deletion and moderation can touch the same records, but they are separate obligations.

## 3. Make the in-app path direct and understandable

A practical route is **Settings → Account → Delete Account**. The label should name the destructive action plainly and remain reachable for every account type.

Apple allows a web page to finish the process, but the app must link directly to the page where deletion can be completed. Sending someone to a homepage, help center, search result, or generic contact form makes them rediscover the path.

Customer-service requirements are narrower. Apple says apps outside the highly regulated industries described in Guideline 5.1.1(ix) shouldn't require a phone call, email, chat, or other support flow to delete an account. A highly regulated app may use additional customer service steps to confirm and facilitate deletion, but it still needs an in-app initiation path.

Use confirmation to prevent mistakes without turning it into obstruction:

1. Name the account and major consequences.
2. Explain deletion timing, subscription behavior, and retained data.
3. Ask for explicit confirmation.
4. Reauthenticate when needed to establish that the requester controls the account.
5. Accept the request and show its state.

Apple expressly permits confirmation and identity checks, including a code sent to an email address or phone number already associated with the account. It also warns that unnecessary difficulty won't pass review. Asking for information the app never previously needed, forcing a retention offer, or hiding the final action behind repeated warnings adds risk without proving identity.

## 4. Treat deletion as a state transition, not one button

A deletion request may touch an identity provider, primary database, object storage, search index, notification service, analytics profile, and local device state. Model its states so retries and partial failures are visible.

```text
active
  -> deletion requested
  -> identity confirmed
  -> deletion processing
  -> completed

Any processing failure
  -> retry safely or assign an owner
  -> keep the user informed
  -> never report completion early
```

Make repeated requests idempotent: a retry should continue or confirm the same deletion, not recreate data or fail ambiguously. Decide what happens if the network drops after confirmation, one downstream processor is unavailable, the user signs in from another device during processing, or completion messaging can't be delivered.

Manual deletion is allowed. Apple doesn't require every process to be immediate or automatic, but it does require a reasonable timeframe, an upfront explanation of how long it will take, and confirmation when it is complete. Applicable local law may impose a more specific deadline.

## 5. Handle subscriptions separately from the account

Deleting an app account doesn't automatically cancel an auto-renewable subscription billed by Apple. Before deletion, tell the user that Apple billing continues and ask them to manage or cancel the subscription. Apple's guidance points developers to the system subscription-management interface on supported OS versions or to [Apple's subscription management page](https://apps.apple.com/account/subscriptions/).

Keep the choices separate:

- **Delete now:** process account deletion without waiting for the paid period to end.
- **Schedule for expiry:** optional convenience for someone who wants to use the account until the subscription expires.
- **Manage subscription:** opens Apple's management path; it isn't a substitute for account deletion.

Apple allows scheduled deletion aligned with subscription expiry only when immediate deletion remains available. Don't block deletion until cancellation, imply that deletion itself stops billing, or silently preserve an account because entitlement time remains.

Test at least an active subscription, an expired subscription, a pending renewal-state change, and no subscription. The expected account result should be explicit in every case.

## 6. Revoke Sign in with Apple access correctly

For an account created with Sign in with Apple, deleting only the app's database row leaves Apple's credential state unresolved. Apple says apps supporting Sign in with Apple should revoke user tokens with its REST API and process credential changes through the appropriate notification path.

Apple's [TN3194](https://developer.apple.com/documentation/technotes/tn3194-handling-account-deletions-and-revoking-tokens-for-sign-in-with-apple) describes the server flow:

1. Securely retain the credential needed for later revocation.
2. Revoke the token through Apple's revocation endpoint during deletion.
3. Delete the user's server data and local credentials, including Keychain or on-disk data.
4. Return the client to an unauthenticated state.
5. Handle credential-revoked notifications so other clients also remove user data and sign out.

There is an important failure branch. If the service no longer has a refresh token, access token, or authorization code, Apple says it must still fulfill the deletion request. TN3194 documents deleting the account data, directing the user to revoke the app's access manually, and responding to the resulting credential-revoked notification. Losing a token isn't permission to keep the account.

## 7. Test the destructive flow as a matrix

Run the test against a production-like backend with disposable accounts. A simulator-only success doesn't prove that device credentials, push state, web completion, or downstream deletion work.

| Case | Expected result | Evidence to keep |
| --- | --- | --- |
| Email account, no purchase | Account and associated data removed | Request ID, completion time, post-delete checks |
| Automatically created guest | Guest record and data removed | Fresh-install path and server lookup |
| Sign in with Apple | Token revoked, data removed, client signed out | Revocation result and credential-state check |
| Active Apple subscription | Billing warning shown; immediate deletion still works | Screen recording and post-delete subscription explanation |
| Web completion | In-app link opens the exact deletion page | URL and clean-device walkthrough |
| Delayed manual process | Time estimate shown and completion sent | Request and completion timestamps |
| Lawful retention | Only disclosed records remain under policy | Retention decision and restricted-record audit |
| Shared user-generated content | Associated content removed unless lawfully retained | Public, direct-link, and search checks |
| Network loss after confirmation | Request resumes or reports its true state | Retry log and user-visible state |
| Second signed-in device | Deleted account can't continue authenticated use | Multi-device result |

Also test cancellation before the final confirmation, duplicate taps, an expired session, a failed reauthentication, a downstream timeout, and a fresh sign-up using the old identifier after deletion. Record the version, build, device, OS, account type, expected result, actual result, and evidence location.

The test receipt should avoid real customer data and production credentials. Use controlled accounts, safe identifiers, and links to access-restricted logs rather than copying sensitive records into a release task.

## 8. Give App Review a reproducible path

Apple's [complete-review guidance](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review/) asks for current demo credentials, credentials for each relevant account type, tested devices and OS versions, and the external services needed for core functionality. Use the private Notes field to make deletion easy to verify.

```text
Version and build:
Tested devices and OS versions:

Demo account:
- Account type:
- Username:
- Password or authentication-code instructions:

Deletion path:
1. Sign in.
2. Open:
3. Choose:
4. Confirm:

Expected result:
- Processing state:
- Completion timing:
- Subscription behavior:
- Retained-data disclosure:
- Final signed-out state:

External identity or data services involved:
Review contact:
```

Verify those instructions against the selected build immediately before submission. If roles have different paths, provide a working account for each relevant role. Don't put credentials in a public issue, repository, or general project note; enter them in App Store Connect's private review fields.

For a broader handoff format, use the [App Review notes guide](/blog/app-review-notes/). Then attach the deletion result to the version's [App Store Connect release checklist](/blog/app-store-connect-release-checklist/) so the evidence stays tied to the submitted build.

## Where LaunchBuddy fits

LaunchBuddy can keep the account inventory, implementation tasks, device matrix, safe evidence links, reviewer-note preparation, and final sign-off attached to a release. Release planning, taskboards, and default App Store submission checklists are available on the Free plan within its two-app and two-release limits. A reusable custom account-deletion checklist requires Pro.

LaunchBuddy doesn't inspect an app's settings, data stores, identity tokens, subscriptions, or binaries. It can't delete accounts, revoke Sign in with Apple credentials, decide what data must legally be retained, or guarantee App Review approval. The shipped app and its services perform the deletion; Apple's guidance and App Store Connect remain authoritative.

Before submitting an account-based app, <a href="https://apple.co/3iFcjjW">download LaunchBuddy and turn this audit into an owned release checklist</a>.
