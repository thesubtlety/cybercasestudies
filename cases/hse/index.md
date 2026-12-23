# Reconnecting Ireland’s health service after ransomware

Health Service Executive, Ireland / Healthcare / Health service IT / 2021

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/hse/)

Ireland’s Health Service Executive provided care at around 4,000 locations, including 54 acute hospitals. Staff depended on more than 70,000 devices to keep track of patients and their care. [PwC for HSE · 2021](https://about.hse.ie/api/v2/download-file/file_based_publications/conti_cyber_attack_on_the_hse_full_report.pdf#page=61)

When the day’s appointment list disappeared at one hospital, the patients themselves held the best surviving record of the schedule. Staff had to wait for them to arrive with their appointment letters. [PwC · Hospital staff accounts](https://about.hse.ie/api/v2/download-file/file_based_publications/conti_cyber_attack_on_the_hse_full_report.pdf#page=26)

On May 14, 2021, Ireland’s Health Service Executive had begun shutting down systems to contain a ransomware attack. At four maternity hospitals, staff switched to paper charts. They had planned for short breaks in access to electronic records, the sort that came with an upgrade. Now, as the days passed, they were caring for patients without their medical histories. [PwC · Hospital staff accounts](https://about.hse.ie/api/v2/download-file/file_based_publications/conti_cyber_attack_on_the_hse_full_report.pdf#page=26)

Some cancer patients were midway through radiotherapy. With treatment plans out of reach, clinicians needed new scans to continue safely. At some hospitals they could send a patient next door to a private facility. [PwC · Hospital staff accounts](https://about.hse.ie/api/v2/download-file/file_based_publications/conti_cyber_attack_on_the_hse_full_report.pdf#page=26)

Even finding someone who could answer a question took work. The independent review describes staff conducting business over mobile phones and ordinary telephone lines, sending faxes and meeting face to face. Recovery across the health service would take more than four months. [PwC for HSE · 2021](https://about.hse.ie/api/v2/download-file/file_based_publications/conti_cyber_attack_on_the_hse_full_report.pdf#page=61)

Meanwhile, one system had already gone back on the network while the teams restoring it were still writing the rules for reconnection. Minutes from May 19 record the return of a potentially compromised system. The independent review found it was back “before it was confirmed as clean” and before responders had authorized its return. [PwC for HSE · 2021](https://about.hse.ie/api/v2/download-file/file_based_publications/conti_cyber_attack_on_the_hse_full_report.pdf#page=61)

On May 24, the health service and its incident response provider issued the requirements. There were two decisions to make. One concerned an individual system. The other concerned reconnecting an entire hospital or community health organization to the national network. [PwC for HSE · 2021](https://about.hse.ie/api/v2/download-file/file_based_publications/conti_cyber_attack_on_the_hse_full_report.pdf#page=61) · [PwC · Recovery timeline](https://about.hse.ie/api/v2/download-file/file_based_publications/conti_cyber_attack_on_the_hse_full_report.pdf#page=37)

Two months into recovery, the health service could give two answers to the question of how much was back. It had decrypted 94% of its servers. In acute care, 85% of applications were fully restored. [PwC for HSE · 2021](https://about.hse.ie/api/v2/download-file/file_based_publications/conti_cyber_attack_on_the_hse_full_report.pdf#page=61) · [PwC · Recovery timeline](https://about.hse.ie/api/v2/download-file/file_based_publications/conti_cyber_attack_on_the_hse_full_report.pdf#page=37)

A month later every server had been decrypted. A clinician looking for a particular application could still be waiting. The figure for acute care applications stood at 95%. [PwC for HSE · 2021](https://about.hse.ie/api/v2/download-file/file_based_publications/conti_cyber_attack_on_the_hse_full_report.pdf#page=61) · [PwC · Recovery timeline](https://about.hse.ie/api/v2/download-file/file_based_publications/conti_cyber_attack_on_the_hse_full_report.pdf#page=37)

Background [The HSE ransomware attack on Wikipedia](https://en.wikipedia.org/wiki/Health_Service_Executive_ransomware_attack)

## Read alongside

[Keeping Norsk Hydro’s aluminum plants running](https://www.thesubtlety.com/cybercasestudies/cases/hydro/)

Hydro’s first update described which plants could still make aluminum when staff took over work by hand.

[Restoring Heroku’s connection to GitHub](https://www.thesubtlety.com/cybercasestudies/cases/heroku/)

Heroku could reopen its service and leave each customer to decide when to reconnect.

## Compare decisions

- [Operating during isolation →](https://www.thesubtlety.com/cybercasestudies/decisions/business-operations/)
- [Reconnection →](https://www.thesubtlety.com/cybercasestudies/decisions/reconnection/)

## Source notes

- PwC for HSE · 2021 · [Independent post-incident review of the HSE ransomware attack](https://about.hse.ie/api/v2/download-file/file_based_publications/conti_cyber_attack_on_the_hse_full_report.pdf#page=61)

  Printed page 56 (PDF page 61), findings FA1.KF34–35 and notes 141–144. The review cites May 19 meeting minutes and the May 23–26 recovery plans. Figure 9 tracks the recovery. The executive summary on PDF page 6 describes the scale of the service and how staff communicated.

- PwC · Hospital staff accounts · [Independent post-incident review of the HSE ransomware attack](https://about.hse.ie/api/v2/download-file/file_based_publications/conti_cyber_attack_on_the_hse_full_report.pdf#page=26)

  PDF page 26, impact examples on appointment letters and access to radiotherapy plans. See also page 35, the May 14 incident call at 10:00.

- PwC · Recovery timeline · [Independent post-incident review of the HSE ransomware attack](https://about.hse.ie/api/v2/download-file/file_based_publications/conti_cyber_attack_on_the_hse_full_report.pdf#page=37)

  PDF page 37, May 24 release of the recovery requirements and Figure 9, progress at one, two and three months.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
