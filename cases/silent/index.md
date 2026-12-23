# The missing investigation in CISA’s SILENTSHIELD exercise

CISA · SILENTSHIELD / Enterprise / Red team / 2023

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/silent/)

During a 2023 exercise at a federal agency, testers from the Cybersecurity and Infrastructure Security Agency (CISA) could see administrators looking for them. [CISA · 11 Jul 2024](https://www.cisa.gov/sites/default/files/2024-07/csa-cisa-red-team%27s-operations-against-a-fceb-organization-highlights-the-necessity-of-defense-in-depth_0.pdf#page=13)

The administrators were searching machines for files and examining traffic leaving the network. One of them, responsible for a system running Solaris, spent weeks investigating unusual traffic. [CISA · 11 Jul 2024](https://www.cisa.gov/sites/default/files/2024-07/csa-cisa-red-team%27s-operations-against-a-fceb-organization-highlights-the-necessity-of-defense-in-depth_0.pdf#page=13)

When CISA compared accounts with the agency’s own security operations team, it found that the testers knew more about that investigation than the people coordinating the response. The security team had never heard of it. [CISA · 11 Jul 2024](https://www.cisa.gov/sites/default/files/2024-07/csa-cisa-red-team%27s-operations-against-a-fceb-organization-highlights-the-necessity-of-defense-in-depth_0.pdf#page=13)

The agency’s forensic investigators had worked out where CISA first got in. Their incident report made no mention of the Solaris inquiry. [CISA · 11 Jul 2024](https://www.cisa.gov/sites/default/files/2024-07/csa-cisa-red-team%27s-operations-against-a-fceb-organization-highlights-the-necessity-of-defense-in-depth_0.pdf#page=13)

There was a reason that particular omission mattered. The agency knew about breaches on neighboring machines. Seen alongside those breaches, the traffic the administrator was following suggested the activity might have spread. The report, CISA wrote, “did not adequately document the red team’s ability to expand and persist.” [CISA · 11 Jul 2024](https://www.cisa.gov/sites/default/files/2024-07/csa-cisa-red-team%27s-operations-against-a-fceb-organization-highlights-the-necessity-of-defense-in-depth_0.pdf#page=13)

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
