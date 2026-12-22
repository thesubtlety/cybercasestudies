# Remote access at the British Library

British Library / Workforce access / Corporate IT / 2023 incident

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/british-library/)

The British Library gave suppliers and IT staff a way to work on its systems from elsewhere. They could sign in to a server at the Library and use it to reach machines on the internal network. [British Library · March 2024](https://www.bl.uk/files/v5dwkion/production/99206a2d1e9f07b35712b78f7d75fbb09560c08d.pdf/british-library-cyber-incident-review-8-march-2024.pdf#page=6)

The server went into service in February 2020. That year the Library began asking for a second sign-in check on its cloud services. [British Library · March 2024](https://www.bl.uk/files/v5dwkion/production/99206a2d1e9f07b35712b78f7d75fbb09560c08d.pdf/british-library-cyber-incident-review-8-march-2024.pdf#page=6)

The distinction ran right through a working day. Opening email or a document in the cloud could require an extra check. Signing in to a machine on the Library’s own network fell outside that policy. Firewalls and antivirus software protected the remote access server. [British Library · March 2024](https://www.bl.uk/files/v5dwkion/production/99206a2d1e9f07b35712b78f7d75fbb09560c08d.pdf/british-library-cyber-incident-review-8-march-2024.pdf#page=6)

The Library had weighed the cost and disruption of extending that protection. It recorded the risk and deferred the work until an upgrade. In the meantime it tightened the server’s settings and disabled copying and pasting. [British Library · March 2024](https://www.bl.uk/files/v5dwkion/production/99206a2d1e9f07b35712b78f7d75fbb09560c08d.pdf/british-library-cyber-incident-review-8-march-2024.pdf#page=6)

By late 2022 the Library was relying on more outside providers, in part because of gaps in its own staffing and expertise. Its governance group flagged “the increasing complexity of managing their access.” The Library planned to review supplier access in 2024. [British Library · March 2024](https://www.bl.uk/files/v5dwkion/production/99206a2d1e9f07b35712b78f7d75fbb09560c08d.pdf/british-library-cyber-incident-review-8-march-2024.pdf#page=6)

The attack came in October 2023. The Library later judged that the missing second check likely contributed to the break-in, though it couldn’t establish how the intruders got in. [British Library · March 2024](https://www.bl.uk/files/v5dwkion/production/99206a2d1e9f07b35712b78f7d75fbb09560c08d.pdf/british-library-cyber-incident-review-8-march-2024.pdf#page=6)

In April 2025 the UK Information Commissioner’s Office drew a distinction between the start of the attack and its spread. It attributed the escalation to the absence of a second sign-in check on an administrator’s account. [Information Commissioner’s Office · April 2025](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/04/statement-on-british-library-s-2023-ransomware-attack/)

Background [The British Library cyberattack on Wikipedia](https://en.wikipedia.org/wiki/British_Library_cyberattack)

## Read alongside

[Equifax’s credit dispute portal](https://www.thesubtlety.com/cybercasestudies/cases/equifax/)

Equifax’s network audit identified a weakness that would survive each delay to a replacement system.

[Network exceptions during Google’s BeyondCorp rollout](https://www.thesubtlety.com/cybercasestudies/cases/beyondcorp/)

Google used requests for extra time to find the people who still depended on old network access.

## Compare decisions

- [Risk acceptance and reassessment →](https://www.thesubtlety.com/cybercasestudies/decisions/risk-acceptance/)
- [Access exceptions →](https://www.thesubtlety.com/cybercasestudies/decisions/access-exceptions/)
- [Deferred protection →](https://www.thesubtlety.com/cybercasestudies/decisions/deferred-protection/)

## Source notes

- British Library · March 2024 · [Learning lessons from the cyber-attack](https://www.bl.uk/files/v5dwkion/production/99206a2d1e9f07b35712b78f7d75fbb09560c08d.pdf/british-library-cyber-incident-review-8-march-2024.pdf#page=6)

  Pages 5–6 describe the original scope decision, risk mitigations and limits of the investigation. See also lesson 3 on multifactor authentication.

- Information Commissioner’s Office · April 2025 · [Statement on the British Library’s 2023 ransomware attack](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/04/statement-on-british-library-s-2023-ransomware-attack/)

  The regulator addresses escalation and its decision to close the matter. The Library’s own review sets out the limits of its evidence about entry. If the publisher restricts access, look up ICO, “Statement on British Library’s 2023 ransomware attack”, April 2025.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
