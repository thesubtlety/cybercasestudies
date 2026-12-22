# Network exceptions during Google’s BeyondCorp rollout

Google / Workforce access / Corporate IT / 2023 retrospective

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/beyondcorp/)

Google’s BeyondCorp project moved staff away from a network where being connected gave them special access. To retire the old network, engineers had to account for the ordinary things people did over it every day. [Google authors · USENIX · June 2023](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust)

Staff needed to print. The engineers responsible for keeping services running needed a place to talk during an emergency. Both depended on direct connections across the old network. [Google authors · USENIX · June 2023](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust)

Google left those connections open. They served so many teams that it was hard to name a single executive responsible for either one. The migration team expected the exceptions to be temporary. [Google authors · USENIX · June 2023](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust)

A third exception concerned speed. Some teams relied on direct connections between corporate networks to move large amounts of data. All three exceptions applied to traffic of a particular kind, whoever initiated it. Asking for a list of named users would have missed them. [Google authors · USENIX · June 2023](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust)

After the main rollout, funding for the remaining work fell. The team lost one of its ways of finding out what people still did on the old network. “The data analysis pipeline we used to discover workflows was turned down.” Some groups with exceptions now numbered in the thousands. [Google authors · USENIX · June 2023](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust)

Google moved printing to a cloud service. It put emergency chat behind a service that checked the device, taking care that chat would still work during disaster recovery. [Google authors · USENIX · June 2023](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust)

For groups of people with individual exceptions, the team took a different approach. It announced a cutoff date well in advance. Anyone who still needed access could ask for more time by describing what would break and, if possible, naming someone who supported it. [Google authors · USENIX · June 2023](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust)

As the requests came in, the migration team discovered still more work that depended on the old network. This time the descriptions came with leads on who could help move it. [Google authors · USENIX · June 2023](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust)

## Read alongside

[Remote access at the British Library](https://www.thesubtlety.com/cybercasestudies/cases/british-library/)

The British Library documented a change in who depended on privileged access while an upgrade was pending.

## Compare decisions

- [Access exceptions →](https://www.thesubtlety.com/cybercasestudies/decisions/access-exceptions/)

## Source notes

- Google authors · USENIX · June 2023 · [BeyondCorp and the long tail of Zero Trust](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust)

  “Exception Management” covers shared exceptions and the loss of usage data. See the list of replacements for printers and emergency IRC, then the four migration steps and the account of expiring opt-outs.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
