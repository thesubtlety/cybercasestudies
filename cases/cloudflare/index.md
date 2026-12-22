# Cloudflare’s second investigation after the Okta breach

Cloudflare / Infrastructure / SaaS customer / 2023

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/cloudflare/)

On October 18, 2023, Cloudflare’s security team traced suspicious activity in its Okta account to a stolen session token. The team believed the token had come from a file an employee had sent to Okta for help. Two days later Cloudflare reported that it had contained the incident. [Cloudflare · 20 Oct 2023](https://blog.cloudflare.com/how-cloudflare-mitigated-yet-another-okta-compromise/)

On November 23, Thanksgiving Day in the US, Cloudflare’s security team got an alert at 16:00 UTC. Two minutes earlier, someone had added a service account used by Smartsheet to an administrators’ group. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

At 16:35 the team disabled the service account. At 17:23 it found and disabled a second account the intruder had created. The logs showed that the intruder had been in Jira and Confluence eight days earlier. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

Cloudflare had intended to rotate every credential exposed in the Okta breach. The team had skipped a service token and three service accounts because “it was believed they were unused.” The Smartsheet account was one of the three. It still had administrator privileges in Jira. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

On November 15, the intruder had used the token and the Smartsheet account to get into Cloudflare’s Atlassian systems. Among the Jira tickets the intruder read were some about Cloudflare’s response to the Okta breach. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

The intruder had also copied 76 code repositories onto Cloudflare’s Atlassian server. Investigators couldn’t tell whether the copies had left the company. Cloudflare decided to act as though they had. Engineers checked the repositories for embedded credentials and replaced the ones they found. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

Cloudflare brought in CrowdStrike to review the investigation. CrowdStrike put the last evidence of intruder activity at 10:44 UTC on November 24. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

Cloudflare set out to rotate all of its production credentials this time, more than 5,000 in total. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

Cloudflare also counted 4,893 systems that went through an initial forensic review. It separated its test environments and rebuilt and restarted machines across its network. The list of equipment the company chose to work on was much longer than the list of systems it knew the intruder had reached. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

## Read alongside

[The unexpected Okta administrator report at 1Password](https://www.thesubtlety.com/cybercasestudies/cases/onepassword/)

At another Okta customer, an unexpected report prompted an employee to flag the use of an administrator session.

[Ending unauthorized access to Exchange Online mail](https://www.thesubtlety.com/cybercasestudies/cases/exchange/)

Microsoft had to take a further step for consumer accounts after revoking a stolen key.

## Compare decisions

- [Containment →](https://www.thesubtlety.com/cybercasestudies/decisions/containment/)
- [Supplier breaches →](https://www.thesubtlety.com/cybercasestudies/decisions/supplier-access/)

## Source notes

- Cloudflare · 20 Oct 2023 · [How Cloudflare mitigated yet another Okta compromise](https://blog.cloudflare.com/how-cloudflare-mitigated-yet-another-okta-compromise/)

  The opening paragraphs describe the October 18 detection, the suspected source of the session token and what Cloudflare believed it had contained.

- Cloudflare · 1 Feb 2024 · [Thanksgiving 2023 security incident](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

  The paragraph before November 14 explains the exceptions to credential rotation. November 15 covers Jira and Confluence. The November 22 entry describes the 76 repositories and what investigators could establish. November 23–24 gives the alert and response times. See Code Red for the wider recovery effort.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
