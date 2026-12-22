# Grafana’s repository review after the TanStack incident

Grafana Labs / Software delivery / Service operator / 2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/grafana-freeze/)

Grafana Labs built its software with components from other projects. The work ran automatically, with credentials that let a job reach the code it needed. A single release could involve several such jobs. [Grafana Labs · May 19](https://grafana.com/blog/grafana-labs-security-update-latest-on-tanstack-npm-supply-chain-ransomware-incident/) · [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

On May 11, 2026, compromised software from the TanStack project ran in Grafana Labs’ build systems. The team replaced the credentials it believed had been exposed. [Grafana Labs · May 19](https://grafana.com/blog/grafana-labs-security-update-latest-on-tanstack-npm-supply-chain-ransomware-incident/) · [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

On May 16 the security team learned of a ransom demand. Someone had copied Grafana’s code, including private repositories. Investigators revisited a job they had classified as unaffected. It had exposed a credential that still worked. As Grafana’s Joe McManus put it, “We missed one.” [Grafana Labs · May 19](https://grafana.com/blog/grafana-labs-security-update-latest-on-tanstack-npm-supply-chain-ransomware-incident/) · [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

At 19:33 UTC on May 16, Grafana’s timeline records that the team had suspended or replaced the credentials and GitHub applications it knew were affected. Responders widened the suspension to every GitHub application. On May 18 Grafana froze nonessential code changes and deployments. [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

The team checked 280 GitHub applications, cut permissions and removed several applications altogether. In one critical repository alone, engineers went through 2,300 proposed changes looking for work nobody had authorized. [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

Grafana counted 1,200 repositories scanned for evidence of tampering. It also retired older systems and reviewed who still had access. Searching the code for changes and deciding who could be allowed to change it again were separate parts of the review. [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

Meanwhile, investigators were finding out what had left the company with the code. Some repositories held business contacts and email addresses from past marketing campaigns. [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

## May 26

On May 26 the team started letting individual repositories resume work. Each had to pass a full review and switch to credentials that expired quickly and granted only limited permissions. [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

Grafana asked Mandiant to check its logs independently. According to Grafana, Mandiant found no evidence of code tampering in public organizations or production repositories delivered to users. The review could address what users received. The intruder already had a copy of the private material. [Grafana Labs · June 23](https://grafana.com/blog/post-incident-review-for-tanstack-npm-supply-chain-ransom-incident/)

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

  Joe McManus, June 23, 2026. See the opening account of Mandiant’s review, the revised scope of the download and the May 16–27 timeline. The summary and timeline disagree on the day all apps were suspended. Both describe the wider action.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
