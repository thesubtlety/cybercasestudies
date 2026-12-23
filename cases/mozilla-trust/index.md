# Blocking compromised eMudhra certificates in Firefox

Mozilla / Web security / Browser maker / 2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/mozilla-trust/)

Firefox can receive a new list of certificates to reject while someone is using the browser. The people Mozilla had to reach in October 2026 included some who had turned off that delivery route and others who didn’t use Firefox at all. [Mozilla · Firefox](https://blog.mozilla.org/security/2026/10/20/protecting-firefox-users-following-the-compromise-of-emudhra-intermediate-certificates/)

At 20:06 UTC on Saturday, October 17, 2026, Mozilla learned that the private keys for eight eMudhra certificates had been compromised. Those certificates let eMudhra vouch for the identity of websites. Someone else could now issue a certificate for a site they didn’t own, and a browser could accept it as genuine. [Mozilla · Firefox](https://blog.mozilla.org/security/2026/10/20/protecting-firefox-users-following-the-compromise-of-emudhra-intermediate-certificates/)

Mozilla’s engineers put all eight certificates on OneCRL, a list of certificates Firefox should reject. The list could reach people “without requiring users to update or restart Firefox.” [Mozilla · Firefox](https://blog.mozilla.org/security/2026/10/20/protecting-firefox-users-following-the-compromise-of-emudhra-intermediate-certificates/)

At 22:59 UTC, two hours and 53 minutes after the report, Mozilla had finished distributing the block to Firefox users with standard settings. [Mozilla · Firefox](https://blog.mozilla.org/security/2026/10/20/protecting-firefox-users-following-the-compromise-of-emudhra-intermediate-certificates/)

The completion time came with a qualification. It applied to the standard settings. Someone who had changed how Firefox received updates to that list could still be waiting. [Mozilla · Firefox](https://blog.mozilla.org/security/2026/10/20/protecting-firefox-users-following-the-compromise-of-emudhra-intermediate-certificates/)

On October 20 Mozilla put the protection into the browser releases themselves, including desktop, Android and extended support versions. Installing one gave people who had disabled the separate updates another way to get the block. [Mozilla · Firefox](https://blog.mozilla.org/security/2026/10/20/protecting-firefox-users-following-the-compromise-of-emudhra-intermediate-certificates/)

## Outside Firefox

Dennis Jackson described a second group in Mozilla’s public security discussion. Other applications used Mozilla’s list of trusted issuers but never received OneCRL. They could still accept certificates Firefox had already blocked. [Mozilla · Policy discussion](https://groups.google.com/a/mozilla.org/g/dev-security-policy/c/0R3XLJL6FuE/m/0XofdebrAAAJ)

Mozilla removed the root that vouched for the eight certificates from the trust list it distributes with its NSS software library. Jackson expected some sites to become unreachable for users of those other applications until the sites changed certificates. Mozilla could date the release of the new list. Each application still had to take the change. [Mozilla · Firefox](https://blog.mozilla.org/security/2026/10/20/protecting-firefox-users-following-the-compromise-of-emudhra-intermediate-certificates/) · [Mozilla · Policy discussion](https://groups.google.com/a/mozilla.org/g/dev-security-policy/c/0R3XLJL6FuE/m/0XofdebrAAAJ)

## Read alongside

[Ending unauthorized access to Exchange Online mail](https://www.thesubtlety.com/cybercasestudies/cases/exchange/)

Microsoft saw another attempt almost immediately and took several steps to protect different groups of mailboxes.

[Cornell’s replacement of InCommon certificates](https://www.thesubtlety.com/cybercasestudies/cases/incommon/)

Cornell’s websites were displaying normally again while its certificate service was still arranging a permanent replacement for eMudhra.

## Compare decisions

- [Trusted systems →](https://www.thesubtlety.com/cybercasestudies/decisions/trusted-systems/)

## Source notes

- Mozilla · Firefox · [Protecting Firefox users following the compromise of eMudhra intermediate certificates](https://blog.mozilla.org/security/2026/10/20/protecting-firefox-users-following-the-compromise-of-emudhra-intermediate-certificates/)

  Firefox Security Team, October 20, 2026. Opening report, completion time for standard configurations, Firefox releases for custom settings and the NSS update.

- Mozilla · Policy discussion · [Compromised eMudhra Intermediate Certificates](https://groups.google.com/a/mozilla.org/g/dev-security-policy/c/0R3XLJL6FuE/m/0XofdebrAAAJ)

  Dennis Jackson, October 20, 2026. Opening post, especially the paragraph on applications using Mozilla’s trust store without OneCRL and the expected impact on availability.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
