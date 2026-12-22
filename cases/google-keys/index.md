# Google’s switch from one-time codes to security keys

Google / Workforce identity / Security engineers / 2014–2018

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/google-keys/)

Google wanted an extra check when employees signed in with their passwords. A small device employees already carried could give them a code. Google was considering replacing it with another device that looked remarkably similar. [Juan Lang and colleagues · Google](https://css.csail.mit.edu/6.5660/2026/readings/u2f-fc.pdf#page=14)

The most common way for an employee to get a one-time code was to touch a USB device. A person could then give that code to a fake sign-in page by mistake. [Juan Lang and colleagues · Google](https://css.csail.mit.edu/6.5660/2026/readings/u2f-fc.pdf#page=14)

Google chose security keys because they tied the second factor to the real site. Juan Lang and his colleagues reported that a key cost about as much as the old USB device. But Google allotted a key to each computer. That worked out to roughly two keys per employee, and the hardware bill went up. [Juan Lang and colleagues · Google](https://css.csail.mit.edu/6.5660/2026/readings/u2f-fc.pdf#page=14)

During the changeover, the researchers compared the time employees spent signing in. Over the two days they sampled, staff using keys got through the whole sign-in faster. People who signed in frequently had more chances to appear in the sample. [Juan Lang and colleagues · Google](https://css.csail.mit.edu/6.5660/2026/readings/u2f-fc.pdf#page=14)

The researchers also counted attempts that failed. In the period they studied, 3% of sign-ins using one-time codes failed. They recorded no failures with security keys in that period. Each failed attempt meant another wait for someone trying to start work. [Juan Lang and colleagues · Google](https://css.csail.mit.edu/6.5660/2026/readings/u2f-fc.pdf#page=14)

The support desk had a longer view. During the rollout, requests for help per employee rose a little and then fell. The old codes generated more support work throughout the periods the team could compare. A change of ticketing systems left a gap in the records for keys. [Juan Lang and colleagues · Google](https://css.csail.mit.edu/6.5660/2026/readings/u2f-fc.pdf#page=14)

By the end of the study new hires no longer received the old devices. The support team estimated that the switch saved “thousands of hours per year.” The researchers judged the extra hardware worth buying. [Juan Lang and colleagues · Google](https://css.csail.mit.edu/6.5660/2026/readings/u2f-fc.pdf#page=14)

## July 2018

Google began requiring keys across its workforce in early 2017. In July 2018 a spokesperson told Brian Krebs that Google had seen “no reported or confirmed account takeovers” since introducing keys. The statement covered work accounts through the date of the interview. [Brian Krebs · KrebsOnSecurity](https://krebsonsecurity.com/2018/07/google-security-keys-neutralized-employee-phishing/)

## Read alongside

[Phishing texts and hardware keys at Cloudflare](https://www.thesubtlety.com/cybercasestudies/cases/cloudflare-sms/)

Cloudflare’s sign-in records show what happened when employees handed over passwords during a real phishing campaign.

[Cybersecurity spending at Australian Gas Networks](https://www.thesubtlety.com/cybercasestudies/cases/agn-security/)

Australian Gas Networks had to justify a million dollars in additional protection before it could point to any operating results.

## Compare decisions

- [Security investment →](https://www.thesubtlety.com/cybercasestudies/decisions/security-investment/)

## Source notes

- Juan Lang and colleagues · Google · [Security Keys · Practical Cryptographic Second Factors for the Modern Web](https://css.csail.mit.edu/6.5660/2026/readings/u2f-fc.pdf#page=14)

  Financial Cryptography 2016, section 6.3, PDF pp. 12–15. Figures 6 and 7 cover different time windows. See “Support Cost” and “Hardware Cost” for the missing data and allocation per computer.

- Brian Krebs · KrebsOnSecurity · [Google · Security Keys Neutralized Employee Phishing](https://krebsonsecurity.com/2018/07/google-security-keys-neutralized-employee-phishing/)

  July 23, 2018. The opening paragraphs date the workforce requirement. The account takeover observation comes from a Google spokesperson.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
