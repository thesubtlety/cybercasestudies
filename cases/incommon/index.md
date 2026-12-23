# Cornell’s replacement of InCommon certificates

InCommon / Web security / Certificate service / 2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/incommon/)

Cornell’s website administrators could request certificates through a shared service called InCommon. Two sites with certificates from the same supplier could get different treatment from a visitor’s browser. [Cornell · Service alert](https://itservicealerts.hosting.cornell.edu/view/7882)

On October 21, 2026, Cornell IT alerted administrators to errors visitors were seeing on some sites. Sites hosted by Media3 were in the clear. For the others, an administrator could narrow the question down to a choice on the certificate request form. [Cornell · Service alert](https://itservicealerts.hosting.cornell.edu/view/7882)

Some browsers had stopped trusting one of the root certificates that eMudhra used for InCommon sites. A site with a certificate issued under that root could show visitors an error. The same browser still recognized a second eMudhra root. [Cornell · Service alert](https://itservicealerts.hosting.cornell.edu/view/7882) · [InCommon · Service updates](https://incommon.org/about/news/incommon-certificate-service-update)

Cornell told administrators where to look on the form. The affected certificates used the option labeled ECC. Selecting RSA for the replacement put the site under the other root. [Cornell · Service alert](https://itservicealerts.hosting.cornell.edu/view/7882)

By October 22, Cornell reported that “most SSL certificates have been reissued” and the affected websites displayed normally in Google and Mozilla browsers. Cornell closed its alert and kept watching for news from the supplier. [Cornell · Service alert](https://itservicealerts.hosting.cornell.edu/view/7882)

## October 28

The replacement bought time. InCommon told subscribers that eMudhra had decided to stop issuing publicly trusted website certificates. On October 28, eMudhra confirmed it was keeping the alternative, called G1, open only for the transition. [InCommon · Service updates](https://incommon.org/about/news/incommon-certificate-service-update) · [eMudhra · Update 6](https://emudhra.com/en/post/certificate-security-incident)

On November 12, InCommon asked subscribers to replace affected certificates by the end of November 16. An administrator checking a site in Chrome or Firefox could still see a working page. InCommon warned that some software, including Oracle Java, had already stopped trusting G1. [InCommon · Service updates](https://incommon.org/about/news/incommon-certificate-service-update)

## December 8

On December 8, InCommon confirmed that SSL.com now issued certificates for both domains and verified organizations. Administrators kept the same management platform. The service could confirm who issued new certificates. Its update gave no count of sites still using the old ones. [InCommon · Service updates](https://incommon.org/about/news/incommon-certificate-service-update)

## Read alongside

[Two supply chain incidents at OpenAI](https://www.thesubtlety.com/cybercasestudies/cases/openai-rollout/)

OpenAI found that two devices affected by a later incident still lacked the protection its engineers had expected.

[Extending two-factor authentication across PyPI](https://www.thesubtlety.com/cybercasestudies/cases/pypi-trust/)

At PyPI, the authority to send someone new software belonged even to the maintainer of a rarely downloaded package.

## Compare decisions

- [Trusted systems →](https://www.thesubtlety.com/cybercasestudies/decisions/trusted-systems/)

## Source notes

- Cornell · Service alert · [Performance Issue: Some websites may need SSL certificates replaced](https://itservicealerts.hosting.cornell.edu/view/7882)

  Cornell IT Service Alerts, event 7882, October 21–22, 2026. User Impact, Current Status and Full Description give the local scope, workaround and closure.

- InCommon · Service updates · [Moving Forward Together: InCommon Certificate Service Update](https://incommon.org/about/news/incommon-certificate-service-update)

  Internet2 and InCommon, 2026. Read the initial notice about eMudhra, the November 12 replacement request and early exclusions, and the December 8 confirmation of both certificate types.

- eMudhra · Update 6 · [eMudhra Statement on Recent Certificate Security Incident](https://emudhra.com/en/post/certificate-security-incident)

  October 28, 2026, Update 6. See “Affected G3 certificates and the alternate G1 pathway” and “Voluntary wind-down of G1 issuance.”

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
