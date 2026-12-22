# Bitrise’s investigation of cloud credential use

Bitrise / Software delivery / Incident responders / 2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/bitrise-reads/)

Bitrise builds mobile apps for other companies. Customers entrust it with files used to sign their apps, and Bitrise keeps credentials for its own services. The records available for the two kinds of access differed. [Bitrise · Storage audit](https://bitrise.io/artex-incident-report#s94) · [Bitrise · Cloud secret store](https://bitrise.io/artex-incident-report#impact-read)

On November 13, 2026, a Bitrise engineer reviewing cloud logs noticed an unfamiliar address using one of the company’s access keys. It was 16:50 UTC. Nine minutes later the report reached the security team. [Bitrise · First alert](https://bitrise.io/artex-incident-report#s44)

That evening, responders saw the intruder reach some of Bitrise’s private code repositories. At 20:26 UTC they began shutting down the platform customers used to build their apps. [Bitrise · Shutdown](https://bitrise.io/artex-incident-report#s49)

Twenty minutes later the team identified another key the intruder was using. Earlier checks had covered keys used in software builds. This one belonged to the web application and handled every upload and download. With the platform offline, the team disabled it at 20:54. A later request for files without a key failed. [Bitrise · Storage audit](https://bitrise.io/artex-incident-report#s94)

## The files

The storage log recorded each download. Of 67 files for signing apps that the intruder read with that key, 65 belonged to Bitrise’s test workspaces. The other two came from customer workspaces. One was a provisioning profile. The other was a certificate the intruder lacked the password to open. [Bitrise · Storage audit](https://bitrise.io/artex-incident-report#s94)

Bitrise said it contacted all 15 customers whose workspace files the intruder had read. The other 13 files were diagnostic logs from software builds. [Bitrise · Customer impact](https://bitrise.io/artex-incident-report#impact)

## The credentials

Investigators also needed to know which credentials the intruder had read from the company’s store of secrets. In a test environment, the audit log showed 123 reads. The team traced them to 44 distinct credentials, all for that test environment. [Bitrise · Cloud secret store](https://bitrise.io/artex-incident-report#impact-read)

In one production project, a counter showed 46 successful reads. Logging for individual reads was off. The counter couldn’t tell the team which secrets the intruder had seen or how many were distinct. [Bitrise · Cloud secret store](https://bitrise.io/artex-incident-report#impact-read)

The monitoring data narrowed those 46 reads to twelve minutes, from 20:16 to 20:28 UTC. That put the last reads two minutes after the shutdown began. Even with such precise times the team couldn’t tie a particular read to the later use of a credential. [Bitrise · Cloud secret store](https://bitrise.io/artex-incident-report#impact-read)

Bitrise described its decision in the incident report. “We treated every secret we manage as exposed and rotated it.” [Bitrise · Cloud secret store](https://bitrise.io/artex-incident-report#impact-read)

## December 4

On December 4, Bitrise updated its account to explain which key the intruder used to download the signing files. Both customer files had been in the count since the first report. The number of affected customer workspaces stayed the same. [Bitrise · December 4](https://bitrise.io/artex-incident-report#changes)

## Read alongside

[Grafana’s repository review after the TanStack incident](https://www.thesubtlety.com/cybercasestudies/cases/grafana-freeze/)

Grafana’s team kept some repositories frozen while others reopened for software releases.

[MapRoulette’s review of exposed user data](https://www.thesubtlety.com/cybercasestudies/cases/maproulette/)

MapRoulette’s maintainer revoked credentials across the service before reviewing the 29 days of logs he had left.

## Compare decisions

- [Log retention →](https://www.thesubtlety.com/cybercasestudies/decisions/log-retention/)

## Source notes

- Bitrise · First alert · [Anatomy of an AI-driven attack · What ARTEX looks like in action](https://bitrise.io/artex-incident-report#s44)

  Version 1.7, December 4, 2026. Step 35 and the correction in version 1.7. The log review began at 16:32 UTC. The engineer identified suspicious activity at 16:50.

- Bitrise · Shutdown · [Anatomy of an AI-driven attack · What ARTEX looks like in action](https://bitrise.io/artex-incident-report#s49)

  Version 1.7, December 4, 2026. Step 44A. The responders’ record gives the trigger and the corrected time of the shutdown, 20:26 UTC.

- Bitrise · Storage audit · [Anatomy of an AI-driven attack · What ARTEX looks like in action](https://bitrise.io/artex-incident-report#s94)

  Version 1.7, December 4, 2026. Step 46A. The time responders linked the key to the intruder comes from their incident record. The storage audit covers downloads and requests for file lists.

- Bitrise · Customer impact · [Anatomy of an AI-driven attack · What ARTEX looks like in action](https://bitrise.io/artex-incident-report#impact)

  Version 1.7, December 4, 2026. Opening summary and impact table, “Files in 15 customer workspaces”. The contact list is a separate exposure.

- Bitrise · Cloud secret store · [Anatomy of an AI-driven attack · What ARTEX looks like in action](https://bitrise.io/artex-incident-report#impact-read)

  Version 1.7, December 4, 2026. “Cloud secret store” in the impact table and step 43. The test project recorded individual reads. The production project had a count. See the team’s statement on rotation. The account of the production project dates the 46 reads to 20:16–20:28 UTC.

- Bitrise · December 4 · [Anatomy of an AI-driven attack · What ARTEX looks like in action](https://bitrise.io/artex-incident-report#changes)

  Version 1.7, December 4, 2026. “Changes to this report”, version 1.7, step 46A. The signing files appeared in version 1.0.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
