# Firefox’s two updates after the DigiNotar breach

Mozilla / Web security / Browser maker / 2011

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/diginotar/)

Browsers rely on organizations called certificate authorities to vouch for the identity of websites. In 2011 the Dutch company DigiNotar did that work both commercially and as part of a Dutch government program. [Mozilla · August 30](https://www.mozilla.org/en-US/security/advisories/mfsa2011-34/) · [Mozilla · September 2](https://blog.mozilla.org/security/2011/09/02/diginotar-removal-follow-up/)

A Google Chrome user trying to reach Google encountered a certificate that vouched for an impostor. The certificate came from DigiNotar, a Dutch company that other browsers trusted too. Google alerted Mozilla, the maker of Firefox. [Mozilla · August 30](https://www.mozilla.org/en-US/security/advisories/mfsa2011-34/) · [Mozilla · September 2](https://blog.mozilla.org/security/2011/09/02/diginotar-removal-follow-up/)

The Dutch government had a request for Mozilla. DigiNotar also issued certificates for government services under a program called PKIoverheid. The government’s emergency response team said the company handled those certificates separately and believed that process was still secure. Could Mozilla leave them in place? [Mozilla · September 2](https://blog.mozilla.org/security/2011/09/02/diginotar-removal-follow-up/)

Mozilla agreed. Its August 30 Firefox update removed DigiNotar from the browser’s list of trusted issuers. For the government sites, Firefox could follow the chain of organizations vouching for a certificate back to the Dutch government. Those sites would keep working. [Mozilla · August 30](https://www.mozilla.org/en-US/security/advisories/mfsa2011-34/) · [Mozilla · September 2](https://blog.mozilla.org/security/2011/09/02/diginotar-removal-follow-up/)

The same company’s name could now appear on two certificates that Firefox treated differently. The case for keeping the exception rested on the government’s assessment of how DigiNotar did that part of its work. [Mozilla · August 30](https://www.mozilla.org/en-US/security/advisories/mfsa2011-34/) · [Mozilla · September 2](https://blog.mozilla.org/security/2011/09/02/diginotar-removal-follow-up/)

The government then audited DigiNotar. On September 2 Mozilla reported that the very people who had asked for the exception had withdrawn the assessment behind it. Mozilla brought in its Dutch translation team and the digital rights group Bits of Freedom to reach the people running the affected sites. [Mozilla · September 2](https://blog.mozilla.org/security/2011/09/02/diginotar-removal-follow-up/)

On September 6 Mozilla announced a second set of updates. This time Firefox would explicitly reject the DigiNotar issuers in the government program too. [Mozilla · September 6](https://www.mozilla.org/en-US/security/advisories/mfsa2011-35/)

Background [DigiNotar on Wikipedia](https://en.wikipedia.org/wiki/DigiNotar)

## Decisions in this case

### Ending trust in the issuer

Mozilla had worked with other issuers to block individual certificates. DigiNotar had revoked some six weeks earlier without telling Mozilla. The full extent was still uncertain, and Mozilla had reports of actual use. It decided to remove DigiNotar from its program permanently. [Mozilla · September 2](https://blog.mozilla.org/security/2011/09/02/diginotar-removal-follow-up/)

## Read alongside

[Cornell’s replacement of InCommon certificates](https://www.thesubtlety.com/cybercasestudies/cases/incommon/)

After the eMudhra incident, InCommon had to arrange for a different company to issue certificates even after one university had closed its alert.

[Blocking compromised eMudhra certificates in Firefox](https://www.thesubtlety.com/cybercasestudies/cases/mozilla-trust/)

When Mozilla blocked eight eMudhra certificates, it could time delivery to Firefox. Other software used the same list of trusted issuers but had no way to receive that particular update.

## Compare decisions

- [Trusted systems →](https://www.thesubtlety.com/cybercasestudies/decisions/trusted-systems/)

## Source notes

- Mozilla · August 30 · [Protection against fraudulent DigiNotar certificates](https://www.mozilla.org/en-US/security/advisories/mfsa2011-34/)

  Mozilla Foundation Security Advisory 2011-34, description and fixed releases. The report began with a Chrome user. The software change described here was Mozilla’s.

- Mozilla · September 2 · [DigiNotar Removal Follow Up](https://blog.mozilla.org/security/2011/09/02/diginotar-removal-follow-up/)

  See the account of the initial Google report and the section “Staat der Nederlanden Certificates” for the government request, the separate issuing process and the audit. The three reasons at the beginning explain permanent removal. September 2. See the three paragraphs on the Dutch government’s PKIoverheid program.

- Mozilla · September 6 · [Additional protection against fraudulent DigiNotar certificates](https://www.mozilla.org/en-US/security/advisories/mfsa2011-35/)

  See “Fixed in” and the final paragraph of the description. Firefox 6.0.2 and 3.6.22 both appear in the release list. MFSA 2011-35, September 6. See the description of the intermediates and the list of fixed releases.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
