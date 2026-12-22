# Exchange security changes and calendar sharing in Hamburg

University of Hamburg / Higher education / Campus IT / 2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/hamburg/)

At the University of Hamburg, someone could publish a calendar through webmail and send a link to other people. Recipients could open a page in a browser or subscribe from their own calendar software. [Hamburg · May 20 and June 15](https://www.rrz.uni-hamburg.de/ueber-uns/aktuell/2026/2026-05-20-stoerung-outlook.html)

On May 20 the University of Hamburg’s IT service reported a problem with Outlook on the web. It had stopped generating links for people who wanted to share a calendar. Anyone following an existing link got a server error. [Hamburg · May 20 and June 15](https://www.rrz.uni-hamburg.de/ueber-uns/aktuell/2026/2026-05-20-stoerung-outlook.html)

The university traced the problem to a security change on May 18. Four days earlier, Microsoft had disclosed a flaw in the webmail service that organizations ran on their own Exchange servers. The Exchange team had offered a temporary safeguard. [Hamburg · May 20 and June 15](https://www.rrz.uni-hamburg.de/ueber-uns/aktuell/2026/2026-05-20-stoerung-outlook.html) · [Exchange Team · May 14](https://techcommunity.microsoft.com/blog/Exchange/addressing-exchange-server-may-2026-vulnerability-cve-2026-42897/4518498)

Microsoft’s list of possible side effects reached beyond calendar links. People might lose the ability to print a calendar or see a picture inside a message. For printing, Microsoft suggested using the desktop application or taking a screenshot. Neither would restore a subscription that someone else was already using. [Exchange Team · May 14](https://techcommunity.microsoft.com/blog/Exchange/addressing-exchange-server-may-2026-vulnerability-cve-2026-42897/4518498)

## June 2026

On June 9 Microsoft released a fix. Installing it left the safeguard in place. The Exchange team still recommended keeping that extra protection, even though it could interfere with features people used. [Exchange Team · June 9](https://techcommunity.microsoft.com/blog/exchange/released-june-2026-exchange-server-security-updates/4524491)

On June 15 Hamburg added one sentence to its notice. “An update was installed today, which resolved the issue.” The notice doesn’t say whether the university had removed the safeguard. [Hamburg · May 20 and June 15](https://www.rrz.uni-hamburg.de/ueber-uns/aktuell/2026/2026-05-20-stoerung-outlook.html)

On July 14 Microsoft changed its advice. Once administrators installed the July update, the team recommended removing the safeguard. That was a separate job. Installing the update alone left it in place. [Exchange Team · May 14](https://techcommunity.microsoft.com/blog/Exchange/addressing-exchange-server-may-2026-vulnerability-cve-2026-42897/4518498) · [Exchange Team · July 14](https://techcommunity.microsoft.com/blog/Exchange/released-july-2026-exchange-server-security-updates/4534146)

## December 2026

On December 6 Microsoft reported a different flaw in webmail. The team brought back the same safeguard. Servers that still had it already had protection against the new issue. [Exchange Team · December 6](https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588)

For Exchange Server Subscription Edition, automatic delivery depended on the emergency service being enabled and the server having the June update or a later one. Microsoft told administrators how to check which protections each server had actually applied. Exchange Online was unaffected. [Exchange Team · December 6](https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588)

On December 7 Hamburg warned that it was about to introduce restrictions. Shared calendars could become inaccessible again. People using webmail would also lose the option to print a calendar. [Hamburg · December 7](https://www.rrz.uni-hamburg.de/en/ueber-uns/aktuell/2026/2026-12-07-betrieb-exchange-sicherheitsupdate.html)

Microsoft released another security update the next day. The release notes said the fix for the new webmail flaw was still to come. “Until then, mitigation is required.” [Exchange Team · December 8](https://techcommunity.microsoft.com/blog/exchange/released-december-2026-exchange-server-security-updates/4579442)

## Decisions in this case

### Keeping the emergency update service working

A server could keep a protection it had already downloaded and still miss the next one. Microsoft said a change to its delivery service meant servers needed the June update or a later one to use new protection files from July onward. Existing measures would keep working. [Exchange Team · June 9](https://techcommunity.microsoft.com/blog/exchange/released-june-2026-exchange-server-security-updates/4524491)

## Read alongside

[Kinsta’s response to the PHP2Shell vulnerabilities](https://www.thesubtlety.com/cybercasestudies/cases/kinsta/)

Kinsta kept two safeguards in place while checking installations. It also had to work out which customers had taken sites offline because of the incident.

## Compare decisions

- [Compensating controls →](https://www.thesubtlety.com/cybercasestudies/decisions/compensating-controls/)

## Source notes

- Hamburg · May 20 and June 15 · [Calendar publishing in Outlook on the web · ServiceLine incident notice](https://www.rrz.uni-hamburg.de/ueber-uns/aktuell/2026/2026-05-20-stoerung-outlook.html)

  See the English text below the German notice and the June 15 update at the top. The university confirms the return of calendar publishing without describing its server settings.

- Exchange Team · May 14 · [Addressing Exchange Server May 2026 vulnerability CVE-2026-42897](https://techcommunity.microsoft.com/blog/Exchange/addressing-exchange-server-may-2026-vulnerability-cve-2026-42897/4518498)

  Opening account, affected products and July 14 amendment. The amendment changes the advice for servers with the July update.

- Exchange Team · June 9 · [Released · June 2026 Exchange Server security updates](https://techcommunity.microsoft.com/blog/exchange/released-june-2026-exchange-server-security-updates/4524491)

  See “CVE-2026-42897 mitigations after installation” and the FAQ about known issues. The team recommends retaining protection even after the June update. See also the update about continued operation of the Exchange Emergency Mitigation service.

- Exchange Team · July 14 · [Released · July 2026 Exchange Server security updates](https://techcommunity.microsoft.com/blog/Exchange/released-july-2026-exchange-server-security-updates/4534146)

  The section on removing the May mitigation distinguishes installing the update from retiring the safeguard.

- Exchange Team · December 6 · [Addressing the Exchange Server December 2026 vulnerability CVE-2026-145693](https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588)

  See the December 7 update, affected products, the paragraph comparing May and December, verification of applied mitigations and the known issues. The post was updated December 10.

- Hamburg · December 7 · [Exchange security vulnerability and public calendar errors · ServiceLine](https://www.rrz.uni-hamburg.de/en/ueber-uns/aktuell/2026/2026-12-07-betrieb-exchange-sicherheitsupdate.html)

  Opening announcement and the list of expected effects on shared calendars, printing and images. This is advance notice.

- Exchange Team · December 8 · [Released · December 2026 Exchange Server security updates](https://techcommunity.microsoft.com/blog/exchange/released-december-2026-exchange-server-security-updates/4579442)

  Opening FAQ on whether the December release addresses CVE-2026-145693. The answer applies to that release.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
