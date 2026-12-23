# Google’s switch from one-time codes to security keys

Google / Workforce identity / Security engineers / 2014–2018

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/google-keys/)

To get a one-time code at Google, an employee usually touched a small USB device. With the replacement Google had in mind, employees would still touch a USB device when they signed in. [Juan Lang and colleagues · Google](https://css.csail.mit.edu/6.5660/2026/readings/u2f-fc.pdf#page=14)

The difference was who checked the address of the sign-in page. If an employee mistook a convincing imitation for Google’s page and entered the code, the imitation got it. [Juan Lang and colleagues · Google](https://css.csail.mit.edu/6.5660/2026/readings/u2f-fc.pdf#page=14)

With a security key the browser and the key check which site is asking. Juan Lang and his colleagues reported that the two devices cost about the same. In the rollout, though, Google issued a key for each computer. That meant buying roughly two keys per employee. [Juan Lang and colleagues · Google](https://css.csail.mit.edu/6.5660/2026/readings/u2f-fc.pdf#page=14)

The extra purchases were easy to count. To measure time saved, the researchers sampled two days of sign-ins during the changeover. Employees using keys got through the whole process faster. Frequent users had more chances to appear in that sample. [Juan Lang and colleagues · Google](https://css.csail.mit.edu/6.5660/2026/readings/u2f-fc.pdf#page=14)

The researchers also counted how often someone had to try again. In the period they studied, 3% of attempts with one-time codes failed. They recorded no failed attempts with keys in that period. [Juan Lang and colleagues · Google](https://css.csail.mit.edu/6.5660/2026/readings/u2f-fc.pdf#page=14)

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
