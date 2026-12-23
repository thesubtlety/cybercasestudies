# FireEye’s discovery of the SolarWinds breach

FireEye / Software supply chain / Security team / 2020

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/fireeye/)

An employee working from home at FireEye needed a phone to confirm a sign-in. Getting a new handset meant registering it with the company. [Mandia · 60 Minutes](https://www.cbsnews.com/news/solarwinds-hack-russia-cyberattack-60-minutes-2021-02-14/)

In late November 2020, FireEye’s security team got an alert about a second phone on one employee’s account. As chief executive Kevin Mandia later told Congress, the team saw this sort of thing whenever a popular phone came out. Both devices could now receive the employee’s sign-in codes. [Mandia · House testimony](https://oversightdemocrats.house.gov/imo/media/doc/Mandia%20Testimony.pdf#page=2)

Someone on the security team called the employee. Mandia recalled the question for 60 Minutes. “Hey, did you actually register a second device on our network?” [Mandia · 60 Minutes](https://www.cbsnews.com/news/solarwinds-hack-russia-cyberattack-60-minutes-2021-02-14/)

“No. It wasn’t, it wasn’t me.” [Mandia · 60 Minutes](https://www.cbsnews.com/news/solarwinds-hack-russia-cyberattack-60-minutes-2021-02-14/)

Investigators found that someone had been inside FireEye’s network and taken tools its red team used to test customers’ defenses. On December 8, FireEye went public with the theft. [Mandia · House testimony](https://oversightdemocrats.house.gov/imo/media/doc/Mandia%20Testimony.pdf#page=2)

FireEye still didn’t know how the intruder had got in or whether anyone would use the stolen tools. It released more than 500 ways to detect or block their use while the investigation continued. [Mandia · House testimony](https://oversightdemocrats.house.gov/imo/media/doc/Mandia%20Testimony.pdf#page=2)

As the investigators worked backward, the earliest signs kept leading to a server running software from SolarWinds. Mandia told interviewer Bill Whitaker what the team decided to do. “Tear the thing apart.” [Mandia · 60 Minutes](https://www.cbsnews.com/news/solarwinds-hack-russia-cyberattack-60-minutes-2021-02-14/)

FireEye’s engineers examined the software itself. They found that malicious code had arrived in updates to Orion, a product SolarWinds supplied to other organizations too. FireEye notified SolarWinds on December 12. The next day it published the information other customers could use to check their own networks. [Mandia · House testimony](https://oversightdemocrats.house.gov/imo/media/doc/Mandia%20Testimony.pdf#page=2)

The CBS account put the reach of the update at about 18,000 government and private networks. Each of those organizations faced a further question. Once the software arrived on its network, what had anyone done with it? [Mandia · 60 Minutes](https://www.cbsnews.com/news/solarwinds-hack-russia-cyberattack-60-minutes-2021-02-14/)

Background [The SolarWinds breach on Wikipedia](https://en.wikipedia.org/wiki/2020_United_States_federal_government_data_breach)

## Read alongside

[The unexpected Okta administrator report at 1Password](https://www.thesubtlety.com/cybercasestudies/cases/onepassword/)

At 1Password the employee got the warning directly. It said they had requested a list of administrators. The first logs from the supplier gave the team reason to look elsewhere.

## Compare decisions

- [Supplier breaches →](https://www.thesubtlety.com/cybercasestudies/decisions/supplier-access/)

## Source notes

- Mandia · House testimony · [Prepared statement of Kevin Mandia on the SolarWinds investigation](https://oversightdemocrats.house.gov/imo/media/doc/Mandia%20Testimony.pdf#page=2)

  Kevin Mandia, “Prepared Statement,” February 26, 2021. See p. 2 for the registration and the December 8 disclosure. Page 3 describes the investigation of the Orion software and the two notifications that followed. February 26, pp. 2–3. Follow the second phone, December 8 disclosure and December 12 notification.

- Mandia · 60 Minutes · [SolarWinds · How Russian spies hacked US government departments](https://www.cbsnews.com/news/solarwinds-hack-russia-cyberattack-60-minutes-2021-02-14/)

  Bill Whitaker’s interview with Kevin Mandia, February 14, 2021. Mandia recalls the call to the employee and answers how the team traced the intrusion to SolarWinds.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
