# Which Ubuntu releases needed the OpenSSH fix

Ubuntu / Server security / Distribution maintainer / 2024

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/openssh-review/)

When Qualys reported a flaw in the OpenSSH server in July 2024, Ubuntu was maintaining several generations of the software that administrators used to sign in to remote machines. [Luci Stanescu · Ubuntu](https://ubuntu.com/blog/ubuntu-regresshion-security-fix)

The flaw could let someone run code remotely. Ubuntu’s security team listed 22.04 LTS as affected. Someone who had yet to upgrade from 20.04 LTS could look up the same advisory and find their older system in the clear. [Luci Stanescu · Ubuntu](https://ubuntu.com/blog/ubuntu-regresshion-security-fix)

Qualys called the flaw regreSSHion. OpenSSH had fixed it once already, in 2006. Ubuntu’s security tracker traced its return to an October 2020 change in the way the software recorded events. [Luci Stanescu · Ubuntu](https://ubuntu.com/blog/ubuntu-regresshion-security-fix) · [Ubuntu security team](https://ubuntu.com/security/CVE-2024-6387)

Ubuntu 20.04 LTS shipped code from before that change. Its server still had the benefit of the old fix. The version in 22.04 LTS included the change that brought the problem back as CVE-2024-6387. [Luci Stanescu · Ubuntu](https://ubuntu.com/blog/ubuntu-regresshion-security-fix) · [Ubuntu security team](https://ubuntu.com/security/CVE-2024-6387)

Canonical went back further than the two releases it had compared. It listed 14.04, 16.04 and 18.04 alongside 20.04 as unaffected. Customers paying for longer support on those older systems could look up their release explicitly rather than infer an answer from its age. [Luci Stanescu · Ubuntu](https://ubuntu.com/blog/ubuntu-regresshion-security-fix)

For two newer releases the team had a different sort of evidence. According to Ubuntu’s Luci Stanescu, Qualys suspected that a separate Ubuntu change might protect 23.10 and 24.04 LTS. The security tracker limited the finding for 24.04 to the particular approach Qualys had tried. [Luci Stanescu · Ubuntu](https://ubuntu.com/blog/ubuntu-regresshion-security-fix) · [Ubuntu security team](https://ubuntu.com/security/CVE-2024-6387)

Canonical shipped a fix for both of those releases alongside 22.04 LTS on July 1. Administrators could install the update while the broader question about protection on the newer releases was still open. The announcement gives no count of installations. [Luci Stanescu · Ubuntu](https://ubuntu.com/blog/ubuntu-regresshion-security-fix)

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
