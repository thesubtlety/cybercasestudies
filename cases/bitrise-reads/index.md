# Bitrise’s investigation of cloud credential use

Bitrise / Software delivery / Incident responders / 2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/bitrise-reads/)

Bitrise builds mobile apps for other companies. Customers leave files there to sign their apps. Bitrise also stores the credentials its own systems need to do that work. [Bitrise · Storage audit](https://bitrise.io/artex-incident-report#s94) · [Bitrise · Cloud secret store](https://bitrise.io/artex-incident-report#impact-read)

A Bitrise engineer began reviewing cloud logs at 16:32 UTC on November 13, 2026. Eighteen minutes in, the engineer noticed an unfamiliar address using one of the company’s access keys. At 16:59 the report reached security. [Bitrise · First alert](https://bitrise.io/artex-incident-report#s44)

That evening, responders saw the intruder reach some of Bitrise’s private code repositories. Bitrise says the speed at which access was spreading led Arpad Kun, the executive responsible for engineering and infrastructure, to order a shutdown. Responders began at 20:26 UTC. By 20:34 the platform was offline. [Bitrise · Shutdown](https://bitrise.io/artex-incident-report#s49)

At 20:46 the team identified another key the intruder was using. Earlier checks had covered keys used in software builds. This one belonged to the web application and handled every upload and download. The team disabled it at 20:54. A later request for files without a key failed. [Bitrise · Storage audit](https://bitrise.io/artex-incident-report#s94)

## The files

The storage log recorded each download. Of 67 files for signing apps that the intruder read with that key, 65 belonged to Bitrise’s test workspaces. The other two came from customer workspaces. One was a provisioning profile. The other was a certificate the intruder lacked the password to open. [Bitrise · Storage audit](https://bitrise.io/artex-incident-report#s94)

Bitrise said it contacted all 15 customers whose workspace files the intruder had read. The other 13 files were diagnostic logs from software builds. [Bitrise · Customer impact](https://bitrise.io/artex-incident-report#impact)

## The credentials

Investigators also needed to know which credentials the intruder had read from the company’s store of secrets. In a test environment, the audit log showed 123 reads. The team traced them to 44 distinct credentials, all for that test environment. [Bitrise · Cloud secret store](https://bitrise.io/artex-incident-report#impact-read)

In one production project, the count looked smaller. A counter showed 46 successful reads. Could they have been repeated visits to a handful of secrets? Logging for individual reads was off. [Bitrise · Cloud secret store](https://bitrise.io/artex-incident-report#impact-read)

The team could narrow the 46 reads to twelve minutes, from 20:16 to 20:28 UTC. Twenty came at 20:27 and nine more in the next minute, after the shutdown had begun. The counter couldn’t name a single secret the intruder had read. [Bitrise · Cloud secret store](https://bitrise.io/artex-incident-report#impact-read)

Bitrise described its decision in the incident report. “We treated every secret we manage as exposed and rotated it.” [Bitrise · Cloud secret store](https://bitrise.io/artex-incident-report#impact-read)

In its account of the cleanup, Bitrise said it had revoked all 919 cloud service-account keys. It also listed a few keys still awaiting replacement. The company said the intruder hadn’t accessed them or that they were in a vault that prevented export. [Bitrise · What we did](https://bitrise.io/artex-incident-report#:~:text=Revoked%20all%20919)

## December 4

On December 4, Bitrise updated its account to explain which key the intruder used to download the signing files. Both customer files had been in the count since the first report. The number of affected customer workspaces stayed the same. [Bitrise · December 4](https://bitrise.io/artex-incident-report#changes)

## Which keys still worked after shutdown?

Reconstructed timeline · 2026 · UTC

Bitrise could count successful reads in one production project minute by minute. Its logs there couldn’t tell investigators which secrets the intruder had read. [Cloud secret store](https://bitrise.io/artex-incident-report#impact-read)

**Nov 13 16:50** · A Bitrise engineer reviewing cloud logs spotted an unfamiliar address using a company key. The security team got the report nine minutes later. [First alert](https://bitrise.io/artex-incident-report#s44)

**20:16** · The first of 46 successful reads appeared in the project’s records. [Cloud secret store](https://bitrise.io/artex-incident-report#impact-read)

**20:26** · Responders had seen the intruder reach private code repositories. They began shutting down Bitrise across all its data centers. [Shutdown](https://bitrise.io/artex-incident-report#s49)

**20:28** · The counter recorded the last nine reads. Twenty more had come the minute before. That put 29 of the 46 reads after shutdown began. [Cloud secret store](https://bitrise.io/artex-incident-report#impact-read)

**20:34** · The platform went offline. The intruder could still use copied keys directly at other providers. [Response timeline](https://bitrise.io/artex-incident-report#:~:text=Last%20successful%20cloud%20API%20call)

**20:46** · Responders identified another storage key the intruder had used. The team had checked keys used to build apps. This one belonged to Bitrise’s web application. [Storage audit](https://bitrise.io/artex-incident-report#s94)

**20:54** · The team disabled the key. While the site was running, every upload and download had depended on it. [Storage audit](https://bitrise.io/artex-incident-report#s94)

**21:57** · Bitrise recorded the last successful cloud request from the intruder’s addresses. [Response timeline](https://bitrise.io/artex-incident-report#:~:text=Last%20successful%20cloud%20API%20call)

**22:08** · The last command the intruder had issued through an internal automation service finished running. [Response timeline](https://bitrise.io/artex-incident-report#:~:text=Last%20successful%20cloud%20API%20call)

**Nov 18 20:24** · A day after Bitrise declared the incident resolved, the intruder returned. Over the next 55 minutes, every attempt to read data failed. [Response timeline](https://bitrise.io/artex-incident-report#:~:text=Last%20successful%20cloud%20API%20call)

## Decisions in this case

### Deciding how far to extend the rotation

The production counter showed 46 reads. One secret read twice would have counted twice. Bitrise included even the cloud service-account keys it had no reason to suspect and required a credential change and a security review before each service could return. [Bitrise · Cloud secret store](https://bitrise.io/artex-incident-report#impact-read) · [Bitrise · What we did](https://bitrise.io/artex-incident-report#:~:text=Revoked%20all%20919)

[Compare with 1Password →](https://www.thesubtlety.com/cybercasestudies/cases/onepassword-release/#decision-secret-rotation) A vault gave responders a list of everything a stolen token could read. They could replace a shared secret once for all the jobs that used it.

### Requiring a second factor for bot accounts

**Before November 13**

A test account set up to check sign-in to Apple’s developer service still belonged to an internal workspace. Its last recorded sign-in had been four years earlier. It could sign in without a second factor. [Bitrise · Root cause](https://bitrise.io/artex-incident-report#:~:text=An%20internal%20test%20bot%20account)

**After the sign-in**

After the intruder signed in with the bot account, Bitrise disabled every bot account on November 13. It later reported reviewing each one and enforcing a second factor across the group. [Bitrise · Root cause](https://bitrise.io/artex-incident-report#:~:text=An%20internal%20test%20bot%20account)

### What kept working after shutdown

Bitrise switched off the platform at 20:34 UTC. A stolen key still worked directly with a cloud service. The last successful call the team recorded from the intruder’s addresses came at 21:57:50. In a separate system, a command finished at 22:08. [Bitrise · Response timeline](https://bitrise.io/artex-incident-report#:~:text=Last%20successful%20cloud%20API%20call)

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

  Version 1.7, December 4, 2026. “Cloud secret store” in the impact table and step 43. The test project recorded individual reads. The production project had a count. See the team’s statement on rotation. The account of the production project dates the 46 reads to 20:16–20:28 UTC. The minute counts at step 43 show twenty successful reads at 20:27 and nine at 20:28.

- Bitrise · December 4 · [Anatomy of an AI-driven attack · What ARTEX looks like in action](https://bitrise.io/artex-incident-report#changes)

  Version 1.7, December 4, 2026. “Changes to this report”, version 1.7, step 46A. The signing files appeared in version 1.0.

- Bitrise · What we did · [Anatomy of an AI-driven attack · What ARTEX looks like in action](https://bitrise.io/artex-incident-report#:~:text=Revoked%20all%20919)

  Version 1.7, “What we did”. The second and third items distinguish revocations, production rotation and the remaining work. The sixth gives the conditions for reopening each service.

- Bitrise · Root cause · [Anatomy of an AI-driven attack · What ARTEX looks like in action](https://bitrise.io/artex-incident-report#:~:text=An%20internal%20test%20bot%20account)

  Version 1.7, “Root cause”. The initial use of the test account is dated November 13 in the opening account. Its previous recorded sign-in was in November 2022.

- Bitrise · Response timeline · [Anatomy of an AI-driven attack · What ARTEX looks like in action](https://bitrise.io/artex-incident-report#:~:text=Last%20successful%20cloud%20API%20call)

  Version 1.7. The timeline immediately before “Root cause” separates the start of shutdown from switch-off, the last successful cloud call and completion of the last command. See also the November 17 and 18 entries for closure and the unsuccessful return.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
