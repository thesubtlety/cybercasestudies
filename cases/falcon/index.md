# CrowdStrike’s Falcon update and rollback

CrowdStrike / Endpoint protection / Security vendor / 2024

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/falcon/)

In July 2024, a company could choose to keep its most important Windows servers two releases behind the latest version of CrowdStrike’s Falcon sensor. Those servers could still receive new instructions about what to detect as soon as CrowdStrike sent them. [CrowdStrike · Review](https://www.crowdstrike.com/en-us/blog/falcon-content-update-preliminary-post-incident-report/)

On July 19, CrowdStrike began getting reports of Windows computers crashing. The affected machines were running Falcon version 7.11 or later. What they had in common was a file CrowdStrike had just sent them. [CrowdStrike · Alert](https://www.crowdstrike.com/wp-content/uploads/2024/07/Tech-Alert-Windows-crashes-related-to-Falcon-Sensor-2024-07-19.pdf) · [CrowdStrike · Review](https://www.crowdstrike.com/en-us/blog/falcon-content-update-preliminary-post-incident-report/)

At 04:09 UTC, CrowdStrike had sent out Channel File 291 with two new sets of detection instructions. One passed CrowdStrike’s automated checks even though it contained an error. When the sensor tried to read it, Windows crashed. [CrowdStrike · Review](https://www.crowdstrike.com/en-us/blog/falcon-content-update-preliminary-post-incident-report/)

CrowdStrike’s engineers had tested the underlying sensor feature under stress in March. They’d since sent out several changes using that feature without incident. In its review, CrowdStrike said those results and its confidence in the automated checks had persuaded the team to release the July update. [CrowdStrike · Review](https://www.crowdstrike.com/en-us/blog/falcon-content-update-preliminary-post-incident-report/)

At 05:27 UTC, CrowdStrike withdrew the update. Computers coming online afterward escaped the faulty update. Customers whose servers had already crashed still had to get them running again. CrowdStrike issued its first alert at 05:30 and added recovery instructions an hour later. [CrowdStrike · Alert](https://www.crowdstrike.com/wp-content/uploads/2024/07/Tech-Alert-Windows-crashes-related-to-Falcon-Sensor-2024-07-19.pdf) · [CrowdStrike · Review](https://www.crowdstrike.com/en-us/blog/falcon-content-update-preliminary-post-incident-report/)

## Ten days later

On July 29, CrowdStrike put the number of Windows sensors online at about 99% of the level before the update. That count typically varied by about 1% from week to week. CrowdStrike added a promise to the “customers still affected” to keep working until their systems were back. [CrowdStrike · Count](https://www.crowdstrike.com/en-us/blog/channel-file-291-rca-available/)

In September, CrowdStrike’s Adam Meyers told a US House subcommittee that the company was sending detection changes to successively larger groups. Engineers could watch the first group for problems before the next one received the change. [US House · Testimony](https://www.govinfo.gov/content/pkg/CHRG-118hhrg60030/pdf/CHRG-118hhrg60030.pdf#page=15)

Background [The CrowdStrike outage on Wikipedia](https://en.wikipedia.org/wiki/2024_CrowdStrike-related_IT_outages)

## Read alongside

[Two supply chain incidents at OpenAI](https://www.thesubtlety.com/cybercasestudies/cases/openai-rollout/)

At OpenAI, the timing of a software rollout mattered for two computers still waiting for a change.

[Restoring Alabama’s servers after the Falcon update](https://www.thesubtlety.com/cybercasestudies/cases/alabama-falcon/)

Alabama’s security team had already chosen to delay upgrades on critical servers and learned which updates that choice covered.

## Compare decisions

- [Security update rollback →](https://www.thesubtlety.com/cybercasestudies/decisions/security-rollback/)

## Source notes

- CrowdStrike · Alert · [Windows crashes related to Falcon Sensor](https://www.crowdstrike.com/wp-content/uploads/2024/07/Tech-Alert-Windows-crashes-related-to-Falcon-Sensor-2024-07-19.pdf)

  Tech alert, July 19, 2024. Summary and Current Action on PDF p. 1. The revision history on pp. 3–4 separates the first alert at 05:30 UTC from the 06:30 recovery guidance.

- CrowdStrike · Review · [Falcon Content Update Preliminary Post Incident Report](https://www.crowdstrike.com/en-us/blog/falcon-content-update-preliminary-post-incident-report/)

  See What Happened? for the 04:09–05:27 UTC window, Sensor Content for the option to defer releases, and What Happened on July 19, 2024? for the error that passed validation. The preceding timeline covers testing in March and the April deployments.

- CrowdStrike · Count · [Channel File 291 Incident RCA is Available](https://www.crowdstrike.com/en-us/blog/channel-file-291-rca-available/)

  August 2024. The paragraph beneath the executive summary link compares the Windows sensors online at 8 p.m. EDT on July 29 with the level before the incident.

- US House · Testimony · [An Outage Strikes: Assessing the Global Impact of CrowdStrike’s Faulty Software Update](https://www.govinfo.gov/content/pkg/CHRG-118hhrg60030/pdf/CHRG-118hhrg60030.pdf#page=15)

  House Homeland Security Committee, September 24, 2024, serial 118–81, printed 2025. Adam Meyers’s prepared statement, printed pp. 11–12, and his explanation of early adopters on pp. 22–23.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
