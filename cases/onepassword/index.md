# The unexpected Okta administrator report at 1Password

1Password / Workforce identity / SaaS customer / 2023

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/onepassword/)

1Password used Okta to manage access for employees. When an administrator needed help, Okta’s support staff could ask for a file recording what happened in the browser during a sign-in. [1Password · incident report · source note](https://www.thesubtlety.com/cybercasestudies/cases/onepassword/#source-onepassword) · [Okta · November 3](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

On September 29, 2023, an email told a member of 1Password’s IT team they had requested an Okta report containing “a list of admins.” The employee knew they hadn’t asked for it and alerted the response team. [BleepingComputer · October 23, 2023](https://www.bleepingcomputer.com/news/security/1password-discloses-security-incident-linked-to-okta-breach/)

The employee had sent one of those recordings to Okta. Okta suspected phishing or malware and supplied logs that showed no unauthorized access to the file. With the file apparently accounted for, 1Password concentrated on the employee’s computer. [Okta · November 3](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/) · [1Password · incident report · source note](https://www.thesubtlety.com/cybercasestudies/cases/onepassword/#source-onepassword)

Investigators found that someone had used an administrator’s session to change a sign-in connection. The team changed credentials and removed the connection. When the intruder tried to use it again on October 2, the attempt failed. [BetaNews · October 23, 2023](https://betanews.com/article/1password-hack-okta/) · [1Password · incident report · source note](https://www.thesubtlety.com/cybercasestudies/cases/onepassword/#source-onepassword)

At Okta, investigators spent 14 days looking for suspicious downloads without finding them. On October 13 another customer, BeyondTrust, gave them a different place to start. They could look for an internet address associated with the intruder across the whole support system. [Okta · November 3](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

The address led them to records they’d missed. Opening an attachment from its support ticket generated one kind of entry. Opening it from the Files tab generated an entirely different one. Even the number identifying the file changed. [Okta · November 3](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

On October 16 Okta matched the address to a service account in the records it had overlooked. The next day it disabled the account and began revoking the sign-in tokens it found in customers’ files. [Okta · November 3](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

By October 20, 1Password had its answer. The first search had accounted for one of the file’s two numbers. Under the other, the additional logs showed a compromised support account opening the file before the employee ever received that email. [1Password · incident report · source note](https://www.thesubtlety.com/cybercasestudies/cases/onepassword/#source-onepassword) · [1Password · October 2023](https://1password.com/blog/okta-incident)

1Password reported that the activity stayed within its Okta account. Investigators found no access to 1Password users’ data. [1Password · October 2023](https://1password.com/blog/okta-incident)

## Decisions in this case

### Asking an administrator to sign in again

After investigating the support incident, Okta offered customers an early-access setting. With it turned on, a change in network location would make an administrator sign in again. Okta’s announcement doesn’t tell us whether 1Password turned it on. [Okta · November 3](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

## Read alongside

[Okta’s revised count of support system exposure](https://www.thesubtlety.com/cybercasestudies/cases/okta/)

A second customer gave Okta an address that led investigators to the missing download records. [Open the timeline →](https://www.thesubtlety.com/cybercasestudies/cases/okta/#timeline)

[1Password’s November 2026 production breach](https://www.thesubtlety.com/cybercasestudies/cases/onepassword-release/)

Three years later, 1Password could time a rollback to the minute. The next release attempt showed which part of the response had worked.

[Cloudflare’s second investigation after the Okta breach](https://www.thesubtlety.com/cybercasestudies/cases/cloudflare/)

After the same supplier breach, Cloudflare found credentials that still connected one application to another.

## Compare decisions

- [Supplier breaches →](https://www.thesubtlety.com/cybercasestudies/decisions/supplier-access/)

## Source notes

- 1Password · October 2023 · [Okta Support System incident and 1Password](https://1password.com/blog/okta-incident)

  Read the September 29 detection date and the October update about new logs.

- 1Password · incident report · Okta Incident Report, updated October 27, 2023 · [Publisher update](https://1password.com/blog/okta-incident)

  Executive summary, October 2 return attempt and October 25 addendum, p. 4. The former PDF address redirects to the general blog. The update confirms the new logs. Only the addendum describes the two identifiers.

- BleepingComputer · October 23, 2023 · [1Password discloses security incident linked to Okta breach](https://www.bleepingcomputer.com/news/security/1password-discloses-security-incident-linked-to-okta-breach/)

  The quoted incident report describes the email to the IT employee. The preceding list covers the change to a sign-in connection. See 1Password’s October 25 update for the later log evidence.

- BetaNews · October 23, 2023 · [1Password thwarts hacking attempt linked to Okta security breach](https://betanews.com/article/1password-hack-okta/)

  Brian Fagioli’s account of the October 2 attempt to use the removed sign-in connection draws on the same incident report.

- Okta · November 3 · [Unauthorized Access to Okta’s Support Case Management System](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

  See the account of the two ways to open an attachment and the investigation timeline from September 29 to October 17. BeyondTrust supplied an address on October 13. Okta identified the account on October 16. The remediation section describes the optional early-access setting for administrator sessions.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
