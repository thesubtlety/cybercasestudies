# TWCA’s overnight response to a server alert

TWCA / Certificate services / Certificate authority / 2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/twca-call/)

TWCA is a certificate authority. Before it vouches for a website’s identity, staff and software process an application. In October 2026 a monitoring company watched for trouble on one of the servers doing that work. [TWCA · Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

At 11:52 p.m. on October 26, the monitoring provider phoned TWCA’s security staff. It had spotted unusual activity on the application server. [TWCA · Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

TWCA had no criteria for deciding which overnight warnings required immediate action. At 12:10 a.m. security sent the details to operations for assessment. As TWCA later put it, there was “no mechanism to detect the delay in handling” once the message went out. [TWCA · Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

## The next morning

Operations began handling the alert at 6:58 a.m., six hours and 48 minutes after the message. By 7:09 the team suspected unauthorized access. At 7:24 it isolated the server. [TWCA · Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

Investigators later traced the activity to an old service that TWCA had scheduled for retirement in May. It was still running. The intruder had queried a database during the night. TWCA’s review of issuance records found no unauthorized or incorrectly issued certificates. [TWCA · Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

The timestamps put two periods of database activity inside the wait. The first began at 12:02 a.m., while security was still preparing its message. The second began at 1:58 a.m., nearly two hours after the handoff to operations. [TWCA · Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

TWCA’s earlier exercises had never tested a call outside business hours. They hadn’t measured the time from the first warning to confirmation or from confirmation to isolation. [TWCA · Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

## December 2026

On December 10, TWCA introduced rules for identifying high-risk alerts and deciding whom to call. Outside business hours, those alerts now go directly to the first person on a list. If the person doesn’t acknowledge the alert within 30 minutes, it goes to the next person. Calls continue until someone answers. [TWCA · December 11](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c9)

A week later, on December 17, TWCA reported that its first after-hours exercise was still being planned. [TWCA · December 17](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c10)

## Read alongside

[SEPA’s overnight response to ransomware](https://www.thesubtlety.com/cybercasestudies/cases/sepa-call/)

In Scotland the next contacts were unreachable for hours, but the responder already had authority to begin containment.

## Compare decisions

- [On-call escalation →](https://www.thesubtlety.com/cybercasestudies/decisions/on-call-escalation/)

## Source notes

- TWCA · Incident report · [Unauthorized access to an RA server](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

  Mozilla Bugzilla 2086949, comment 2. See “Timeline”, contributing factor 3 and the impact assessment. TWCA uses local time, UTC+8.

- TWCA · December 11 · [Weekly update · Alert classification and on-call escalation](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c9)

  Comment 9 records completion on December 10, 2026. Read the description of automatic calling alongside the 30-minute acknowledgement requirement in action item 10.

- TWCA · December 17 · [Weekly update · Exercise status](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c10)

  Comment 10, action item 11. The after-hours exercise was still being planned on December 17, 2026.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
