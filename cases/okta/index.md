# Okta’s revised count of support system exposure

Okta / Identity / Identity provider / 2023

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/okta/)

Okta’s support staff could open a customer’s case, read its attachments and run reports covering many cases. Reconstructing an intruder’s use of the same system meant accounting for individual documents and for lists the software could generate on demand. [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/) · [Okta · 29 Nov 2023](https://sec.okta.com/articles/october-security-incident-recommended-actions/)

## October 17, 2023

Okta’s security team had a list of files an intruder had opened in its customer support system. Some customers had sent recordings of browser activity to help troubleshoot problems. Those files could contain tokens that kept people signed in. Investigators examined the files and revoked the tokens they found. [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

The next day the team noticed that the records stopped short. The last few hours of the intruder’s activity were missing. Investigators ran the search again. Okta’s timeline says it now returned “a complete picture of adversary activity.” [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

On October 19 the team found more downloads in the delayed records. There were more tokens to revoke. [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

## November 3

Okta published the count. The intruder had accessed files belonging to 134 customers, fewer than one percent of Okta’s customers. [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

After publication, the team went back through the reports the intruder had run inside the support system. Investigators generated the reports themselves. For one of them, the download recorded in the logs was larger than their copy. [Okta · 29 Nov 2023](https://sec.okta.com/articles/october-security-incident-recommended-actions/)

## November 29

The report came with filters already set. When investigators took them off, the file grew. This time its size came much closer to the size in the logs. [Okta · 29 Nov 2023](https://sec.okta.com/articles/october-security-incident-recommended-actions/)

Okta concluded that the intruder had downloaded a list of everyone who used that support system. For 99.6% of the people on the list, the only contact details were a full name and email address. Many of the people using the support system were administrators. [Okta · 29 Nov 2023](https://sec.okta.com/articles/october-security-incident-recommended-actions/)

The report had space for much more information than most rows contained. Okta said many fields were blank and the export contained no user credentials. A name and email address could still identify the person responsible for administering a customer’s sign-ins. [Okta · 29 Nov 2023](https://sec.okta.com/articles/october-security-incident-recommended-actions/)

The figure of 134 still described customers whose files the intruder had accessed. The list reached people across that whole support system. Okta said the separate systems for FedRAMP High, DoD IL4 and Auth0 customers were outside that finding. [Okta · 3 Nov 2023](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/) · [Okta · 29 Nov 2023](https://sec.okta.com/articles/october-security-incident-recommended-actions/)

ATT&CK context · [Taking data out · Exfiltration (TA0010)](https://attack.mitre.org/tactics/TA0010/)

## Read alongside

[Sunderland’s precautionary shutdown during WannaCry](https://www.thesubtlety.com/cybercasestudies/cases/sunderland/)

England’s hospitals reported disruption during WannaCry. At Sunderland, the trust had cut its own connections as a precaution.

[GitHub’s investigation of a flaw in code uploads](https://www.thesubtlety.com/cybercasestudies/cases/github-push/)

On GitHub.com, engineers traced every occurrence of an unusual server action to the researchers who reported the flaw.

## Compare decisions

- [Impact assessment →](https://www.thesubtlety.com/cybercasestudies/decisions/impact/)
- [Containment →](https://www.thesubtlety.com/cybercasestudies/decisions/containment/)

## Source notes

- Okta · 3 Nov 2023 · [Unauthorized Access to Okta’s Support Case Management System](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/)

  Investigation Timeline, Oct 17–19. The later query exposed additional downloads and prompted another round of revocations.

- Okta · 29 Nov 2023 · [October Customer Support Security Incident — Update and Recommended Actions](https://sec.okta.com/articles/october-security-incident-recommended-actions/)

  How we discovered this. Compare the size of the recorded download with filtered and unfiltered reconstructions. The opening paragraphs define the affected support system and its exceptions.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
