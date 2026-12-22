# MapRoulette’s review of exposed user data

MapRoulette / Open source / Maintainer / 2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/maproulette/)

Volunteers use MapRoulette to find small errors in OpenStreetMap and correct them. Granting the service permission to edit the map lets it put a volunteer’s name on a change. [Jake Low · MapRoulette](https://community.openstreetmap.org/t/maproulette-security-incident-october-2026/148566)

On October 7, 2026, Jake Low found that MapRoulette could expose email addresses and the tokens it used to make those edits. Someone with a volunteer’s token could make changes under that person’s name. [Jake Low · MapRoulette](https://community.openstreetmap.org/t/maproulette-security-incident-october-2026/148566)

Low took MapRoulette offline. He revoked the OpenStreetMap tokens issued to the application, signed everyone out and fixed the flaws. The service was down for about 15 hours. [Jake Low · MapRoulette](https://community.openstreetmap.org/t/maproulette-security-incident-october-2026/148566)

Only after the fixes did Low review the web server and application logs. They covered September 8 to October 7. He found no sign of malicious use in them. [Jake Low · MapRoulette](https://community.openstreetmap.org/t/maproulette-security-incident-october-2026/148566)

One entry did show an application running into a flaw. A third-party app had submitted an update to a task with an empty credential. Low examined the circumstances and judged it an ordinary programming mistake. A record of a bug being triggered had survived, even though he found no evidence of anyone deliberately taking advantage of it. [Jake Low · MapRoulette](https://community.openstreetmap.org/t/maproulette-security-incident-october-2026/148566)

Low put the dates in perspective for the community. “The logs only go back 29 days, but the vulnerabilities existed for years.” He couldn’t rule out earlier abuse. [Jake Low · MapRoulette](https://community.openstreetmap.org/t/maproulette-security-incident-october-2026/148566)

Low told ordinary users they had nothing to do. For people who ran tools that relied on MapRoulette’s old API keys, reopening the site left a problem. The service had stopped accepting those keys. [Jake Low · MapRoulette](https://community.openstreetmap.org/t/maproulette-security-incident-october-2026/148566)

## Decisions in this case

### Retiring the old keys

**Before the outage**

Some contributors used keys to run tools outside the MapRoulette website. A key could also be stored in a contributor’s OpenStreetMap preferences. [Jake Low · MapRoulette](https://community.openstreetmap.org/t/maproulette-security-incident-october-2026/148566)

**When the site returned**

MapRoulette had stopped accepting all its old keys. A contributor could still see a key in OpenStreetMap preferences and use the website again, yet the same key would fail in an outside tool. [Jake Low · MapRoulette](https://community.openstreetmap.org/t/maproulette-security-incident-october-2026/148566)

## Read alongside

[GitHub’s investigation of a flaw in code uploads](https://www.thesubtlety.com/cybercasestudies/cases/github-push/)

GitHub could match every recorded use on its hosted service to the researchers who reported the flaw.

[Estimating the reach of Cloudbleed](https://www.thesubtlety.com/cybercasestudies/cases/cloudbleed/)

Cloudflare had deleted older requests but could still check hourly traffic totals and software crashes for the missing months.

## Compare decisions

- [Log retention →](https://www.thesubtlety.com/cybercasestudies/decisions/log-retention/)

## Source notes

- Jake Low · MapRoulette · [MapRoulette security incident – October 2026](https://community.openstreetmap.org/t/maproulette-security-incident-october-2026/148566)

  Jake Low, OpenStreetMap Community Forum, October 9, 2026. Opening post, “Summary”, “Server log analysis”, “Actions taken” and “Impact on users”. The review followed the fixes.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
