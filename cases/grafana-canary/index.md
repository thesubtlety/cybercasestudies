# A canary token alert at Grafana Labs

Grafana Labs / Software delivery / Incident responders / 2025

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/grafana-canary/)

At Grafana Labs, automated jobs used credentials to publish software and update the company website. Among the working credentials in Grafana’s code and infrastructure were thousands that no job needed. [Grafana Labs · April 28](https://grafana.com/blog/grafana-security-update-no-customer-impact-from-github-workflow-vulnerability/) · [Grafana Labs · May 16](https://grafana.com/blog/grafana-security-update-post-incident-review-for-github-workflow-vulnerability-and-whats-next/)

On Saturday, April 26, 2025, someone checked whether one of those cloud access keys worked. The check itself set off an alert. Grafana’s Mostafa Moradian later called it “the primary signal that told us an attacker was inside.” [Grafana Labs · April 28](https://grafana.com/blog/grafana-security-update-no-customer-impact-from-github-workflow-vulnerability/) · [Grafana Labs · August 25](https://grafana.com/blog/canary-tokens-learn-all-about-the-unsung-heroes-of-security-at-grafana-labs/)

Grafana called the decoy a canary token. No service depended on it, so there was no routine job to explain the activity. Responders still had to work out where someone had found the key and what else had been within reach. [Grafana Labs · August 25](https://grafana.com/blog/canary-tokens-learn-all-about-the-unsung-heroes-of-security-at-grafana-labs/)

The team reviewed recent changes and traced the exposure to an automated job on GitHub. Grafana disabled automated workflows across its public code repositories. Responders replaced the exposed credentials and checked that the old ones no longer worked. [Grafana Labs · April 28](https://grafana.com/blog/grafana-security-update-no-customer-impact-from-github-workflow-vulnerability/)

Grafana also paused every deployment. Customers could still use the services already running. The company reported no interruption to their availability. [Grafana Labs · May 16](https://grafana.com/blog/grafana-security-update-post-incident-review-for-github-workflow-vulnerability-and-whats-next/)

Staff preparing a notice for those customers ran straight into the freeze. Grafana managed its website as code. Publishing one more page required a deployment. [Grafana Labs · May 16](https://grafana.com/blog/grafana-security-update-post-incident-review-for-github-workflow-vulnerability-and-whats-next/)

On April 27, staff posted the notice by hand. Grafana restored automation after replacing credentials and running security checks. The review of access records continued. [Grafana Labs · May 16](https://grafana.com/blog/grafana-security-update-post-incident-review-for-github-workflow-vulnerability-and-whats-next/) · [Grafana Labs · April 28](https://grafana.com/blog/grafana-security-update-no-customer-impact-from-github-workflow-vulnerability/)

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
