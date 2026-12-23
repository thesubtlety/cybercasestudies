# Phishing texts and hardware keys at Cloudflare

Cloudflare / Workforce identity / Incident responders / 2022 incident

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/cloudflare-sms/)

Cloudflare had two ways of finding out about a website that passed itself off as the company. It watched for new domains resembling its own. It also invited employees to report anything that looked suspicious. [Cloudflare · August 2022](https://blog.cloudflare.com/2022-07-sms-phishing-attacks/)

More than nine out of ten employee reports turned out to involve no threat. On July 20, 2022, the difference between the two ways of finding a site came down to a matter of minutes. [Cloudflare · August 2022](https://blog.cloudflare.com/2022-07-sms-phishing-attacks/)

Cloudflare’s timeline puts the first texts at 22:49 UTC. They looked like company sign-in requests and went to at least 76 employees and even some family members. By 22:50 employees were reporting them to security. [Cloudflare · August 2022](https://blog.cloudflare.com/2022-07-sms-phishing-attacks/)

Someone had registered the domain at 22:13. Cloudflare’s automated watch depended on the publication of new .com registrations. In the 37 minutes between registration and the first employee reports, the name had yet to appear in that feed. [Cloudflare · August 2022](https://blog.cloudflare.com/2022-07-sms-phishing-attacks/)

By 22:52 the security team had confirmed that company devices blocked the site. At 22:58 it warned everyone by chat and email. Three employees had entered their credentials on the fake page. Had anyone managed to use them? [Cloudflare · August 2022](https://blog.cloudflare.com/2022-07-sms-phishing-attacks/)

Responders matched the recipients against the sign-in logs. They saw that “the correct password was used, but the second factor could not be verified.” The employees’ hardware keys were tied to the real site. The team reset the exposed credentials and cleared active sessions. [Cloudflare · August 2022](https://blog.cloudflare.com/2022-07-sms-phishing-attacks/)

ATT&CK context · [Stealing credentials · Credential Access (TA0006)](https://attack.mitre.org/tactics/TA0006/)

## Decisions in this case

### How Cloudflare responded to the three employees

Responders started scans on the devices of the three people who entered their passwords. Cloudflare said none of the three received a reprimand. The company wanted employees who made mistakes to feel safe telling the security team what had happened. [Cloudflare · August 2022](https://blog.cloudflare.com/2022-07-sms-phishing-attacks/)

### When the website block took effect

Cloudflare’s web filter recognized the new domain and blocked it. Some employees had already clicked. When the intruder tried the passwords, the hardware keys those employees already used for sign-in stopped the attempt. [Cloudflare · August 2022](https://blog.cloudflare.com/2022-07-sms-phishing-attacks/)

## Read alongside

[A canary token alert at Grafana Labs](https://www.thesubtlety.com/cybercasestudies/cases/grafana-canary/)

At Grafana, a decoy raised the alarm. Responders still had to check that the real credentials no longer worked.

[How employees reported simulated phishing](https://www.thesubtlety.com/cybercasestudies/cases/workplace-phishing/)

The workplace study counted employees who reported a simulated phish immediately after taking a risky action.

## Compare decisions

- [Phishing defenses →](https://www.thesubtlety.com/cybercasestudies/decisions/phishing-defenses/)
- [Attack path interruption →](https://www.thesubtlety.com/cybercasestudies/decisions/attack-path-interruption/)

## Source notes

- Cloudflare · August 2022 · [The mechanics of a sophisticated phishing scam and how we stopped it](https://blog.cloudflare.com/2022-07-sms-phishing-attacks/)

  See the opening paragraphs on routine reports and family members, the sign-in log review and the response timeline. The timeline says 22:49 UTC for sending and 22:50 for employee reports. The opening narrative uses 22:50 for the start. See response steps 1 and 2 for the timing of the block and the device scans, then the third lesson on reporting mistakes.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
