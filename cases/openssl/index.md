# OpenSSL’s 2022 severity downgrade

OpenSSL and Microsoft / Software supply chain / Maintainer and service operator / 2022

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/openssl/)

OpenSSL supplies software that applications use to secure connections. In October 2022, teams running those applications had to decide whether to prepare an emergency release before they could see the details of the flaw. [OpenSSL · November 1, 2022](https://mirror.openssl-library.org/post/2022-11-01-email-address-overflows/) · [Microsoft · November 2022](https://www.microsoft.com/en-us/msrc/blog/2022/11/microsoft-guidance-related-to-openssl-risk-cve-2022-3786-and-cve-2202-3602/)

When OpenSSL gave a week’s notice, the maintainers used their highest rating, critical. One judgment behind that rating was about the computers on which the bug would have to work. How often would the same mistake in the software have the same effect? [OpenSSL · November 1, 2022](https://mirror.openssl-library.org/post/2022-11-01-email-address-overflows/)

During the week, organizations tested their own installations. Several sent back results the maintainers had to reconcile. On some Linux systems, the program carried on running. On many other platforms, built-in safeguards meant an application would usually crash. [OpenSSL · November 1, 2022](https://mirror.openssl-library.org/post/2022-11-01-email-address-overflows/)

A crash could take a service offline. For this flaw to keep its critical rating, OpenSSL’s maintainers had to believe that someone could make the computer run code of their choosing “in common situations.” The reports made it harder to defend those last three words. [OpenSSL · November 1, 2022](https://mirror.openssl-library.org/post/2022-11-01-email-address-overflows/)

On November 1, 2022, the maintainers lowered the rating for CVE-2022-3602 to high. They couldn’t account for every platform. They still urged people running OpenSSL 3.0.0 through 3.0.6 to move to 3.0.7 promptly. [OpenSSL · November 1, 2022](https://mirror.openssl-library.org/post/2022-11-01-email-address-overflows/)

Microsoft told customers it was rolling out fixes for its services through its “standard processes.” [Microsoft · November 2022](https://www.microsoft.com/en-us/msrc/blog/2022/11/microsoft-guidance-related-to-openssl-risk-cve-2022-3786-and-cve-2202-3602/)

The division of responsibility mattered even for a single customer. Microsoft could update the services it operated. For software customers managed themselves, it directed them to two separate security advisories and to the new release from OpenSSL. [Microsoft · November 2022](https://www.microsoft.com/en-us/msrc/blog/2022/11/microsoft-guidance-related-to-openssl-risk-cve-2022-3786-and-cve-2202-3602/)

## Read alongside

[Cloudflare’s search for Log4j](https://www.thesubtlety.com/cybercasestudies/cases/log4j/)

Cloudflare found production services to patch while the researcher’s original report was still open.

## Compare decisions

- [Urgent patching →](https://www.thesubtlety.com/cybercasestudies/decisions/emergency-work/)

## Source notes

- OpenSSL · November 1, 2022 · [OpenSSL’s release-day explanation](https://mirror.openssl-library.org/post/2022-11-01-email-address-overflows/)

  First two questions on the downgrade of CVE-2022-3602 and the update recommendation for 3.0.0 through 3.0.6.

- Microsoft · November 2022 · [Microsoft’s guidance on OpenSSL 3.0–3.0.6](https://www.microsoft.com/en-us/msrc/blog/2022/11/microsoft-guidance-related-to-openssl-risk-cve-2022-3786-and-cve-2202-3602/)

  Opening paragraphs on the rollout in progress, followed by guidance for customer-managed environments.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
