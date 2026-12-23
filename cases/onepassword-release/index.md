# 1Password’s November 2026 production breach

1Password / Software releases / Incident responders / 2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/onepassword-release/)

In early November 2026, someone claiming to be a recruiter contacted a 1Password developer on LinkedIn. A large European financial technology company was hiring a backend developer, the recruiter said. The interview would include a live coding exercise. [1Password · The interview](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-0)

On November 14, the developer downloaded the project and completed the exercise on a personal computer. The recruiter was an impostor. The project included malicious code. [1Password · The interview](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-0)

Investigators believe the intruder reached a Linux computer issued by 1Password over an existing remote connection from the personal machine. The connection used a service called SSH. Company policy prohibited incoming connections like that one. The work computer accepted it. [1Password · The interview](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-0) · [1Password · Device policy](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=Inbound%20remote%20access%20blocked)

The Linux computer could reach sensitive company resources even though it lacked some of the required security software. On it, the intruder found the token the developer used to work with 1Password’s code on GitHub. [1Password · The interview](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-0) · [1Password · Device policy](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=Inbound%20remote%20access%20blocked)

Investigators traced the first recorded use of that token to November 17 at 20:35 UTC. Eight minutes later, the intruder began copying 1Password’s private code repositories. [1Password · Timeline](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=First%20use%20of%20the%20stolen%20token)

## From code review to release

Earlier that year, 1Password had finished moving its code from its own GitLab servers to GitHub. Before a developer could merge a change into the main version, a second person had to approve it. “The trust boundary was the merge itself,” 1Password wrote. [1Password · Migration](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=Our%20deployment%20workflows%20were%20adapted%20for%20GitHub)

Shipping the software was a separate operation. Teams had different ways of doing it. A release tag, a label attached to a particular version, told the deployment system which code to ship. The system took the label as evidence that the version had passed review. [1Password · Migration](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=Our%20deployment%20workflows%20were%20adapted%20for%20GitHub)

On November 19, 1Password’s automation accepted a version marked for release that nobody had reviewed. The first deployment failed. The intruder downloaded the job’s logs and sent a correction 30 seconds later. [1Password · Releases](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-6) · [1Password · Timeline](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=First%20use%20of%20the%20stolen%20token)

At 13:46:49 UTC the next build went live on 1Password’s servers, just over 41 hours after the first recorded use of the developer’s token. [1Password · Releases](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-6) · [1Password · Timeline](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=First%20use%20of%20the%20stolen%20token)

One second later the service began writing copies of database records to storage. At 13:53 the intruder started downloading the files through 1Password’s content delivery network. Meanwhile, the intruder kept revising the software to improve the export. In 21 minutes, five changes produced three successful deployments. [1Password · Timeline](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=First%20use%20of%20the%20stolen%20token) · [1Password · Releases](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-6) · [1Password · Downloads](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-7)

1Password began investigating signs of unauthorized access to an employee’s GitHub account that day. Its public account gives no time for the start of the investigation and doesn’t identify the first warning. [1Password · First notice](https://1password.com/blog/update-on-nov-2026-security-incident#:~:text=1Password%20began%20investigating%20indications) · [1Password · Timeline](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=First%20use%20of%20the%20stolen%20token)

## The rollback at 14:11 UTC

At 14:11, responders rolled back the service. In all, 24 minutes had passed since the first malicious version went live. 1Password attributed four of those minutes to the time it took for changes to spread across its content delivery network. [1Password · Timeline](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=First%20use%20of%20the%20stolen%20token)

The rollback put the old version back. Responders also suspended the system that delivered new versions to production. Six minutes later, at 14:17, the intruder tried to ship another release. “The workflow ran successfully, but because of the suspension, it had no impact on production,” 1Password wrote. [1Password · Timeline](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=First%20use%20of%20the%20stolen%20token) · [1Password · Rollback](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-8)

The intruder also tried to change the same service from a different code repository. That request ran into a rule that was already in place. Each service had its own space on the servers, and the system rejected a change coming from a repository responsible for a different service. [1Password · Rollback](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-8) · [1Password · Service isolation](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=Service%20isolation)

At 14:23 the intruder was still downloading logs containing credentials from other jobs. As responders revoked access, the intruder switched from the developer’s token to credentials belonging to applications. In less than two minutes, the intruder tried eleven times to reactivate one suspended application. [1Password · Timeline](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=First%20use%20of%20the%20stolen%20token) · [1Password · Rollback](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-8)

Responders disabled the developer’s account and revoked the stolen token. The activity under other identities left them with a much longer list to draw up. What could each automated job have handed over? [1Password · Account access](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=Malicious%20service%20rolled%20back%20and%20credentials%20rotated) · [1Password · Credential review](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=Secrets%20delivered%20by%201Password)

Many of those jobs fetched secrets from a vault set aside for the job in 1Password’s own product. That gave responders a way to decide what to replace. They could list everything an exposed token could retrieve and treat the whole set as exposed. [1Password · Account access](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=Malicious%20service%20rolled%20back%20and%20credentials%20rotated) · [1Password · Credential review](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=Secrets%20delivered%20by%201Password)

## The customer notices

On November 25, 1Password told customers they could leave their account settings alone. It asked them to watch for invitations and account recovery messages they hadn’t requested. [1Password · Customer advice](https://1password.com/blog/update-on-nov-2026-security-incident#:~:text=You%20do%20not%20need%20to%20update%20anything)

On November 26 investigators recorded the last attempt they saw to regain access. By December 1, 1Password said it had finished notifying affected customers. [1Password · Account access](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=Malicious%20service%20rolled%20back%20and%20credentials%20rotated) · [1Password · Notifications](https://1password.com/blog/update-on-nov-2026-security-incident#:~:text=We%20have%20completed%20notifying%20all%20customers)

The altered code ran in a single service on 1Password’s servers. It left customers’ apps and browser extensions unchanged. [1Password · Account records](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=The%20data%20came%20from%20our%20U.S.%20environment)

The intruder had copied account records for some users in 1Password’s U.S. environment. These included names, email addresses, account permissions and tokens from some invitation and recovery emails. The download also contained records linking files to vault items. When investigators checked the logs, they found no evidence that the intruder had accessed or downloaded customers’ vault data. [1Password · Account records](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=The%20data%20came%20from%20our%20U.S.%20environment) · [1Password · Vault data](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=We%20reviewed%20our%20access%20logs)

On December 17, 1Password described changes at both ends of the incident. Company devices now blocked incoming remote connections. Linux computers needed the full set of security tools to reach sensitive resources. [1Password · Release approval](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=Release%20tag%20names%20are%20also%20now%20reserved) · [1Password · Device policy](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=Inbound%20remote%20access%20blocked)

In the main GitHub organization, a developer could still request a release. Only approved automation could create the tag, and it had to check the review history of the code it was about to label. [1Password · Release approval](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=Release%20tag%20names%20are%20also%20now%20reserved) · [1Password · Device policy](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=Inbound%20remote%20access%20blocked)

The system also began issuing a fresh publishing credential for each build that qualified. A job that built one repository’s software could use that credential to publish only that repository’s images. [1Password · Publishing credentials](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=Publishing%20credentials%20are%20now%20issued)

## What the rollback stopped

Reconstructed timeline · 2026 · UTC

1Password began investigating on November 19. Its reports give no time for the first warning. The 24 minutes measure how long the altered service ran in production. [First notice](https://1password.com/blog/update-on-nov-2026-security-incident#:~:text=1Password%20began%20investigating%20indications) · [Timeline](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=First%20use%20of%20the%20stolen%20token)

**Nov 14** · A developer ran a fake interview exercise on a personal computer. Investigators believe the intruder used an existing connection to reach the work computer. [The interview](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-0)

**Nov 17 20:35** · Investigators traced the first use of the stolen GitHub token to 20:35. The intruder began copying code eight minutes later. [Timeline](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=First%20use%20of%20the%20stolen%20token)

**Nov 19 13:46** · The altered service went live. One second later it began copying account records. [Timeline](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=First%20use%20of%20the%20stolen%20token)

**13:53** · The intruder began downloading the copies. [Timeline](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=First%20use%20of%20the%20stolen%20token)

**14:11** · 1Password rolled back the service and paused new deployments. [Timeline](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=First%20use%20of%20the%20stolen%20token) · [Rollback](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-8)

**14:17** · The intruder’s next release job succeeded. The pause kept it out of production. [Timeline](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=First%20use%20of%20the%20stolen%20token) · [Rollback](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-8)

**14:23** · The intruder was still downloading logs containing credentials. [Timeline](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=First%20use%20of%20the%20stolen%20token)

**15:09** · The intruder tried to deploy the same service from a different repository. An existing rule blocked the change. [Timeline](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=First%20use%20of%20the%20stolen%20token) · [Service isolation](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=Service%20isolation)

**15:41** · In under two minutes the intruder tried eleven times to reactivate a suspended application. [Timeline](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=First%20use%20of%20the%20stolen%20token) · [Rollback](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-8)

**Nov 26** · 1Password recorded the last attempt it saw to regain access. [Account access](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=Malicious%20service%20rolled%20back%20and%20credentials%20rotated)

## Decisions in this case

### Enforcing the remote access policy

**At the time**

1Password already prohibited incoming remote connections to work computers. Investigators believe an existing connection from a personal computer let the intruder reach the developer’s work machine. [1Password · The interview](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-0) · [1Password · Device policy](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=Inbound%20remote%20access%20blocked)

**By December 17**

1Password reported that company devices now blocked incoming remote connections automatically. [1Password · Device policy](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=Inbound%20remote%20access%20blocked)

### A flagged key that stayed active

1Password’s scanner had found an AWS key in the code. The company doesn’t say why the key went unchanged. When the intruder tried it on November 19, the key could only list filenames in one storage bucket outside production. Responders broadened their search to include passwords and other secrets without a recognizable format. [1Password · Scanning](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=The%20first%20AWS%20access%20token%20was%20detected) · [1Password · Key permissions](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=The%20key%20could%20only%20list%20file%20names)

### Choosing which secrets to replace

For jobs that used a dedicated vault, responders treated every secret the token could reach as exposed. Revoking the token cut off future access. Replacing the secrets was a separate job. Engineers could change each secret once in the vault, however many repositories relied on it. [1Password · Credential review](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=Secrets%20delivered%20by%201Password)

[Compare with Bitrise →](https://www.thesubtlety.com/cybercasestudies/cases/bitrise-reads/#decision-rotation-scope) A production counter showed 46 reads in twelve minutes. It couldn’t name a single secret.

### Restricting changes to shared build files

A team could review every line of a change and still ship something it hadn’t reviewed. A build might reuse files left by an earlier job. After the incident, only reviewed code from the repository that owned a shared cache or base image could update it. [1Password · Build inputs](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=Shared%20build%20caches%20and%20the%20base%20images)

### Lengthening the recovery codes

**At the time**

A stolen link alone couldn’t complete an account recovery. For customers asked to confirm by email, the second check was a six-digit code. [1Password · Customer advice](https://1password.com/blog/update-on-nov-2026-security-incident#:~:text=You%20do%20not%20need%20to%20update%20anything)

**By November 25**

1Password had lengthened those codes to ten characters, a mix of letters and numbers. It described this as a precaution. Investigators found no evidence that anyone had tried to guess a code. [1Password · Customer advice](https://1password.com/blog/update-on-nov-2026-security-incident#:~:text=You%20do%20not%20need%20to%20update%20anything) · [1Password · Verification tokens](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=The%20token%20itself%20does%20not%20give%20access)

## Read alongside

[The unexpected Okta administrator report at 1Password](https://www.thesubtlety.com/cybercasestudies/cases/onepassword/)

In 2023 an unexpected email led 1Password to an administrator session. A second attempt to use the connection helped the team check its response.

[Grafana’s repository review after the TanStack incident](https://www.thesubtlety.com/cybercasestudies/cases/grafana-freeze/)

Grafana also stopped deployments. Before work could resume, each repository needed a review and a change to the credentials it used.

## Compare decisions

- [Inherited settings →](https://www.thesubtlety.com/cybercasestudies/decisions/inherited-settings/)
- [Combined exposures →](https://www.thesubtlety.com/cybercasestudies/decisions/combined-exposures/)
- [Attack path interruption →](https://www.thesubtlety.com/cybercasestudies/decisions/attack-path-interruption/)
- [Containment →](https://www.thesubtlety.com/cybercasestudies/decisions/containment/)

## Source notes

- 1Password · The interview · [Technical analysis of the November 2026 security incident](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-0)

  Stage zero. The LinkedIn approach, the November 14 coding exercise and the two devices. The remote connection is the investigators’ reconstruction.

- 1Password · Device policy · [November 2026 security incident: Root cause and remediation](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=Inbound%20remote%20access%20blocked)

  Under “What we learned” and “What we changed”, the existing remote access policy, the partially managed Linux computer and the subsequent controls.

- 1Password · Timeline · [Technical analysis of the November 2026 security incident](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=First%20use%20of%20the%20stolen%20token)

  The November 17 and 19 timeline gives UTC times for first use, the first copies, deployment, downloads and rollback. The 14:11 entry attributes four minutes to the content delivery network. The timeline also records further activity after rollback.

- 1Password · Migration · [Technical analysis of the November 2026 security incident](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=Our%20deployment%20workflows%20were%20adapted%20for%20GitHub)

  Under “How we’ve broken the attack chain”, the move from GitLab, peer review at merge and the differences among repositories in the way releases were approved.

- 1Password · Releases · [Technical analysis of the November 2026 security incident](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-6)

  Stage six. The first release failed. A correction followed the log download by 30 seconds. The five changes included three successful deployments to one server-side service.

- 1Password · First notice · [Update on a security incident involving 1Password’s backend systems. Customer vaults were not affected and all vault contents remain secure.](https://1password.com/blog/update-on-nov-2026-security-incident#:~:text=1Password%20began%20investigating%20indications)

  The November 25 account dates the start of the investigation to November 19. It gives no time or name for the first alert. The technical report limits its discussion of detection and response.

- 1Password · Rollback · [Technical analysis of the November 2026 security incident](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-8)

  Stage eight. The release system was suspended. The original job ran again without changing production. The same section describes the switch to application credentials.

- 1Password · Credential review · [Technical analysis of the November 2026 security incident](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=Secrets%20delivered%20by%201Password)

  In the discussion of existing safeguards, the team explains how each vault’s contents defined which secrets to treat as exposed.

- 1Password · Account access · [November 2026 security incident: Root cause and remediation](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=Malicious%20service%20rolled%20back%20and%20credentials%20rotated)

  The November 19 response included disabling the account, revoking the token and rotating exposed secrets. The last observed attempt came on November 26.

- 1Password · Notifications · [Update on a security incident involving 1Password’s backend systems. Customer vaults were not affected and all vault contents remain secure.](https://1password.com/blog/update-on-nov-2026-security-incident#:~:text=We%20have%20completed%20notifying%20all%20customers)

  December 1 update to the original notice. 1Password said it had finished contacting affected customers.

- 1Password · Account records · [November 2026 security incident: Root cause and remediation](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=The%20data%20came%20from%20our%20U.S.%20environment)

  The table under “What was taken” lists the records copied, including file references. The text below the table limits the finding to a subset of users in the U.S. environment.

- 1Password · Vault data · [November 2026 security incident: Root cause and remediation](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=We%20reviewed%20our%20access%20logs)

  The summary reports the result of the access log review. CrowdStrike’s independent validation was still underway when 1Password published this account.

- 1Password · Release approval · [Technical analysis of the November 2026 security incident](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=Release%20tag%20names%20are%20also%20now%20reserved)

  Under “Remediation and breaking the chain”, 1Password describes approval checks and who may create release tags in its primary GitHub organization.

- 1Password · Downloads · [Technical analysis of the November 2026 security incident](https://1password.com/blog/security-incident-technical-analysis-nov-2026#stage-7)

  Stage seven. The service wrote copies into storage. The files reached the intruder through the content delivery network.

- 1Password · Scanning · [Technical analysis of the November 2026 security incident](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=The%20first%20AWS%20access%20token%20was%20detected)

  The remediation section identifies the unrotated key and the additional search for secrets without a recognizable format. It gives no reason for the earlier omission.

- 1Password · Key permissions · [Technical analysis of the November 2026 security incident](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=The%20key%20could%20only%20list%20file%20names)

  In stage two the November 19 test records one successful listing outside production and the requests that failed.

- 1Password · Service isolation · [Technical analysis of the November 2026 security incident](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=Service%20isolation)

  In the account of existing safeguards, each service had its own Kubernetes namespace and a change requested from a different repository was rejected.

- 1Password · Customer advice · [Update on a security incident involving 1Password’s backend systems. Customer vaults were not affected and all vault contents remain secure.](https://1password.com/blog/update-on-nov-2026-security-incident#:~:text=You%20do%20not%20need%20to%20update%20anything)

  The November 25 advice to customers and the account of which invitation and recovery links were affected. The message explains the additional check and the longer confirmation codes.

- 1Password · Verification tokens · [November 2026 security incident: Root cause and remediation](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026#:~:text=The%20token%20itself%20does%20not%20give%20access)

  Under “Verification Tokens”, 1Password reports finding no evidence of attempts to abuse the confirmation process. See also the change to code length.

- 1Password · Publishing credentials · [Technical analysis of the November 2026 security incident](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=Publishing%20credentials%20are%20now%20issued)

  The remediation section describes the restrictions on publishing from the main internal GitHub organization. It also distinguishes projects with custom release tags.

- 1Password · Build inputs · [Technical analysis of the November 2026 security incident](https://1password.com/blog/security-incident-technical-analysis-nov-2026#:~:text=Shared%20build%20caches%20and%20the%20base%20images)

  Under “Build inputs”, the authors explain the restriction on changing shared caches and base images. They describe a precaution. They do not report that either was altered during the incident.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
