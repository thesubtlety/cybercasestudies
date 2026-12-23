# Restoring shortcuts deleted by Microsoft Defender

Microsoft Defender / Endpoint protection / Administrators and vendor / 2023

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/defender-links/)

On January 13, 2023, a Windows administrator heard from users who had restarted their computers and lost the shortcuts to Chrome, Firefox and Outlook. The administrator had seen it happen on their own computer too, according to BleepingComputer. [BleepingComputer · Reports](https://www.bleepingcomputer.com/news/microsoft/buggy-microsoft-defender-asr-rule-deletes-windows-app-shortcuts/)

The applications could still be on the machines. Each shortcut on the taskbar or Start menu was a separate file that Windows used to find the program. [Microsoft · Follow-up](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/recovering-from-attack-surface-reduction-rule-shortcut-deletions/3716011)

A second administrator quoted by BleepingComputer had made a trade while waiting for a fix. They set a Microsoft Defender rule to “Audit mode instead of Block.” A macro in an Office document could now do things the rule would normally prevent. Defender would record the activity and let it go ahead. [BleepingComputer · Reports](https://www.bleepingcomputer.com/news/microsoft/buggy-microsoft-defender-asr-rule-deletes-windows-app-shortcuts/)

Microsoft said it had reversed the rule change and warned customers it could take hours to reach them. In the meantime it recommended the same temporary switch to auditing. [BleepingComputer · Reports](https://www.bleepingcomputer.com/news/microsoft/buggy-microsoft-defender-asr-rule-deletes-windows-app-shortcuts/)

Microsoft’s follow-up narrowed the affected group. A computer had to have the rule set to block and one of four faulty sets of detection instructions. Defender had mistaken shortcut files for threats and deleted them. [Microsoft · Follow-up](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/recovering-from-attack-surface-reduction-rule-shortcut-deletions/3716011)

With the corrected update in hand, administrators who had switched to auditing could turn blocking back on. Someone who looked for Outlook in the Start menu could still come up empty. “The security intelligence build does not restore deleted shortcuts,” Microsoft’s Scott Woodgate wrote. [Microsoft · Follow-up](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/recovering-from-attack-surface-reduction-rule-shortcut-deletions/3716011)

Microsoft supplied a recovery tool that could recreate links for a selection of applications. A machine configured to take antivirus updates automatically could get the correction on its own and still need that second repair. [Microsoft · Follow-up](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/recovering-from-attack-surface-reduction-rule-shortcut-deletions/3716011)

## Read alongside

[Which Ubuntu releases needed the OpenSSH fix](https://www.thesubtlety.com/cybercasestudies/cases/openssh-review/)

Ubuntu went back through years of releases to explain why an older version escaped a flaw.

[Cloudflare’s firewall outage and restart](https://www.thesubtlety.com/cybercasestudies/cases/firewall-return/)

Cloudflare tested its rollback in one city while the web firewall was still off elsewhere.

## Compare decisions

- [Security update rollback →](https://www.thesubtlety.com/cybercasestudies/decisions/security-rollback/)

## Source notes

- BleepingComputer · Reports · [Buggy Microsoft Defender ASR rule deletes Windows app shortcuts](https://www.bleepingcomputer.com/news/microsoft/buggy-microsoft-defender-asr-rule-deletes-windows-app-shortcuts/)

  Sergiu Gatlan, January 13, 2023. See the two Windows administrator accounts and the Microsoft 365 Status and admin center notices for MO497128. Both administrators are quoted through the reporter.

- Microsoft · Follow-up · [Recovering from Attack Surface Reduction rule shortcut deletions](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/recovering-from-attack-surface-reduction-rule-shortcut-deletions/3716011)

  Scott Woodgate, Microsoft Defender Blog, January 14, updated January 23, 2023. See the opening scope, The updated security intelligence build and To recover deleted start menu and taskbar shortcuts. The correction starts with build 1.381.2164.0. If Community Hub restricts access, search for Scott Woodgate’s January 2023 post on shortcut deletions in the Microsoft Defender Blog.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
