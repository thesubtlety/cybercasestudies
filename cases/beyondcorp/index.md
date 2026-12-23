# Network exceptions during Google’s BeyondCorp rollout

Google / Workforce access / Corporate IT / 2023 retrospective

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/beyondcorp/)

Google’s BeyondCorp project was meant to let employees work without the special access that came with a connection to the office network. When a job still required that connection, a full-time employee could get an exception by choosing the task from a list. [Google · Who qualified](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=Manual%20approval%20of%20individuals)

Some applications people depended on had no official support inside Google. As the engineers put it, they only “accidentally worked” because the office network gave people such broad access. [Google · Older applications](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=applications%20were%20officially%20unsupported)

There were also exceptions nobody had to ask for. An employee could move to the new network and still connect directly to a printer. Engineers could still reach the chat servers they used in emergencies. In those cases the exception went with the traffic. A list of people with special permission would leave it out. [Google · Network access](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=Separately%20from%20that%20system)

After most of the company had moved, funding for the work that remained dwindled. In their account of the BeyondCorp rollout, Google’s engineers recalled one particular loss. “The data analysis pipeline we used to discover workflows was turned down.” [Google · Funding](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=The%20data%20analysis%20pipeline)

The list of exceptions kept growing. Some groups now numbered in the thousands. The engineers had an increasingly poor idea of what the people on those lists actually needed to do. [Google · User groups](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=segregated%20into%20coarse%20groups)

Google could tackle printing for everyone at once by moving it to a cloud service. The engineers put emergency chat behind a service that checked the device. They had to make sure people could still get into chat during disaster recovery. [Google · Printing and chat](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=Migrating%20printing%20workflows)

For groups of people with exceptions, the migration team tried to find the people who supported their work. Together they could test a replacement. They’d announce a date for the switch and move users over several days. [Google · Testing](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=Propose%20and%20validate%20a%20solution)

Anyone who still needed the old network could ask to stay on it until a new deadline. This time the person asking had to describe what they were doing and, if possible, name someone who knew how it worked. [Google · Extensions](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=with%20a%20clearly%20communicated%20expiration%20date)

The replies gave the migration team names to call. They also revealed dependencies the team hadn’t known about when it announced the switch. [Google · Replies](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=By%20using%20opt%2Douts)

Google had also set up a way for support teams to ask management for more time. Some large groups of users had no support team to make that request. They used the same process to find one willing to take responsibility for the move. [Google · Ownership](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=Support%20teams%20successfully%20used)

## Read alongside

[Remote access at the British Library](https://www.thesubtlety.com/cybercasestudies/cases/british-library/)

The British Library documented a change in who depended on privileged access while an upgrade was pending.

## Compare decisions

- [Access exceptions →](https://www.thesubtlety.com/cybercasestudies/decisions/access-exceptions/)

## Source notes

- Google · Who qualified · [BeyondCorp and the long tail of Zero Trust](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=Manual%20approval%20of%20individuals)

  The original approval process for access to the privileged network.

- Google · Older applications · [BeyondCorp and the long tail of Zero Trust](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=applications%20were%20officially%20unsupported)

  The engineers explain why some unsupported applications worked on the old network.

- Google · Network access · [BeyondCorp and the long tail of Zero Trust](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=Separately%20from%20that%20system)

  The separate handling of traffic to printers and emergency IRC servers.

- Google · Funding · [BeyondCorp and the long tail of Zero Trust](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=The%20data%20analysis%20pipeline)

  The authors describe losing the pipeline that helped identify remaining workflows.

- Google · User groups · [BeyondCorp and the long tail of Zero Trust](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=segregated%20into%20coarse%20groups)

  How the size and composition of exception groups changed.

- Google · Printing and chat · [BeyondCorp and the long tail of Zero Trust](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=Migrating%20printing%20workflows)

  Printing and disaster recovery chat needed different replacements.

- Google · Testing · [BeyondCorp and the long tail of Zero Trust](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=Propose%20and%20validate%20a%20solution)

  The four steps in the migration plan, including testing with the support team.

- Google · Extensions · [BeyondCorp and the long tail of Zero Trust](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=with%20a%20clearly%20communicated%20expiration%20date)

  What an employee had to supply when requesting an extension.

- Google · Replies · [BeyondCorp and the long tail of Zero Trust](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=By%20using%20opt%2Douts)

  The team describes what it learned from opt-outs.

- Google · Ownership · [BeyondCorp and the long tail of Zero Trust](https://www.usenix.org/publications/loginonline/beyondcorp-and-long-tail-zero-trust#:~:text=Support%20teams%20successfully%20used)

  Escalation could also help a group of users find a team to support them.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
