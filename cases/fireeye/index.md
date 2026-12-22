# FireEye’s discovery of the SolarWinds breach

FireEye / Software supply chain / Security team / 2020

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/fireeye/)

At FireEye, employees working from home used a phone to confirm a sign-in. Getting a new handset meant registering it with the company. In late 2020 a member of the security team decided to check one of those registrations. [Mandia · 60 Minutes](https://www.cbsnews.com/news/solarwinds-hack-russia-cyberattack-60-minutes-2021-02-14/)

In late November 2020, FireEye’s security team got an alert about a second phone on an employee’s account. Both phones could receive the codes the employee needed to sign in. FireEye’s chief executive, Kevin Mandia, told Congress that registrations like this were common whenever a popular new phone came out. [Mandia · House testimony](https://oversightdemocrats.house.gov/imo/media/doc/Mandia%20Testimony.pdf#page=2)

Someone on the security team called the employee. Mandia recalled the question for 60 Minutes. “Hey, did you actually register a second device on our network?” [Mandia · 60 Minutes](https://www.cbsnews.com/news/solarwinds-hack-russia-cyberattack-60-minutes-2021-02-14/)

“No. It wasn’t, it wasn’t me.” [Mandia · 60 Minutes](https://www.cbsnews.com/news/solarwinds-hack-russia-cyberattack-60-minutes-2021-02-14/)

Investigators found that someone had been inside FireEye’s network and taken some of the tools its red team used to test customers’ defenses. On December 8, FireEye went public with the theft. Its investigators still had to find out how the intruder got in. [Mandia · House testimony](https://oversightdemocrats.house.gov/imo/media/doc/Mandia%20Testimony.pdf#page=2)

As the team worked back through the evidence, the earliest signs kept leading to a server running software from SolarWinds. Mandia told interviewer Bill Whitaker what the team decided to do. “Tear the thing apart.” [Mandia · 60 Minutes](https://www.cbsnews.com/news/solarwinds-hack-russia-cyberattack-60-minutes-2021-02-14/)

FireEye’s engineers examined the software itself. They found that malicious code had arrived in updates to Orion, a product SolarWinds supplied to other organizations too. FireEye notified SolarWinds on December 12. The next day it published the information other customers could use to check their own networks. [Mandia · House testimony](https://oversightdemocrats.house.gov/imo/media/doc/Mandia%20Testimony.pdf#page=2)

The group with a reason to check grew overnight. The CBS account put the reach of the affected update at about 18,000 government and private networks. That was a count of the networks the software had reached. Establishing what someone had done at any one of them took a separate investigation. [Mandia · 60 Minutes](https://www.cbsnews.com/news/solarwinds-hack-russia-cyberattack-60-minutes-2021-02-14/)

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
