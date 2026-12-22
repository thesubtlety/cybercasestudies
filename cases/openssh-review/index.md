# Which Ubuntu releases needed the OpenSSH fix

Ubuntu / Server security / Distribution maintainer / 2024

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/openssh-review/)

Administrators use OpenSSH to sign in to a server from elsewhere. In July 2024 Ubuntu was still maintaining several generations of the server software, each with a different history of changes. [Luci Stanescu · Ubuntu](https://ubuntu.com/blog/ubuntu-regresshion-security-fix)

Qualys researchers reported a flaw in the OpenSSH server that could let someone run code remotely. When Ubuntu’s security team checked which releases carried the flaw, it found it in 22.04 LTS. The server in 20.04 LTS was unaffected. [Luci Stanescu · Ubuntu](https://ubuntu.com/blog/ubuntu-regresshion-security-fix)

The clue was in the name the researchers chose, regreSSHion. OpenSSH had fixed the problem in 2006. Ubuntu’s security tracker traced its return to an October 2020 change to the way OpenSSH recorded events. [Luci Stanescu · Ubuntu](https://ubuntu.com/blog/ubuntu-regresshion-security-fix) · [Ubuntu security team](https://ubuntu.com/security/CVE-2024-6387)

Ubuntu 20.04 LTS shipped code from before that change. Its server still had the benefit of the old fix. The version in 22.04 LTS included the change that brought the problem back as CVE-2024-6387. [Luci Stanescu · Ubuntu](https://ubuntu.com/blog/ubuntu-regresshion-security-fix) · [Ubuntu security team](https://ubuntu.com/security/CVE-2024-6387)

Canonical went back further than the two releases it had compared. It listed 14.04, 16.04 and 18.04 alongside 20.04 as unaffected. Customers paying for longer support on those older systems could look up their release explicitly rather than infer an answer from its age. [Luci Stanescu · Ubuntu](https://ubuntu.com/blog/ubuntu-regresshion-security-fix)

Two newer releases complicated the decision. Ubuntu’s Luci Stanescu wrote that the researchers suspected a separate Ubuntu change might protect 23.10 and 24.04 LTS. The security tracker narrows the claim for 24.04 to the particular approach Qualys had tried. [Luci Stanescu · Ubuntu](https://ubuntu.com/blog/ubuntu-regresshion-security-fix) · [Ubuntu security team](https://ubuntu.com/security/CVE-2024-6387)

Ubuntu included both releases in the update. On July 1, 2024 it made fixed packages available for 22.04 LTS, 23.10 and 24.04 LTS. The release list tells us who could get the fix that day. It leaves open how many servers had installed it. [Luci Stanescu · Ubuntu](https://ubuntu.com/blog/ubuntu-regresshion-security-fix)

## Read alongside

[Testing Trusted Types on Angular’s documentation site](https://www.thesubtlety.com/cybercasestudies/cases/trusted-types/)

On Angular.io, engineers made a browser test fail if a security rule was broken again.

## Compare decisions

- [Recurring vulnerabilities →](https://www.thesubtlety.com/cybercasestudies/decisions/recurring-vulnerabilities/)

## Source notes

- Luci Stanescu · Ubuntu · [What you need to know about regreSSHion · CVE-2024-6387](https://ubuntu.com/blog/ubuntu-regresshion-security-fix)

  July 3, 2024. The opening paragraphs name the three releases and date the package publication. “Details” traces the earlier fix and explains the qualification for two releases.

- Ubuntu security team · [CVE-2024-6387](https://ubuntu.com/security/CVE-2024-6387)

  See the OpenSSH package status by release and the note by sbeattie on the October 2020 logging change and Ubuntu 24.04 LTS.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
