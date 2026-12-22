# The missing investigation in CISA’s SILENTSHIELD exercise

CISA · SILENTSHIELD / Enterprise / Red team / 2023

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/silent/)

In 2023 a federal agency invited the Cybersecurity and Infrastructure Security Agency (CISA) to test its defenses. System administrators could investigate a problem on a machine they knew well. A separate security team had to put events across the agency together. [CISA · 11 Jul 2024](https://www.cisa.gov/sites/default/files/2024-07/csa-cisa-red-team%27s-operations-against-a-fceb-organization-highlights-the-necessity-of-defense-in-depth_0.pdf#page=13)

CISA’s red team noticed that someone was looking for traces of its work. The testers could see system administrators searching for files and examining traffic leaving the network. [CISA · 11 Jul 2024](https://www.cisa.gov/sites/default/files/2024-07/csa-cisa-red-team%27s-operations-against-a-fceb-organization-highlights-the-necessity-of-defense-in-depth_0.pdf#page=13)

One administrator had spent weeks investigating the unusual traffic. The agency’s own security operations team knew nothing about it. [CISA · 11 Jul 2024](https://www.cisa.gov/sites/default/files/2024-07/csa-cisa-red-team%27s-operations-against-a-fceb-organization-highlights-the-necessity-of-defense-in-depth_0.pdf#page=13)

The agency’s forensic investigators put together an incident report. They had identified where CISA first got in. There was no mention of the administrator’s investigation. The report, CISA wrote, “did not adequately document the red team’s ability to expand and persist.” [CISA · 11 Jul 2024](https://www.cisa.gov/sites/default/files/2024-07/csa-cisa-red-team%27s-operations-against-a-fceb-organization-highlights-the-necessity-of-defense-in-depth_0.pdf#page=13)

CISA looked for the Solaris administrator’s work in two places. It was missing from the agency’s incident report and from the account available to the security team. The testers had seen more of that investigation from the computers being examined than the people coordinating the response had seen inside their own agency. [CISA · 11 Jul 2024](https://www.cisa.gov/sites/default/files/2024-07/csa-cisa-red-team%27s-operations-against-a-fceb-organization-highlights-the-necessity-of-defense-in-depth_0.pdf#page=13)

By then the agency knew of breaches on neighboring machines. In CISA’s account, that gave the administrator’s inquiry a different significance. It was evidence that the activity might have spread from one system to another. [CISA · 11 Jul 2024](https://www.cisa.gov/sites/default/files/2024-07/csa-cisa-red-team%27s-operations-against-a-fceb-organization-highlights-the-necessity-of-defense-in-depth_0.pdf#page=13)

When the teams sat down together, CISA kept the names of particular files and machines to itself. It wanted the agency to try finding the activity from its own records. [CISA · 11 Jul 2024](https://www.cisa.gov/sites/default/files/2024-07/csa-cisa-red-team%27s-operations-against-a-fceb-organization-highlights-the-necessity-of-defense-in-depth_0.pdf#page=13)

Each week, administrators, security staff and CISA compared what they could see. Email records showed the message that had let the team in. Alerts from individual computers and records of the accounts involved helped them piece together where it went next. [CISA · 11 Jul 2024](https://www.cisa.gov/sites/default/files/2024-07/csa-cisa-red-team%27s-operations-against-a-fceb-organization-highlights-the-necessity-of-defense-in-depth_0.pdf#page=13)

The agency began picking up activity it had missed. CISA also reported faster responses to familiar behavior, without putting a time on the improvement. [CISA · 11 Jul 2024](https://www.cisa.gov/sites/default/files/2024-07/csa-cisa-red-team%27s-operations-against-a-fceb-organization-highlights-the-necessity-of-defense-in-depth_0.pdf#page=13)

## Read alongside

[GitLab’s Slack security drill](https://www.thesubtlety.com/cybercasestudies/cases/gitlab-drill/)

GitLab’s red team waited more than an hour for a reply. The debrief filled in the other side of that conversation.

[GitHub’s investigation of a flaw in code uploads](https://www.thesubtlety.com/cybercasestudies/cases/github-push/)

GitHub could name one event its servers would record every time someone used the flaw.

## Compare decisions

- [Adversarial assessments →](https://www.thesubtlety.com/cybercasestudies/decisions/adversarial-assessments/)
- [Investigation scope →](https://www.thesubtlety.com/cybercasestudies/decisions/scoping/)

## Source notes

- CISA · 11 Jul 2024 · [SILENTSHIELD assessment of a federal civilian organization (AA24-193A)](https://www.cisa.gov/sites/default/files/2024-07/csa-cisa-red-team%27s-operations-against-a-fceb-organization-highlights-the-necessity-of-defense-in-depth_0.pdf#page=13)

  Printed pp. 12–15, joint review and weekly discussions. See the finding about the separation between IT and security operations and finding 12 on p. 17 for the missing investigation and the significance of adjacent systems. If the publisher restricts access, look up CISA advisory AA24-193A, Operation SILENTSHIELD, July 11, 2024.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
