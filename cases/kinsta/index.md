# Kinsta’s response to the PHP2Shell vulnerabilities

Kinsta / Web hosting / Hosting provider / 2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/kinsta/)

Kinsta runs customers’ websites in separate software environments called containers. In October 2026 a single problem in PHP, the software behind those sites, could mean updating hundreds of thousands of containers. [Kinsta · October 29](https://kinsta.com/blog/php2shell-patch-rollout/)

In the early hours of October 21, Kinsta’s engineers saw requests aimed at two flaws in PHP, the software running their customers’ WordPress sites. They began checking the targeted sites by hand. The PHP team had scheduled the fixes for 14:00 UTC. [Kinsta · October 29](https://kinsta.com/blog/php2shell-patch-rollout/) · [PHP · October 20–23](https://www.php.net/archive/2026.php)

Kinsta applied emergency firewall rules across its hosting platform and disabled a feature that tracked file uploads. The firewall could count requests it turned away. As the engineers later wrote, “blocked-request counts alone couldn’t tell us whether any attacks had succeeded.” [Kinsta · October 29](https://kinsta.com/blog/php2shell-patch-rollout/)

## October 21 · The first update

The engineers tested the first update and began installing it at 15:54. Instead of waiting for a complete set of fixes, they started each batch as it arrived. By 17:45 they had updated tens of thousands of containers. [Kinsta · October 29](https://kinsta.com/blog/php2shell-patch-rollout/)

Checking the PHP version number on a customer’s site wouldn’t always tell the support team whether the fix had arrived. Some sites ran releases the PHP team no longer maintained. A separate supplier, Freexian, could put the correction into an older package without giving it the version number of the new one. By 22:28 Kinsta was rolling out another batch. [Kinsta · October 29](https://kinsta.com/blog/php2shell-patch-rollout/) · [Freexian · October 22](https://www.freexian.com/blog/php2shell-updates/)

At 04:31, about half a percent of the containers still needed attention. That left 1,888 installations for the team to work through. [Kinsta · October 29](https://kinsta.com/blog/php2shell-patch-rollout/)

## October 22 · 08:26 UTC

Kinsta closed the incident with “100% protection coverage.” A container could qualify for that count because temporary protections covered it while work on the installation continued. The team was counting something different from the number of completed upgrades. [Kinsta · October 29](https://kinsta.com/blog/php2shell-patch-rollout/)

The firewall rules and the change to how PHP handled uploads stayed in place. Engineers kept checking individual installations after closure. Kinsta said its checks turned up no evidence of a successful break-in. [Kinsta · October 29](https://kinsta.com/blog/php2shell-patch-rollout/)

By October 23 the firewall had turned away more than 550,000 requests aimed at the flaws. A single site could draw many requests. The support team, meanwhile, was fielding questions from customers who needed an answer about one particular site. [Kinsta · October 29](https://kinsta.com/blog/php2shell-patch-rollout/)

On October 23 the PHP team identified a risk that affected only a particular combination of settings. It advised keeping upload tracking off in those applications until the next regular bug fix. Applications that never changed the relevant setting while running could leave the feature on. [PHP · October 20–23](https://www.php.net/archive/2026.php)

## The sites customers had suspended

During the incident, customers had suspended about 3,000 sites. With firewall rules already covering the sites, Kinsta’s support staff advised customers against unnecessary suspensions. [Kinsta · October 29](https://kinsta.com/blog/php2shell-patch-rollout/)

After deploying the updates, staff went back through the suspensions. They brought back the sites customers had taken offline because of the PHP flaws. They left sites suspended for other reasons alone. [Kinsta · October 29](https://kinsta.com/blog/php2shell-patch-rollout/)

## How Kinsta decided the sites were protected

Reconstructed timeline · 2026 · UTC

Kinsta saw requests targeting the flaws before patches were available. Engineers put firewall rules and a temporary change to PHP in place while they waited. [October 29](https://kinsta.com/blog/php2shell-patch-rollout/)

**Oct 21 14:24** · The first patched version, PHP 8.5.12, reached Kinsta’s own package server. [October 29](https://kinsta.com/blog/php2shell-patch-rollout/)

**15:54** · Engineers began installing it on sites running PHP 8.5. They would test and deploy each version as it arrived. [October 29](https://kinsta.com/blog/php2shell-patch-rollout/)

**By 17:45** · The team had updated tens of thousands of containers. Sites using PHP 8.3 joined the rollout that evening. [October 29](https://kinsta.com/blog/php2shell-patch-rollout/)

**22:28** · The team began updating sites on three older versions, PHP 7.4, 8.0 and 8.1. Kinsta relied on Freexian to keep those versions patched. [October 29](https://kinsta.com/blog/php2shell-patch-rollout/)

**23:25** · The fixes for PHP 8.2 and 8.4 arrived together. [October 29](https://kinsta.com/blog/php2shell-patch-rollout/)

**Oct 22 01:37** · Engineers began installing those two versions. [October 29](https://kinsta.com/blog/php2shell-patch-rollout/)

**04:31** · About half a percent of the containers still needed attention. At Kinsta that meant 1,888 installations. [October 29](https://kinsta.com/blog/php2shell-patch-rollout/)

**08:26** · Kinsta closed the incident. Patches and temporary safeguards together covered every site. Engineers kept checking individual installations with the safeguards in place. [October 29](https://kinsta.com/blog/php2shell-patch-rollout/)

## Read alongside

[Exchange security changes and calendar sharing in Hamburg](https://www.thesubtlety.com/cybercasestudies/cases/hamburg/)

Hamburg reported that calendar publishing worked again in June. Microsoft’s guidance on retiring the temporary safeguard changed in July.

[Two supply chain incidents at OpenAI](https://www.thesubtlety.com/cybercasestudies/cases/openai-rollout/)

At OpenAI, two employee devices still waiting for a change were caught in a second incident.

## Compare decisions

- [Compensating controls →](https://www.thesubtlety.com/cybercasestudies/decisions/compensating-controls/)
- [Rollout gaps →](https://www.thesubtlety.com/cybercasestudies/decisions/rollout-coverage/)
- [Urgent patching →](https://www.thesubtlety.com/cybercasestudies/decisions/emergency-work/)

## Source notes

- Kinsta · October 29 · [PHP2Shell: Inside Kinsta’s emergency patch rollout](https://kinsta.com/blog/php2shell-patch-rollout/)

  See the UTC rollout table, especially October 22 at 04:31 and 08:26, and the section on older PHP versions. “Monitoring attacks and checking for signs of compromise” and “Resolving the incident and continuing verification” describe the checks before and after closure. See also “Responding to customers who took additional precautions” for the estimate, the engineering recommendation and the review before reactivation.

- PHP · October 20–23 · [PHP news archive for 2026](https://www.php.net/archive/2026.php)

  October 20 advance notice for the October 21 release at 14:00 UTC, the four October 21 release entries and the October 23 follow-up on upload progress. The October 23 advisory distinguishes applications by their use of the feature.

- Freexian · October 22 · [Get access to fixes for PHP2shell with Freexian’s PHP LTS](https://www.freexian.com/blog/php2shell-updates/)

  Opening paragraphs on availability for long-term support customers on October 21. Kinsta supplies the times its own engineers received and deployed packages.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
