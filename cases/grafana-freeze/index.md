# Grafana’s repository review after the TanStack incident

Grafana Labs / Software delivery / Service operator / 2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/grafana-freeze/)

Grafana Labs built its software with components from other projects. The work ran automatically, with credentials that let a job reach the code it needed. A single release could involve several such jobs. [Grafana Labs · May 19](https://grafana.com/blog/grafana-labs-security-update-latest-on-tanstack-npm-supply-chain-ransomware-incident/) · [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

On May 11, 2026, compromised software from the TanStack project ran in Grafana Labs’ build systems. The security team had to sort the jobs that had run with the affected software from the ones it believed were clear. It replaced credentials on the exposed side of that line. [Grafana Labs · May 19](https://grafana.com/blog/grafana-labs-security-update-latest-on-tanstack-npm-supply-chain-ransomware-incident/) · [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

Five days later a ransom demand sent the team back to that list. Someone had copied Grafana’s code, including private repositories. A job the team had classified as unaffected had exposed a credential that still worked. As Grafana’s Joe McManus put it, “We missed one.” [Grafana Labs · May 19](https://grafana.com/blog/grafana-labs-security-update-latest-on-tanstack-npm-supply-chain-ransomware-incident/) · [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

The demand reached security at 08:30 UTC on May 16. At 17:39 the team confirmed the intrusion and declared an incident. By 19:33 responders had suspended or replaced every credential and GitHub application they knew was affected. This time they kept going. They extended the suspension to every GitHub application. [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

The people who had copied the repositories were threatening to publish them. Much of Grafana’s software was already public. The code for some Grafana Cloud features and internal tools was private. Grafana refused to pay. It cited the lack of any guarantee that payment would keep the material private and the incentive it would give the group to do it again. [Grafana Labs · May 19](https://grafana.com/blog/grafana-labs-security-update-latest-on-tanstack-npm-supply-chain-ransomware-incident/) · [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

By late on May 17, Grafana had confirmed that even the credentials the intruder might have reached had been replaced or suspended. Early the next morning the company froze all but essential changes to code and deployments. [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

Teams checked 280 GitHub applications, cut permissions and removed several applications altogether. That dealt with what an application could do next. Engineers also needed to establish what changes, if any, someone had already made. [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

They checked 1,200 repositories for tampering and reviewed who still had access. In one critical repository alone they went through 2,300 proposed changes looking for work nobody had authorized. [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

Meanwhile, investigators were finding out what had left the company with the code. Some repositories held business contacts and email addresses from past marketing campaigns. Grafana invited companies to ask its support team whether the investigators had found addresses at their domain. [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

## May 26

On May 26, with the review of code changes complete, Grafana began to lift the freeze one repository at a time. Each team also had to show it had changed how automated jobs got their credentials. [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

Grafana asked Mandiant to check its logs independently. According to Grafana, Mandiant found no evidence of code tampering in public organizations or production repositories delivered to users. The review could address what users received. The intruder already had a copy of the private material. [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

## When could a repository reopen?

Reconstructed timeline · 2026 · UTC

The June review gives two different dates for when Grafana finished suspending all its GitHub apps. It dates the decisions to widen credential checks and freeze changes separately. [June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

**May 11 19:21** · Compromised software ran on Grafana’s build machines. The team replaced the credentials it believed had leaked. [June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/) · [May 19](https://grafana.com/blog/grafana-labs-security-update-latest-on-tanstack-npm-supply-chain-ransomware-incident/)

**May 14 13:28** · Grafana later traced the start of the repository downloads to this afternoon, two days before its security team learned of the ransom demand. [June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

**May 15 20:57** · The group that had copied the code published a ransom demand. [June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

**May 16 08:30** · Grafana’s security team learned of the demand and set out to verify it. [June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

**17:39** · The team confirmed the intrusion and declared an incident. [June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

**19:33** · Responders had replaced or suspended the credentials and apps they knew were affected. They widened the review to everything the intruder could have reached. [June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

**May 17 17:51** · Investigators had identified the malicious build jobs and rotated the secrets they exposed. Other credentials in those repositories were still under review. [June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

**23:23** · The team confirmed that it had replaced or suspended the last credential the intruder might have reached. [June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

**May 18 03:08** · Grafana began freezing all but critical code changes and deployments. [June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

**May 26 10:58** · With the code review complete, Grafana began reopening repositories one at a time. Each also had to use short-lived credentials limited to the work at hand. [June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

## Decisions in this case

### Going beyond the list of exposed credentials

At 17:51 UTC on May 17, the team had identified every malicious run it knew of and replaced the secrets on its final list. It took another five and a half hours to account for the wider set of credentials that might have been accessible. [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

[Compare with Cloudflare →](https://www.thesubtlety.com/cybercasestudies/cases/cloudflare/#decision-rotation-exceptions) Responders left four credentials alone because they thought nobody used them. One still gave its holder administrator access to Jira.

### Checking what reached customers

On May 17 engineers reversed changes made by application accounts linked to the intruder. Customers needed to know whether altered software had reached them. Grafana asked Mandiant to check independently. Grafana reported that Mandiant found no evidence of tampering in the production repositories delivered to users. [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

### Changing how repositories published software

Before reopening, each repository had to switch to a service that issued short-lived credentials with limited permissions. On May 27 Grafana also changed where the repositories sent the software they built. They had published images directly to Docker Hub. Now they sent them to Google’s Artifact Registry. [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

## Read alongside

[1Password’s November 2026 production breach](https://www.thesubtlety.com/cybercasestudies/cases/onepassword-release/)

Six minutes after 1Password rolled back a service, the intruder tried to ship another release. The job finished successfully.

[A canary token alert at Grafana Labs](https://www.thesubtlety.com/cybercasestudies/cases/grafana-canary/)

In Grafana’s separate 2025 incident, a decoy credential sounded the alarm. The deployment freeze reached the company’s own notice to customers.

## Compare decisions

- [Attack path interruption →](https://www.thesubtlety.com/cybercasestudies/decisions/attack-path-interruption/)
- [Containment →](https://www.thesubtlety.com/cybercasestudies/decisions/containment/)

## Source notes

- Grafana Labs · May 19 · [Latest on the TanStack npm supply chain ransomware incident](https://grafana.com/blog/grafana-labs-security-update-latest-on-tanstack-npm-supply-chain-ransomware-incident/)

  May 19, 2026. See the chronology for May 11 and 16 and the correction about a workflow initially considered unaffected.

- Grafana Labs · June 23 · [Post-incident review for TanStack npm supply chain ransom incident](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

  Joe McManus, June 23, 2026. See the opening account of Mandiant’s review, the revised scope of the download and the May 11–27 timeline. The summary and timeline disagree on the day all apps were suspended. Both describe the wider action.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
