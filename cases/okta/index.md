# Okta’s revised count of support system exposure

Okta / Identity / Identity provider / 2023

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/okta/)

For two weeks, Okta’s security team investigated reports of suspicious activity without finding a suspicious download in the logs it was checking. The team had been looking at records tied to individual support cases. [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

A customer, BeyondTrust, supplied an IP address on October 13. Searching by address turned up a service account and a set of events the team had missed. Opening an attachment from a case produced one kind of record. Opening the same document from the Files tab produced another. [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

## October 17, 2023

Okta disabled the service account and ended its sessions. Investigators copied the files the intruder had opened. Some were recordings of browser activity that customers had sent for troubleshooting. The recordings could contain tokens that kept people signed in. Okta revoked the tokens it found. [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

The next day the team noticed that the records stopped short. The last few hours of the intruder’s activity were missing. Investigators ran the search again. Okta’s timeline says it now returned “a complete picture of adversary activity.” [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

On October 19 the team found more downloads in the delayed records. There were more tokens to revoke. [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

## November 3

Okta published the count. The intruder had accessed files belonging to 134 customers, fewer than one percent of Okta’s customers. [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

The intruder had also run reports. Okta’s investigators went back and ran those same reports themselves. They compared the sizes of their copies with the downloads recorded in the logs. One file came out too small. [Okta · 29 Nov 2023](https://sec.okta.com/articles/october-security-incident-recommended-actions/)

## November 29

When the investigators opened the report template, some filters were already set. They cleared the filters and ran it again. The file grew considerably. This time its size came much closer to the one in the logs. [Okta · 29 Nov 2023](https://sec.okta.com/articles/october-security-incident-recommended-actions/)

Okta concluded that the intruder had downloaded a list of everyone who used that support system. For 99.6% of the people on the list, the only contact details were a full name and email address. Many of the people using the support system were administrators. [Okta · 29 Nov 2023](https://sec.okta.com/articles/october-security-incident-recommended-actions/)

The report had space for much more information than most rows contained. Okta said many fields were blank and the export contained no user credentials. A name and email address could still identify the person responsible for administering a customer’s sign-ins. [Okta · 29 Nov 2023](https://sec.okta.com/articles/october-security-incident-recommended-actions/)

The figure of 134 still described customers whose files the intruder had accessed. The list reached people across that whole support system. Okta said the separate systems for FedRAMP High, DoD IL4 and Auth0 customers were outside that finding. [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/) · [Okta · 29 Nov 2023](https://sec.okta.com/articles/october-security-incident-recommended-actions/)

ATT&CK context · [Taking data out · Exfiltration (TA0010)](https://attack.mitre.org/tactics/TA0010/)

## How Okta connected the customer reports

Reconstructed timeline · 2023

1Password, BeyondTrust and Cloudflare each investigated activity in their own accounts. Okta had to find out what someone could see across customers in its support system. [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

**Sep 29** · 1Password stopped suspicious activity in its employee sign-in system and alerted Okta. Okta’s first suspicion was malware or phishing at 1Password. [1Password · October 2023](https://1password.com/blog/okta-incident) · [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

**Oct 2** · Within 30 minutes of uploading a browser recording to Okta, BeyondTrust saw someone trying to use the administrator’s session. It warned Okta that the problem might be inside support. [BeyondTrust · 20 Oct 2023](https://www.beyondtrust.com/blog/entry/okta-support-unit-breach)

**Oct 12** · A third customer reported suspicious activity. Okta’s investigators had been looking for downloads recorded against individual support cases. [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

**Oct 13** · BeyondTrust asked Okta to explain discrepancies in the logs it had received. It also gave Okta an internet address associated with the activity. [BeyondTrust · 20 Oct 2023](https://www.beyondtrust.com/blog/entry/okta-support-unit-breach) · [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

**Oct 16** · The address led Okta to a service account. Opening attachments from the Files tab left different records from opening the same files inside a case. The first search had missed them. [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

**Oct 17** · Okta disabled the account, ended its sessions and revoked the session tokens it found in the downloaded browser recordings. [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

**Oct 18** · Okta noticed its logs were missing the last few hours and ran the search again. Separately, Cloudflare detected activity in its own account and contacted Okta before receiving a warning. [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/) · [Cloudflare · 20 Oct 2023](https://blog.cloudflare.com/how-cloudflare-mitigated-yet-another-okta-compromise/)

**Oct 19** · Delayed records revealed more downloads. Okta revoked another set of tokens and identified Cloudflare as the fifth customer targeted. [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

**Oct 20** · 1Password confirmed the connection to Okta’s breach. Cloudflare reported that it had contained the intrusion at its end. [1Password · October 2023](https://1password.com/blog/okta-incident) · [Cloudflare · 20 Oct 2023](https://blog.cloudflare.com/how-cloudflare-mitigated-yet-another-okta-compromise/)

**Nov 3** · Okta reported that the intruder had accessed files belonging to 134 customers. Five customers had sessions taken over. [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

**Nov 23** · A new alert at Cloudflare led investigators back to four credentials exposed in October. Cloudflare had skipped replacing them because it believed they were unused. [Cloudflare · 1 Feb 2024](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

**Nov 29** · Okta reported that a September 28 download listed everyone who used that support system. Investigators had come close to matching the file size only after removing the report’s default filters. [Okta · 29 Nov 2023](https://sec.okta.com/articles/october-security-incident-recommended-actions/)

## Read alongside

[Cloudflare’s second investigation after the Okta breach](https://www.thesubtlety.com/cybercasestudies/cases/cloudflare/)

A month after the first investigation, Cloudflare disabled two accounts before formally declaring a new incident. [Open the timeline →](https://www.thesubtlety.com/cybercasestudies/cases/cloudflare/#timeline)

[Sunderland’s precautionary shutdown during WannaCry](https://www.thesubtlety.com/cybercasestudies/cases/sunderland/)

England’s hospitals reported disruption during WannaCry. At Sunderland, the trust had cut its own connections as a precaution.

[GitHub’s investigation of a flaw in code uploads](https://www.thesubtlety.com/cybercasestudies/cases/github-push/)

On GitHub.com, engineers traced every occurrence of an unusual server action to the researchers who reported the flaw.

## Compare decisions

- [Impact assessment →](https://www.thesubtlety.com/cybercasestudies/decisions/impact/)
- [Containment →](https://www.thesubtlety.com/cybercasestudies/decisions/containment/)

## Source notes

- Okta · 3 Nov 2023 · [Unauthorized Access to Okta’s Support Case Management System](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

  See “Failure to identify file downloads in customer support vendor logs” and the September 29 to October 19 investigation timeline. The two ways of opening a file left different records. Delayed logs later prompted a second round of revocations.

- Okta · 29 Nov 2023 · [October Customer Support Security Incident — Update and Recommended Actions](https://sec.okta.com/articles/october-security-incident-recommended-actions/)

  How we discovered this. Compare the size of the recorded download with filtered and unfiltered reconstructions. The opening paragraphs define the affected support system and its exceptions.

- BeyondTrust · 20 Oct 2023 · [BeyondTrust Discovers Breach of Okta Support Unit](https://www.beyondtrust.com/blog/entry/okta-support-unit-breach)

  Timeline Overview and Attack Details. The customer records what its controls blocked, what else it observed, and why it escalated to the provider.

- 1Password · October 2023 · [Okta Support System incident and 1Password](https://1password.com/blog/okta-incident)

  Read the September 29 detection date and the October update about new logs.

- Cloudflare · 20 Oct 2023 · [How Cloudflare mitigated yet another Okta compromise](https://blog.cloudflare.com/how-cloudflare-mitigated-yet-another-okta-compromise/)

  The opening paragraphs describe the October 18 detection, the suspected source of the session token and what Cloudflare believed it had contained.

- Cloudflare · 1 Feb 2024 · [Thanksgiving 2023 security incident](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

  The paragraph before November 14 explains the exceptions to credential rotation. November 15 covers Jira and Confluence. The November 22 entry describes the 76 repositories and what investigators could establish. November 23–24 gives the alert and response times. See Code Red for the wider recovery effort.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
