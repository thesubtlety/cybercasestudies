# A canary token alert at Grafana Labs

Grafana Labs / Software delivery / Incident responders / 2025

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/grafana-canary/)

Grafana Labs used automated jobs to publish software and maintain its own website. Those jobs needed credentials to do their work. Scattered among the real credentials in Grafana’s code and infrastructure were thousands of decoys. [Grafana Labs · April 28](https://grafana.com/blog/grafana-security-update-no-customer-impact-from-github-workflow-vulnerability/) · [Grafana Labs · May 16](https://grafana.com/blog/grafana-security-update-post-incident-review-for-github-workflow-vulnerability-and-whats-next/)

On Saturday, April 26, 2025, the security team at Grafana Labs got an alert. Someone had checked whether a cloud access key worked. The key was a decoy. Grafana’s Mostafa Moradian later called it “the primary signal that told us an attacker was inside.” [Grafana Labs · April 28](https://grafana.com/blog/grafana-security-update-no-customer-impact-from-github-workflow-vulnerability/) · [Grafana Labs · August 25](https://grafana.com/blog/canary-tokens-learn-all-about-the-unsung-heroes-of-security-at-grafana-labs/)

Grafana called the decoy a canary token. It looked like a real credential, but no service needed it. The alert told responders that someone had tried it. They still had to find out what else that person had seen. [Grafana Labs · August 25](https://grafana.com/blog/canary-tokens-learn-all-about-the-unsung-heroes-of-security-at-grafana-labs/)

The team reviewed recent changes and traced the exposure to an automated job on GitHub. Grafana disabled automated workflows across its public code repositories. Responders replaced the exposed credentials and checked that the old ones no longer worked. [Grafana Labs · April 28](https://grafana.com/blog/grafana-security-update-no-customer-impact-from-github-workflow-vulnerability/)

Grafana also paused every deployment. That included changes to the company website. When staff wanted to tell customers what had happened, the system they normally used to publish the notice was frozen too. [Grafana Labs · May 16](https://grafana.com/blog/grafana-security-update-post-incident-review-for-github-workflow-vulnerability-and-whats-next/)

Customers could still use the services Grafana had already deployed. The company reported no interruption to their availability. The people with news for those customers, meanwhile, were trying to publish a single page through a system that treated it like any other change to the software. [Grafana Labs · May 16](https://grafana.com/blog/grafana-security-update-post-incident-review-for-github-workflow-vulnerability-and-whats-next/)

Staff posted the notice by hand on April 27. Grafana restored automation after replacing credentials and running security checks. The review of access records continued. [Grafana Labs · May 16](https://grafana.com/blog/grafana-security-update-post-incident-review-for-github-workflow-vulnerability-and-whats-next/) · [Grafana Labs · April 28](https://grafana.com/blog/grafana-security-update-no-customer-impact-from-github-workflow-vulnerability/)

On May 12 the team finished its investigation. Grafana reported finding no changes to its code, unauthorized access to production systems or exposure of customer data. [Grafana Labs · May 16](https://grafana.com/blog/grafana-security-update-post-incident-review-for-github-workflow-vulnerability-and-whats-next/)

## Decisions in this case

### What had to run before automation returned

**April 26**

An automated job on GitHub exposed credentials. A decoy alerted Grafana when someone tried it. Responders still needed to check the jobs themselves. [Grafana Labs · May 16](https://grafana.com/blog/grafana-security-update-post-incident-review-for-github-workflow-vulnerability-and-whats-next/) · [Grafana Labs · August 25](https://grafana.com/blog/canary-tokens-learn-all-about-the-unsung-heroes-of-security-at-grafana-labs/)

**On restarting**

Grafana ran three tools to check for exposed secrets and risky workflows. It made two checks routine. Gato-X would inspect all its GitHub Actions, and zizmor became a required step in the build process. [Grafana Labs · May 16](https://grafana.com/blog/grafana-security-update-post-incident-review-for-github-workflow-vulnerability-and-whats-next/)

## Read alongside

[Testing honeytokens in recorded AI agent sessions](https://www.thesubtlety.com/cybercasestudies/cases/honeytokens/)

Anthropic replayed recorded sessions to estimate when a decoy could have stopped an AI agent and whether it had already seen a secret.

[Phishing texts and hardware keys at Cloudflare](https://www.thesubtlety.com/cybercasestudies/cases/cloudflare-sms/)

Cloudflare could match the employees who received suspicious texts to sign-in records showing exactly where the attempts stopped.

## Compare decisions

- [Attack path interruption →](https://www.thesubtlety.com/cybercasestudies/decisions/attack-path-interruption/)

## Source notes

- Grafana Labs · April 28 · [Grafana security update · No customer impact from GitHub workflow vulnerability](https://grafana.com/blog/grafana-security-update-no-customer-impact-from-github-workflow-vulnerability/)

  Joe McManus, April 28, 2025. Opening alert, initial impact assessment and steps to invalidate credentials. The access review was ongoing.

- Grafana Labs · May 16 · [Post-incident review for GitHub workflow vulnerability and what’s next](https://grafana.com/blog/grafana-security-update-post-incident-review-for-github-workflow-vulnerability-and-whats-next/)

  Joe McManus, May 16, 2025. Read “Integrity” and “Availability” for the review of code changes, deployment pause, manual notice and conditions for restarting automation. The account of the vulnerable workflow describes the required checks.

- Grafana Labs · August 25 · [Canary tokens at Grafana Labs](https://grafana.com/blog/canary-tokens-learn-all-about-the-unsung-heroes-of-security-at-grafana-labs/)

  Mostafa Moradian, August 25, 2025. The opening incident recap and explanation of the alert identify the decoy and describe the response. This is a retrospective on April 26.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
