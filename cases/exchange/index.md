# Ending unauthorized access to Exchange Online mail

Microsoft Exchange Online / Identity / Review board / 2023

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/exchange/)

For someone reading mail on the web, signing in once can cover many visits to the inbox. Microsoft’s mail service accepts a digital pass called a token and can renew it so the reader can keep working. [Microsoft Security · 14 Jul 2023](https://www.microsoft.com/en-us/security/blog/2023/07/14/analysis-of-storm-0558-techniques-for-unauthorized-email-access/)

On June 24, 2023, Microsoft invalidated a stolen sign-in key. Almost immediately, the group it had been tracking began sending phishing messages to get back into the same mailboxes. Why go to the trouble of getting in a second time? The Cyber Safety Review Board said Microsoft took the change in tactics as evidence the group had lost access. [Cyber Safety Review Board · 2024](https://www.cisa.gov/sites/default/files/2025-03/CSRBReviewOfTheSummer2023MEOIntrusion508.pdf#page=8)

The group’s behavior gave Microsoft one way to judge whether the intervention had worked. The mail service gave the engineers another. Would it still take a token issued under the stolen key, and would it give the holder a fresh one? [Microsoft Security · 14 Jul 2023](https://www.microsoft.com/en-us/security/blog/2023/07/14/analysis-of-storm-0558-techniques-for-unauthorized-email-access/)

On June 26, Outlook on the web stopped renewing the affected tokens. A token could still have time left on it when its holder came back to the inbox. [Microsoft Security · 14 Jul 2023](https://www.microsoft.com/en-us/security/blog/2023/07/14/analysis-of-storm-0558-techniques-for-unauthorized-email-access/)

On June 27 Microsoft blocked tokens signed with that key in the web version of Outlook for enterprise mail. On June 29 it finished replacing the key. On July 3 it blocked use of the key for affected consumer accounts so that previously issued tokens would stop working there too. [Microsoft Security · 14 Jul 2023](https://www.microsoft.com/en-us/security/blog/2023/07/14/analysis-of-storm-0558-techniques-for-unauthorized-email-access/)

In September, Microsoft suggested the key might have escaped in a file saved during a software crash. In March 2024 the investigators added a correction. They wrote that “we have not found a crash dump containing the impacted key material.” How the group got the key remained open. [Microsoft Security Response Center · 6 Sep 2023, updated 12 Mar 2024](https://www.microsoft.com/en-us/msrc/blog/2023/09/results-of-major-technical-investigations-for-storm-0558-key-acquisition) · [Cyber Safety Review Board · 2024](https://www.cisa.gov/sites/default/files/2025-03/CSRBReviewOfTheSummer2023MEOIntrusion508.pdf#page=8)

## Decisions in this case

### Which checks the shared software performed

**In 2022**

Microsoft’s mail developers thought the shared software checked whether a credential was valid for the service accepting it. The software checked the signature. The application still had to check where the credential belonged. [Microsoft Security Response Center · 6 Sep 2023, updated 12 Mar 2024](https://www.microsoft.com/en-us/msrc/blog/2023/09/results-of-major-technical-investigations-for-storm-0558-key-acquisition)

**After the incident**

Microsoft said it added the missing check to the shared software and updated the mail system to use it. That answered why the mail system had accepted the credential. How the signing key left Microsoft remained unresolved. [Microsoft Security Response Center · 6 Sep 2023, updated 12 Mar 2024](https://www.microsoft.com/en-us/msrc/blog/2023/09/results-of-major-technical-investigations-for-storm-0558-key-acquisition)

## Read alongside

[CISA’s detection exercise at a critical infrastructure operator](https://www.thesubtlety.com/cybercasestudies/cases/cisa/)

CISA’s operators could name six management servers they temporarily lost access to during a domain block.

## Compare decisions

- [Containment →](https://www.thesubtlety.com/cybercasestudies/decisions/containment/)

## Source notes

- Cyber Safety Review Board · 2024 · [Review of the Summer 2023 Microsoft Exchange Online Intrusion](https://www.cisa.gov/sites/default/files/2025-03/CSRBReviewOfTheSummer2023MEOIntrusion508.pdf#page=8)

  Section 1.2.1, June 24 entry and notes 42–44 on Microsoft’s interpretation of renewed attempts. Section 1.2.3 discusses the origin of the key. If the publisher restricts access, look up Cyber Safety Review Board, Review of the Summer 2023 Microsoft Exchange Online Intrusion, section 1.2.1.

- Microsoft Security · 14 Jul 2023 · [Analysis of Storm-0558 techniques for unauthorized email access](https://www.microsoft.com/en-us/security/blog/2023/07/14/analysis-of-storm-0558-techniques-for-unauthorized-email-access/)

  Mitigation timeline, June 26, June 27, June 29 and July 3. Microsoft distinguishes enterprise mail, key replacement and previously issued consumer tokens.

- Microsoft Security Response Center · 6 Sep 2023, updated 12 Mar 2024 · [Results of Major Technical Investigations for Storm-0558 Key Acquisition](https://www.microsoft.com/en-us/msrc/blog/2023/09/results-of-major-technical-investigations-for-storm-0558-key-acquisition)

  Start with the dated correction at the top. It qualifies the account below it and explains what changed in Microsoft’s assessment. See also the account of the mail system’s 2022 change and the library update under remediation.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
