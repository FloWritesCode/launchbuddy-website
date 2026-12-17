---
title: "Advanced App Clip Experiences: Production Setup Guide"
description: "Configure advanced App Clip experiences for multiple URLs, cards, places, Maps, and App Clip Codes, then verify every live entry point."
pubDate: 2026-12-08
---

To create an advanced App Clip experience, keep the required default experience, associate each custom domain with the full app and App Clip, and then open the iOS version in App Store Connect. Under **Advanced App Clip Experiences**, choose **Edit Advanced Experiences**, add an invocation URL, configure the card, optionally associate a place, and send the experience to Apple. After approval and release, verify the real entry point in Maps or by scanning the code. A saved configuration isn't proof that the customer path works.

Advanced experiences are useful when one default card isn't enough: you need multiple domains, cards for different contexts or businesses, a physical-place association, Apple Maps discovery, or an App Clip Code tied to a custom URL. They add routing, review, and physical-deployment state, so plan them as a small production system rather than a list of cards.

Apple's App Clip documentation changes over time. The requirements below were checked against Apple's current documentation on December 8, 2026.

## Decide whether you need an advanced experience

Every App Clip still needs a default experience. An advanced experience extends it; it doesn't replace it.

Use the smallest configuration that supports the intended entry point:

| Requirement | Smallest likely fit | Important boundary |
| --- | --- | --- |
| One task with Apple's generated link | Default experience | No server association on iOS 16.4 or later, but no Maps or App Clip Codes |
| Website card or Smart App Banner | Default experience with an associated website | The website, full app, and App Clip must agree on the domain |
| Demo launched by QR, NFC, or App Clip Code | Apple's demo link | The demo link doesn't accept URL parameters |
| Multiple domains or context-specific cards | Advanced experience | Card content is configured in App Store Connect, not changed programmatically |
| Launch from an Apple Maps place card | Advanced experience with place association | Association is required but doesn't guarantee Maps placement |
| One App Clip serving multiple businesses | Advanced experiences | Each business context needs accurate ownership, card, route, and review information |

Apple's [configuration table](https://developer.apple.com/documentation/appclip/configuring-the-launch-experience-of-your-app-clip) documents which invocation methods each link and experience type supports. If your use case fits the default path, follow the [App Clip default experience guide](/blog/app-clip-default-experience/) instead. Extra advanced records create more URLs, cards, approvals, and live surfaces to maintain.

## Build an experience matrix before App Store Connect

Don't start by clicking **Add** repeatedly. First create one row for every customer context that needs a distinct card or place association.

```text
Experience ID:
Customer context:
Invocation URL prefix:
Expected path and parameters:
Card title / subtitle / action:
Card image:
Localizations:
Associated domain and AASA status:
Place association:
Business relationship:
App Clip Code: none | scan-only | NFC
Full-app destination:
Review state:
Physical placement:
Live verification:
Owner:
```

The matrix separates four things that are easy to conflate:

1. **Routing:** the invocation URL reaches the correct state.
2. **Presentation:** the card describes that state accurately.
3. **Discovery:** a website, code, NFC tag, or Maps place exposes the experience.
4. **Lifecycle:** review, activation, physical deployment, and later retirement stay aligned.

For example, a two-location café might start with:

| Experience | Registered prefix | Distinct card? | Place | Physical entry |
| --- | --- | --- | --- | --- |
| General menu | `https://clip.example.com/menu` | General brand card | None | Website link |
| North café | `https://clip.example.com/locations/north` | North location image and copy | North café | Counter code |
| South café | `https://clip.example.com/locations/south` | South location image and copy | South café | Table codes |

Orders can append item or table parameters to those prefixes. They don't automatically need separate App Store Connect records. Apple uses URL prefix matching and chooses the experience with the most specific matching prefix. Register as few prefixes as possible, then let the App Clip interpret supported path components and parameters.

There is one important exception: App Clip card content can't change programmatically. If North and South genuinely need different images or text, each context needs its own advanced experience even if the binary can route both URLs.

## 1. Prepare the binary and domain association

App Store Connect doesn't expose App Clip configuration until you upload a build that contains the App Clip. The App Clip ships inside its corresponding full app, and Apple says subsequent app versions must continue to include it to keep it available.

Before creating an advanced experience:

- Confirm the processed build contains the intended App Clip.
- Make the App Clip handle every registered URL and a missing or unexpected URL.
- Make the full app handle the same invocations; after installation, the full app replaces the App Clip for future invocations.
- Add each invocation domain to the **Associated Domains** capability for both targets as `appclips:example.com`.
- Add the App Clip identifier to the domain's Apple App Site Association file under the `appclips` key.
- Serve the AASA file from the domain's `.well-known` directory.
- Allow Apple's `AASA-Bot` and `CFNetwork` user agents to reach it.

Don't put a wildcard, trailing slash, path, or query in the `appclips:` entitlement. If a short URL redirects to a longer URL on another domain or subdomain, Apple requires both sides to be configured: both domains in the entitlements, an AASA file on each domain, and App Clip experiences for both URLs.

Apple's [website-association guide](https://developer.apple.com/documentation/appclip/associating-your-app-clip-with-your-website) describes the two-sided verification. After uploading the build, inspect **Domain Status** in App Store Connect. **Cache Status** reflects device validation, while **Load Debug Status** performs a current check and reports configuration errors.

Record the exact build, domain, cache result, and debug result. A browser successfully loading the AASA file doesn't prove that its App Clip identifier matches the binary's entitlement.

## 2. Create an experience without a place association

Apple's current [advanced-experience instructions](https://developer.apple.com/help/app-store-connect/offer-app-clip-experiences/offer-an-advanced-app-clip-experience/) use this flow:

1. In **Apps**, select the app and then its iOS version.
2. Under **Advanced App Clip Experiences**, choose **Edit Advanced Experiences**.
3. Continue to the setup flow and enter the invocation URL.
4. Confirm the prepopulated App Clip bundle ID.
5. Add the card information and any additional-language titles or subtitles.
6. Specify that the experience isn't associated with a place.
7. Choose the call to action.
8. State whether the experience promotes your own business, service, or brand, or one represented in the app.
9. Choose **Send to Apple**.

Use a URL from the matrix, not an improvised production route. The title, subtitle, image, and action should describe what happens immediately after launch. A card that says “Order at North Café” shouldn't open a generic location picker.

For each localization, verify three layers separately:

- **Meaning:** the card promises the same task as the route.
- **Presentation:** the title and subtitle fit the actual card.
- **Destination:** the launched state uses the intended language or a documented fallback.

Apple allows up to 30 characters for the card title and 56 for the subtitle. Short copy also leaves less room for a translation to promise behavior the App Clip doesn't provide.

## 3. Add a place association for Maps

A place association connects an advanced experience to a physical location and is required for an Apple Maps launch. It isn't a general location-permission setting and doesn't guarantee that the experience will appear in Maps. Apple also notes that place association may not be available in every country or region.

The setup follows the same URL and card steps, then adds:

1. Specify that the experience is associated with a place.
2. Select the Maps action that should appear on the place card.
3. Choose the physical place.
4. Describe the relationship between the app and that place.
5. State what business, service, or brand the experience promotes.
6. If it promotes another business, select its category.
7. Send the experience to Apple.

Apple says an App Clip that belongs to a location's official app is automatically approved for that location. Otherwise, the business owner must claim the location in Apple Business Connect and approve the App Clip, or the App Clip creator must be authorized as a partner on the business's website.

Add these ownership fields to the matrix:

```text
Place:
Official app: yes / no
Business Connect owner:
Partner authorization URL:
Selected Maps action:
Approval owner:
Maps verification date:
```

This is especially important for an App Clip serving multiple businesses. A technically valid URL and card aren't enough when the location relationship is unresolved.

## 4. Treat review as a deployment gate

**Send to Apple** starts a review path; it doesn't establish that the experience is live. Keep the advanced experience, containing app version, and any other submitted items in one release record. If one item is rejected, an accepted item in the same submission doesn't mean the whole release can publish.

Use a compact review ledger:

```text
Experience ID:
App version / build:
Submitted:
Current App Store Connect status:
Reviewer question or issue:
Response or change:
Accepted:
Released app version:
Live verification pending:
```

For the app version, Apple lets you provide up to three representative App Clip URLs in **App Review Information**. Choose routes that show meaningfully different behavior, not three near-identical happy paths. State the expected destination, required data, physical or location context, and full-app equivalent. The [App Review notes workflow](/blog/app-review-notes/) has a reviewer-facing template.

Never put passwords, private test links, or customer data in a public release task. Keep review credentials in App Store Connect and reference only the safe test scenario in the planning record.

## 5. Generate and map App Clip Codes

An App Clip Code can be scan-only or include NFC. Apple's [code-generation guide](https://developer.apple.com/help/app-store-connect/offer-app-clip-experiences/generate-app-clip-codes/) lets you select an active compatible advanced experience, optionally upload URL parameters for a single experience, choose colors and design, select scan-only or NFC, and download SVG files.

Don't send a downloaded SVG straight to print without a deployment register:

```text
Code asset ID:
Experience ID:
Encoded invocation URL:
Parameters:
Scan-only or NFC:
Foreground / background:
Physical size and material:
Placement:
Print batch:
Pre-install scan result:
Installed scan / tap result:
Retirement owner:
```

The asset ID matters because a code can remain on a table, sign, package, or storefront after its backing experience changes. Test the final printed size, color, surface, viewing distance, and NFC placement rather than relying only on the downloadable preview.

Apple also supports App Clip Codes with the short form of its demo link, so a code doesn't always require an advanced experience. Use the advanced path when you need its custom URL, card context, or place association; don't create one solely because the artifact is a code.

## 6. Verify each layer with the right test

One successful scan can't prove the complete system. Run a ladder in which every result has a narrow meaning.

### URL handling in Xcode

Set the App Clip scheme's `_XCAppClipURL` environment variable to each route family and unexpected input. This tests the binary's routing, not the App Store Connect card or production association.

### Card and invocation with a local experience

Register a local experience in the iPhone's developer settings to exercise a card, App Clip Code, QR code, or NFC tag. Local experiences override App Store Connect experiences and launch only Development, Ad Hoc, or TestFlight App Clips. Remove the local record before production checks.

### Candidate build in TestFlight

TestFlight supports up to three build-specific App Clip invocations, but doesn't show the App Clip card in that flow. Use the [TestFlight App Clip testing matrix](/blog/testflight-app-clip-testing/) to verify the exact build, URL, full-app switch, and replacement-build behavior.

### Released experience on a clean production path

After the app version and experience are approved and the version is available:

1. Remove any local experience from the test device.
2. Clear the App Clip experience cache in the developer settings when validating a newly added advanced record; Apple notes that cached experiences can delay a new configuration.
3. Scan the installed code or tap its NFC tag and record the exact physical asset.
4. Confirm that the card matches the intended experience and localization.
5. Launch it and compare the received route and state with the matrix.
6. Install or open the full app and repeat the same invocation.
7. For a place association, search for the place in Maps and verify the selected action and resulting experience.

Use **Settings → Developer → App Clips Testing → Diagnostics** for an associated URL. Apple says Diagnostics checks whether an advanced experience is registered, the App Clip is published, the URL is associated, the URL fits in an App Clip Code, and a Smart App Banner is present. A passing diagnostic is useful configuration evidence, but it doesn't replace the real scan, tap, Maps, and in-app task.

## 7. Deactivate without leaving dead entry points

Apple's [experience-management instructions](https://developer.apple.com/help/app-store-connect/offer-app-clip-experiences/manage-an-app-clip-experience/) let you deactivate and later reactivate an advanced experience from **Edit Advanced Experiences**. Deactivation is only the App Store Connect action. The website link, printed code, NFC tag, Maps association, signage, support article, and full-app route may still exist.

Use this retirement order:

1. Inventory every digital and physical entry point mapped to the experience.
2. Decide the intended replacement or fallback.
3. Verify that the full app and website handle the retired URL safely.
4. Remove or cover physical codes and NFC tags.
5. Update links, banners, support copy, and place operations.
6. Deactivate the experience in App Store Connect.
7. Test the old entry points and record what customers now see.
8. Keep a reactivation owner only if the experience is seasonal or temporarily unavailable.

Don't assume a deactivated experience falls back to the default card in a particular way. The safe result is the one you observe on the supported production devices and routes.

## A release-ready advanced App Clip checklist

```text
Scope
[ ] Default App Clip experience still exists
[ ] Every distinct card or place context has one matrix row
[ ] URL prefixes are as few and as general as the experience allows
[ ] Full app handles every supported invocation

Build and domains
[ ] Processed build contains the App Clip
[ ] Full app and App Clip entitlements list every domain
[ ] Every domain serves a matching AASA appclips entry
[ ] Cache Status and Debug Status have been checked

Experience
[ ] URL, card, action, and localization describe the same task
[ ] Business relationship and place ownership are documented
[ ] Representative review URLs have expected results
[ ] Review state is linked to the app version and build

Codes and places
[ ] Each code asset maps to one encoded URL and experience
[ ] Final printed code and NFC placement have been tested
[ ] Maps placement and action have been checked on a released version

Production
[ ] Local experience was removed
[ ] New experience cache was cleared for the verification test
[ ] Released card and destination passed
[ ] Full-app invocation passed
[ ] Retirement owner and entry-point inventory exist
```

## Where LaunchBuddy fits

LaunchBuddy can keep each experience's domain, card, review, code-placement, Maps, and live-verification tasks attached to the app version. Release planning, taskboards, and default App Store submission checklists are available on the Free plan within its one-app and two-release limits. Pro adds reusable custom checklists.

LaunchBuddy doesn't create an App Clip, edit entitlements or AASA files, configure advanced experiences, associate places, generate App Clip Codes, inspect an advanced experience's review state, deactivate an experience, or verify a scan. Keep Xcode, your server, App Store Connect, the physical deployment, and the released device result authoritative. Use LaunchBuddy for the surrounding plan and evidence, then run the broader [App Store Connect release checklist](/blog/app-store-connect-release-checklist/) before submission.

## Frequently asked questions

### Do I need one advanced experience for every invocation URL?

No. Apple recommends registering as few URLs as possible and uses the most specific matching prefix. One registered prefix can cover multiple paths and parameters that the App Clip interprets. Create another advanced experience when a distinct card, domain, place, business context, or reviewable customer experience requires it.

### Does a place association guarantee that an App Clip appears in Maps?

No. Apple explicitly says place association is necessary for a Maps launch but doesn't guarantee inclusion, and the feature may not be available in every country or region. Verify the released place card in Maps instead of treating an approved association as live-placement proof.

### Can I edit a card programmatically for each location?

No. The App Clip can use its invocation URL to change the interface after launch, but Apple says card content can't be changed programmatically. Configure a separate advanced experience for each context that needs different card imagery or text.

Turn the production matrix into version-scoped release tasks, then <a href="https://apple.co/3iFcjjW">organize your advanced App Clip rollout in LaunchBuddy</a>.
