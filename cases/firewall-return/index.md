# Cloudflare’s firewall outage and restart

Cloudflare / Web application firewall / Incident responders / 2019

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/firewall-return/)

At 13:45 UTC on July 2, 2019, a test outside Cloudflare reported a problem with the firewall that screened requests to its customers’ websites. Cloudflare ran hundreds of checks like this one. Most alerts concerned a particular service in a particular place. [Cloudflare · First alert](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=Three%20minutes%20later%20the%20first)

Then other tests failed. Sites around the world reported that their processors were running out of capacity. John Graham-Cumming left a meeting when the alerts reached his watch. On the way back to his desk he heard that Cloudflare had lost 80% of its traffic. [Cloudflare · Traffic](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=Some%20of%20these%20alerts%20hit%20my%20watch)

At first the engineers wondered whether they were seeing a new kind of attack. In London someone interrupted an engineering talk. The teams gathered in a conference room, with colleagues elsewhere dialing in. [Cloudflare · London](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=The%20London%20engineering%20team)

The performance team pulled live data from one machine. It showed where the processor time was going. A second engineer confirmed it by tracing the running software. Another team had found errors in the logs for the same service. [Cloudflare · Live data](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=The%20Performance%20Team%20pulled)

By 14:00 the engineers had ruled out an attack. At 14:02 someone proposed turning off the web application firewall everywhere. [Cloudflare · 14:02](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=At%2014%3A02%20the%20entire%20team)

Cloudflare had a switch for exactly this situation. The engineers had to sign in to a control panel to use it. The Cloudflare service that handled the sign-in was down too. [Cloudflare · Access](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=But%20getting%20to%20the%20global)

At 14:07 a team member reached the switch. Two minutes later traffic and processor use looked normal again. Cloudflare’s other protections had kept working. [Cloudflare · Recovery](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=Eventually%2C%20a%20team%20member)

Switching off the firewall had taken thousands of rules out of service at once. The engineers suspected one in particular. Before they restored protection they wanted to know, in Graham-Cumming’s words, “was it really that particular change that caused the problem?” [Cloudflare · Testing](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=Then%20we%20moved%20on%20to%20restoring)

An engineer had deployed a new rule at 13:42, three minutes before the first alert. The rule was running in simulation. It couldn’t block a single request. To find out what it would have blocked, though, the firewall still had to run it against real traffic. [Cloudflare · Simulation](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=This%20particular%20change%20was%20to%20be%20deployed)

The rule had passed its tests. The tests checked which requests the firewall would block and which it would let through. They didn’t check how much processor time the rule could consume. Even the time it took to run the test suite had looked normal. [Cloudflare · Test suite](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=What%20it%20didn%E2%80%99t%20do%20was%20test)

## One city

The team took paying customers’ traffic out of one city. On a fraction of the remaining traffic they tested both directions. Could the change bring the problem back? Would rolling it back make the problem go away? [Cloudflare · One city](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=in%20a%20single%20city%20using%20a%20subset)

At 14:52, 43 minutes after the traffic graphs had returned to normal, Cloudflare switched the firewall back on worldwide. [Cloudflare · 14:52](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=At%2014%3A52%20we%20were)

By the time Graham-Cumming wrote up the outage, engineers had inspected all 3,868 managed rules. Adding a check on the performance of every rule to the test suite was still on the list of work to do. The review also called for sending future rules out in stages, with an exception for emergencies. [Cloudflare · Follow-up](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=Manually%20inspecting%20all%203%2C868%20rules)

## Why the firewall stayed off for 43 more minutes

Reconstructed timeline · 2019 · UTC

Cloudflare measured recovery by the return of normal traffic and processor use. Engineers kept the web firewall off for another 43 minutes while they tested the fix. [Review](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

**Jul 2 13:42** · An engineer deployed a small change to a firewall rule worldwide. [Review](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

**13:45** · An automated check from outside Cloudflare raised the first alarm. Other tests began failing and traffic fell sharply. [Review](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

**14:00** · Some engineers suspected an attack. Live processor readings from one machine pointed the team to its own firewall. A second engineer confirmed the finding. [Review](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

**14:02** · Someone proposed switching off the firewall everywhere. The control panel depended on Cloudflare’s own sign-in service, which was down too. [Review](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

**14:07** · An engineer switched off the web firewall worldwide. Cloudflare’s other protections stayed on. [Review](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

**14:09** · Traffic and processor use were back to normal. Before the next test, engineers moved paying customers’ traffic out of one city. [Review](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

**14:52** · Using a fraction of the traffic left in that city, the team had tested both the suspect rule and the rollback. Engineers switched the firewall back on worldwide. [Review](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

## Decisions in this case

### Restoring a safeguard on processor use

**Weeks earlier**

Cloudflare had been trying to make its firewall use less processor time. During that work, engineers accidentally removed a safeguard against a rule consuming too much of it. The tests missed that kind of problem. [Cloudflare · Review](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

**By July 12**

Cloudflare had put the safeguard back and checked all 3,868 managed rules by hand. Measuring how much processor time each rule took during testing was still on the schedule. [Cloudflare · Review](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

## Read alongside

[Grafana’s repository review after the TanStack incident](https://www.thesubtlety.com/cybercasestudies/cases/grafana-freeze/)

Grafana restored access to individual repositories as each one met its conditions for reopening.

[CrowdStrike’s Falcon update and rollback](https://www.thesubtlety.com/cybercasestudies/cases/falcon/)

CrowdStrike could stop sending new instructions, but customers still had to recover computers that had already crashed.

## Compare decisions

- [Security update rollback →](https://www.thesubtlety.com/cybercasestudies/decisions/security-rollback/)

## Source notes

- Cloudflare · Review · [Details of the Cloudflare outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

  John Graham-Cumming, July 12, 2019. See What happened from 13:42 to 14:52 UTC, the discussion of simulation and WAF Threats, and the proposed changes to deployment at the end of the account. See contributing factors 2 and 4 and the first three follow-up items for completed work and target dates.

- Cloudflare · First alert · [Details of the Cloudflare outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=Three%20minutes%20later%20the%20first)

  John Graham-Cumming, July 12, 2019. The 13:45 UTC alert and the usual scope of a failed check.

- Cloudflare · Traffic · [Details of the Cloudflare outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=Some%20of%20these%20alerts%20hit%20my%20watch)

  Graham-Cumming describes what he learned on the way to his desk.

- Cloudflare · London · [Details of the Cloudflare outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=The%20London%20engineering%20team)

  The early suspicion of an attack and the meeting in London.

- Cloudflare · Live data · [Details of the Cloudflare outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=The%20Performance%20Team%20pulled)

  The performance team’s measurements, the trace and the error logs.

- Cloudflare · 14:02 · [Details of the Cloudflare outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=At%2014%3A02%20the%20entire%20team)

  The proposal to turn off the firewall across the network.

- Cloudflare · Access · [Details of the Cloudflare outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=But%20getting%20to%20the%20global)

  The difficulty of signing in to use the emergency switch.

- Cloudflare · Recovery · [Details of the Cloudflare outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=Eventually%2C%20a%20team%20member)

  The switch at 14:07 and the recovery of traffic by 14:09.

- Cloudflare · Testing · [Details of the Cloudflare outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=Then%20we%20moved%20on%20to%20restoring)

  The question that remained after all the rules had been disabled.

- Cloudflare · Simulation · [Details of the Cloudflare outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=This%20particular%20change%20was%20to%20be%20deployed)

  Why even a rule running in simulation needed to process traffic.

- Cloudflare · Test suite · [Details of the Cloudflare outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=What%20it%20didn%E2%80%99t%20do%20was%20test)

  What the rule tests measured and what they missed.

- Cloudflare · One city · [Details of the Cloudflare outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=in%20a%20single%20city%20using%20a%20subset)

  The rollout and rollback in one city with a subset of traffic.

- Cloudflare · 14:52 · [Details of the Cloudflare outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=At%2014%3A52%20we%20were)

  The time the firewall returned worldwide.

- Cloudflare · Follow-up · [Details of the Cloudflare outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/#:~:text=Manually%20inspecting%20all%203%2C868%20rules)

  The review separates the completed inspection of 3,868 rules from the planned changes to testing and rollout.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
