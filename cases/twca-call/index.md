# TWCA’s overnight response to a server alert

TWCA / Certificate services / Certificate authority / 2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/twca-call/)

TWCA is a certificate authority. Before it vouches for a website’s identity, staff and software process an application. In October 2026 a monitoring company watched for trouble on one of the servers doing that work. [TWCA · Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

At 11:52 p.m. on October 26, the monitoring provider phoned TWCA’s security staff. It had spotted unusual activity on the application server. [TWCA · Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

Eighteen minutes later, at 12:10 a.m., security sent the details to operations to assess. The provider had spoken to a person. Security needed no such confirmation from operations. TWCA had no rule for which overnight warnings required immediate action and, once the message went out, “no mechanism to detect the delay in handling.” [TWCA · Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

## The next morning

Operations began handling the alert at 6:58 a.m., six hours and 48 minutes after the message. By 7:09 the team suspected unauthorized access. At 7:24 it isolated the server. [TWCA · Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

The investigation led back to a service TWCA had scheduled for retirement in May. It was still running. When TWCA rebuilt the server, it also removed the old service from the standby machine that was offline. [TWCA · Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

The database logs gave investigators a second account of the hours between the phone call and the start of work. The first queries came at 12:02 a.m., eight minutes before security sent its message. At 1:58 a.m., while that message was still waiting, the intruder returned. [TWCA · Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

## The certificate checks

On the afternoon of October 28, the company investigating the incident told TWCA the intruder had obtained the database credentials. The server had been isolated for more than a day. TWCA still couldn’t rule out the possibility that someone had used it to issue certificates. [TWCA · Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

At 4:15 p.m. TWCA stopped issuing new certificates. Staff checked all 553 certificates issued since the start of October 26, matching each one to an application and a transaction. They found no unauthorized or incorrectly issued certificates. At 9:07 p.m. TWCA started issuing them again. [TWCA · Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

TWCA had rehearsed incident response. None of its exercises had put a call through outside business hours. Nor had the team timed either of the waits that were now visible in its records, from a warning to confirmation and from confirmation to isolation. [TWCA · Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

## December 2026

On December 10, TWCA introduced rules for identifying high-risk alerts and deciding whom to call. Outside business hours, those alerts now go directly to the first person on a list. If the person doesn’t acknowledge the alert within 30 minutes, it goes to the next person. Calls continue until someone answers. [TWCA · December 11](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c9)

A week later, on December 17, TWCA reported that its first after-hours exercise was still being planned. [TWCA · December 17](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c10)

## From the overnight call to the certificate checks

Reconstructed timeline · 2026 · UTC+08:00

The first call concerned unusual activity on a server. TWCA reconstructed the two periods of database activity later, from the logs. [Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

**Oct 26 23:52** · The monitoring company phoned TWCA’s security team. [Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

**Oct 27 00:02** · The intruder began querying the database. The first visit ended at 00:05. [Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

**00:10** · Security sent the alert to operations for assessment. There was no deadline for acknowledging it. [Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

**01:58** · The intruder returned to the database for another five minutes. [Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

**06:58** · Operations began work on the alert, six hours and 48 minutes after security sent it. [Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

**07:09** · The team suspected someone had gained unauthorized access. [Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

**07:24** · TWCA isolated the server. It reported seeing no further unauthorized activity. [Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

**Oct 28 15:00** · Forensic investigators told TWCA the intruder had obtained database credentials. TWCA still had to establish whether anyone had used that access to issue certificates. [Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

**16:15** · TWCA stopped issuing certificates while it checked the records. It could still revoke existing certificates. [Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

**21:07** · TWCA resumed issuing certificates. All 553 certificates it checked matched applications on file. [Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

## Decisions in this case

### Who had to acknowledge an overnight warning

**October 27**

Security staff passed the message to operations at 00:10. Nobody had to confirm receipt within a set time. Operations began handling it at 06:58. [TWCA · Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

**December 10**

TWCA said it had assigned a call order for high-risk alerts. After 30 minutes without acknowledgment the call goes to the next person. As of December 17 the team had yet to run its after-hours exercise. [TWCA · December 11](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c9) · [TWCA · December 17](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c10)

### When a service dropped out of the inventory

TWCA had marked the service for retirement in May. The team used that plan to decide which software belonged in its inventory. It stopped watching for warnings about a component while the service was still running. In December TWCA was still drafting a new retirement procedure. [TWCA · Incident report](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2) · [TWCA · December 17](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c10)

## Read alongside

[SEPA’s overnight response to ransomware](https://www.thesubtlety.com/cybercasestudies/cases/sepa-call/)

In Scotland the next contacts were unreachable for hours, but the responder already had authority to begin containment.

## Compare decisions

- [On-call escalation →](https://www.thesubtlety.com/cybercasestudies/decisions/on-call-escalation/)

## Source notes

- TWCA · Incident report · [Unauthorized access to an RA server](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c2)

  Mozilla Bugzilla 2086949, comment 2. In “Timeline”, compare October 26–27 with the October 28 forensic update at 15:00. “Impact” describes the 553 certificates, the checks and the pause from 16:15 to 21:07. Contributing factors 1 and 3 cover the inventory and the handoff. Times are local to TWCA (UTC+8).

- TWCA · December 11 · [Weekly update · Alert classification and on-call escalation](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c9)

  Comment 9 records completion on December 10, 2026. Read the description of automatic calling alongside the 30-minute acknowledgement requirement in action item 10.

- TWCA · December 17 · [Weekly update · Exercise status](https://bugzilla.mozilla.org/show_bug.cgi?id=2086949#c10)

  Comment 10, action item 11. The after-hours exercise was still being planned on December 17, 2026. Action item 3 still lists the service retirement procedure as a draft.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
