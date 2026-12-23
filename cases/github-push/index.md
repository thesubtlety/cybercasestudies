# GitHub’s investigation of a flaw in code uploads

GitHub / Developer platforms / Platform security / 2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/github-push/)

On GitHub.com, GitHub runs the servers that accept a developer’s changes. A company using GitHub Enterprise Server can run its own. Both would need to investigate the same flaw, with different evidence to work from. [GitHub · April 2026](https://github.blog/security/securing-the-git-push-pipeline-responding-to-a-critical-remote-code-execution-vulnerability/)

On March 4, 2026, researchers at Wiz reported a flaw in the way GitHub handled code sent to its servers. GitHub’s security team reproduced the problem within 40 minutes. Engineers identified the cause at 17:45 UTC and put a fix in place on GitHub.com at 19:00. [GitHub · April 2026](https://github.blog/security/securing-the-git-push-pipeline-responding-to-a-critical-remote-code-execution-vulnerability/)

Had anyone else used the flaw before the report? The engineers found a peculiarity that made the question answerable on GitHub.com. Every use ran a piece of code that an ordinary update there would never reach. GitHub logged each time it ran. [GitHub · April 2026](https://github.blog/security/securing-the-git-push-pipeline-responding-to-a-critical-remote-code-execution-vulnerability/)

The engineers already knew of one group whose activity should turn up in a search of those logs. They found the Wiz researchers. Then they checked the rest of the results. [GitHub · April 2026](https://github.blog/security/securing-the-git-push-pipeline-responding-to-a-critical-remote-code-execution-vulnerability/)

“Every occurrence mapped to the Wiz researchers’ own testing activity.” GitHub reported no customer data affected on GitHub.com. [GitHub · April 2026](https://github.blog/security/securing-the-git-push-pipeline-responding-to-a-critical-remote-code-execution-vulnerability/)

The team also found out why that piece of code was on the server at all. It belonged to a different version of the product. GitHub’s old way of installing software had left it out. When the installation process changed, the exclusion got lost. The engineers removed the extra code. [GitHub · April 2026](https://github.blog/security/securing-the-git-push-pipeline-responding-to-a-critical-remote-code-execution-vulnerability/)

That search covered GitHub.com. GitHub asked customers running their own GitHub Enterprise Server installations to review their own access logs. [GitHub · April 2026](https://github.blog/security/securing-the-git-push-pipeline-responding-to-a-critical-remote-code-execution-vulnerability/)

## Read alongside

[The missing investigation in CISA’s SILENTSHIELD exercise](https://www.thesubtlety.com/cybercasestudies/cases/silent/)

At a federal agency, CISA saw administrators examining network traffic. An investigation lasting weeks never made it into the agency’s report.

[Okta’s revised count of support system exposure](https://www.thesubtlety.com/cybercasestudies/cases/okta/)

Okta’s investigators tried to recreate a report after publishing their findings. Their copy was smaller than the file recorded in the logs.

## Compare decisions

- [Impact assessment →](https://www.thesubtlety.com/cybercasestudies/decisions/impact/)
- [Investigation scope →](https://www.thesubtlety.com/cybercasestudies/decisions/scoping/)

## Source notes

- GitHub · April 2026 · [Securing the git push pipeline](https://github.blog/security/securing-the-git-push-pipeline-responding-to-a-critical-remote-code-execution-vulnerability/)

  See “Receiving the bug bounty report” and “Responding to the vulnerability” for the March 4 times. “Investigating for exploitation” describes the log search. “Defense in depth” explains why the extra code was there.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
