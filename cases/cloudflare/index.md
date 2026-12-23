# Cloudflare’s second investigation after the Okta breach

Cloudflare / Infrastructure / SaaS customer / 2023

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/cloudflare/)

On October 18, 2023, Cloudflare’s security team traced suspicious activity in its Okta account to a stolen session token. The team believed the token had come from a file an employee had sent to Okta for help. Two days later Cloudflare reported that it had contained the incident. [Cloudflare · 20 Oct 2023](https://blog.cloudflare.com/how-cloudflare-mitigated-yet-another-okta-compromise/)

On November 23, Thanksgiving Day in the US, Cloudflare’s security team got an alert at 16:00 UTC. Two minutes earlier, someone had added a service account used by Smartsheet to an administrators’ group. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

Investigators started work at 16:12. At 16:35 they disabled the service account. At 17:23 they found and disabled a second account the intruder had created. Cloudflare formally declared an incident at 17:43. By then both accounts were off. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

The name Smartsheet took on significance when investigators went back to the work Cloudflare had done after the Okta breach. The team had meant to replace every exposed credential. It had left out a service token and three service accounts because “it was believed they were unused.” Smartsheet was one of the three. The account could still administer Jira. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

On November 15, the intruder had used the token and the Smartsheet account to get into Cloudflare’s Atlassian systems. Among the Jira tickets the intruder read were some about Cloudflare’s response to the Okta breach. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

Investigators could follow copies of 76 code repositories as far as Cloudflare’s own Atlassian server. Had the copies gone any further? Cloudflare decided to do the same work it would have done with a confirmed download. Engineers went through the repositories for embedded credentials and replaced the ones they found. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

Cloudflare asked CrowdStrike to review the investigation. CrowdStrike put the last evidence of intruder activity at 10:44 UTC on November 24. At 11:59 Cloudflare removed the software the intruder had installed for remote access. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

Cloudflare could reconstruct some of what the intruder had learned about its network. It couldn’t count on the logs to show every credential the intruder might have seen. This time the list of credentials to replace included every one used in production, more than 5,000 in all. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

Engineers conducted an initial forensic review of 4,893 systems. They separated test environments from production and rebuilt machines across the network. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

In São Paulo, the intruder had tried and failed to reach a console in a new data center that hadn’t opened yet. Cloudflare sent the equipment back to the manufacturers. Their examiners found no sign that anyone had gained access or left a way back. Cloudflare replaced the hardware anyway. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

## The two accounts Cloudflare disabled on Thanksgiving

Reconstructed timeline · 2023 · UTC

Cloudflare’s investigators later traced the November access to credentials the team had set aside after the Okta breach. They had thought those credentials were out of use. [1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

**Nov 15 16:28** · Investigators traced the intruder’s entry into Jira and Confluence to a service token and the Smartsheet account. [1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

**Nov 16 14:36** · The intruder created a second account that looked like an ordinary employee’s. [1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

**Nov 23 15:58** · The intruder added the Smartsheet account to an administrators’ group. [1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

**16:00** · An automated alert reached the security team. Analysts began investigating at 16:12. [1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

**16:35** · Analysts disabled the Smartsheet account that had triggered the alert. [1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

**17:23** · They found and disabled the account the intruder had created a week earlier. [1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

**17:43** · Cloudflare formally declared an incident. Both accounts were already off. [1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

**21:31** · The team added firewall rules blocking the addresses it had linked to the intruder. [1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

**Nov 24 10:44** · This was the last trace of intruder activity that CrowdStrike found when it independently reviewed Cloudflare’s investigation. [1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

**11:59** · Cloudflare removed Sliver, the software the intruder had installed to control the server remotely. [1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

## Decisions in this case

### Four exceptions to the October rotation

Cloudflare meant to replace every exposed credential. The four it left alone had quite different powers. One belonged to an isolated AWS environment. Another, the Smartsheet account, could administer Jira. The company explains why the team skipped them but gives no account of how it checked for use. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

[Compare with Grafana →](https://www.thesubtlety.com/cybercasestudies/cases/grafana-freeze/#decision-rotation-scope) The team thought a particular job was safe. When a ransom demand arrived, investigators went back to the credentials that job could use.

### Rotating secrets in the 76 copied repositories

The intruder viewed 120 repositories and made archives of 76. Cloudflare gave those 76 priority. Some contained secrets that were already strongly encrypted. The engineers replaced those immediately, while the question of whether anyone had taken the archives off the server was still open. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

### Removing old support files

An employee had sent a browser recording to Okta for help. Recordings of the same kind also turned up on Cloudflare’s internal wiki. Since they could contain tokens, the team examined and removed every one it found there. [Cloudflare · 20 Oct 2023](https://blog.cloudflare.com/how-cloudflare-mitigated-yet-another-okta-compromise/) · [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

## Read alongside

[Okta’s revised count of support system exposure](https://www.thesubtlety.com/cybercasestudies/cases/okta/)

Okta was still finding downloads when Cloudflare detected activity in its own account. [Open the timeline →](https://www.thesubtlety.com/cybercasestudies/cases/okta/#timeline)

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
