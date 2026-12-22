# Cloudflare’s firewall outage and restart

Cloudflare / Web application firewall / Incident responders / 2019

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/firewall-return/)

Cloudflare’s web firewall checks requests on their way to customers’ sites. Engineers could try a new rule on real traffic and record what it would block while still allowing the requests through. [Cloudflare · Review](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

A test outside Cloudflare raised an alarm three minutes after Cloudflare put a new firewall rule into service on July 2, 2019. More tests failed. Alerts reached John Graham-Cumming’s watch in the middle of a meeting. On the way back to his desk, he heard from an engineering lead that Cloudflare had lost 80% of its traffic. The team initially suspected an attack. [Cloudflare · Review](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

The change had gone out at 13:42 UTC. The first alert came from one of hundreds of automated checks that approached Cloudflare from outside. Then the sites handling traffic in cities around the world began reporting that their processors were running out of capacity. [Cloudflare · Review](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

By 14:00 UTC, engineers had traced the load on their processors to the web application firewall. The change had passed the usual checks. The new rule was only supposed to simulate blocking, but it still ran against real traffic. [Cloudflare · Review](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

At 14:02 someone proposed switching the firewall off worldwide. Cloudflare had a way to do that. To reach the control panel, the engineers had to sign in through one of Cloudflare’s own services. That service was down. [Cloudflare · Review](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

At 14:07 the team switched off the web application firewall worldwide. Cloudflare’s other protections kept working. By 14:09 traffic and processor use looked normal again. [Cloudflare · Review](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

## One city

Before bringing the firewall back, the team took paying customers’ traffic out of one city. On a fraction of the traffic left there, they asked, in Graham-Cumming’s words, “was it really that particular change that caused the problem?” They also checked that rolling it back worked. [Cloudflare · Review](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

At 14:52 Cloudflare turned the firewall back on worldwide. The team had kept the ability to send new rules everywhere quickly because customers sometimes needed protection while they were still patching their own software. In its review Cloudflare proposed sending future rules out in stages, with an exception for active attacks. [Cloudflare · Review](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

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

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
