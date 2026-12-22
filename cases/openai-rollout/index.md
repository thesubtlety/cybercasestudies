# Two supply chain incidents at OpenAI

OpenAI / Software supply chain / Software publisher / 2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/openai-rollout/)

When OpenAI ships a Mac app, it signs the software so the computer can recognize its publisher. The machinery that prepares those releases also uses ordinary third-party software. [OpenAI · April 10](https://openai.com/index/axios-developer-tool-compromise/)

On March 31, 2026, a job that helped sign OpenAI’s Mac apps downloaded and ran a compromised version of a software library called Axios. The job had access to a certificate that identified OpenAI as the publisher of those apps. [OpenAI · April 10](https://openai.com/index/axios-developer-tool-compromise/)

After checking when the certificate became available to the job, OpenAI thought it unlikely that the intruder had taken it. The team replaced it anyway and shipped newly signed apps. [OpenAI · April 10](https://openai.com/index/axios-developer-tool-compromise/)

OpenAI also sped up a change to how its computers installed software. One setting made them wait before accepting a newly published package. The change was still rolling out on May 11 when another project, TanStack, distributed compromised packages. [OpenAI · May 13, amended](https://openai.com/index/our-response-to-the-tanstack-npm-supply-chain-attack/) · [TanStack · May 11–15](https://tanstack.com/blog/npm-supply-chain-compromise-postmortem)

Two employee devices were affected. OpenAI said both “did not have the updated configurations” that it believed would have prevented the download. [OpenAI · May 13, amended](https://openai.com/index/our-response-to-the-tanstack-npm-supply-chain-attack/)

The intruder had taken a limited set of credentials from internal code repositories the employees could reach. OpenAI ended the affected sessions, replaced credentials and temporarily restricted software releases. [OpenAI · May 13, amended](https://openai.com/index/our-response-to-the-tanstack-npm-supply-chain-attack/)

Once again the team had to account for the certificates it used to sign its software. It found no evidence of unauthorized changes to published apps. It began replacing signing certificates as a precaution. For Mac users, that meant another app update. An amendment to the notice extended the deadline to June 26. [OpenAI · May 13, amended](https://openai.com/index/our-response-to-the-tanstack-npm-supply-chain-attack/)

OpenAI had already blocked new notarizations with the previous certificate. That stopped the old certificate from being used to have another app approved for distribution. People who still had an older copy on their Mac had time to move to a newly signed version. [OpenAI · May 13, amended](https://openai.com/index/our-response-to-the-tanstack-npm-supply-chain-attack/)

## Decisions in this case

### Giving Mac users time to update in April

Apple had already blocked new approvals using the old certificate. Revoking it could also disrupt downloads and first launches of legitimate apps. OpenAI allowed a 30-day window so copies already on people’s Macs could fetch replacements through the built-in updater. [OpenAI · April 10](https://openai.com/index/axios-developer-tool-compromise/)

## Read alongside

[Kinsta’s response to the PHP2Shell vulnerabilities](https://www.thesubtlety.com/cybercasestudies/cases/kinsta/)

Kinsta had to account for sites running older software while it waited for a second supplier’s fixes.

## Compare decisions

- [Rollout gaps →](https://www.thesubtlety.com/cybercasestudies/decisions/rollout-coverage/)
- [Supplier breaches →](https://www.thesubtlety.com/cybercasestudies/decisions/supplier-access/)

## Source notes

- OpenAI · April 10 · [Our response to the Axios developer tool compromise](https://openai.com/index/axios-developer-tool-compromise/)

  “What happened and what we are doing” gives the sequence of the March 31 job. “Investigation and remediation efforts” covers the new certificate and replacement builds. The question about immediate revocation explains the update window and the block on new notarizations.

- OpenAI · May 13, amended · [Our response to the TanStack npm supply chain attack](https://openai.com/index/our-response-to-the-tanstack-npm-supply-chain-attack/)

  “What happened and what we are doing” covers the two devices, the repositories and the rollout following Axios. The amendment at the top supersedes the June 12 update deadline in the body.

- TanStack · May 11–15 · [Postmortem: TanStack npm supply-chain compromise](https://tanstack.com/blog/npm-supply-chain-compromise-postmortem)

  Opening status update of May 15 and the May 11 timeline. TanStack identifies the affected releases. OpenAI describes what happened on its own devices.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
