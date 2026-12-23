# A former state employee’s administrator account

U.S. state agency / Identity / Incident responders / 2024 report

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/state-accounts/)

At a U.S. state agency, an administrator could look after machines on the agency’s network and sensitive systems in Microsoft Azure. The same account could leave a different history in each place. [CISA and MS-ISAC · Review](https://www.cisa.gov/sites/default/files/2024-02/aa24-046a-threat-actor-leverages-compromised%20account-of%20former-employee.pdf#page=2)

Someone was offering documents about the agency’s computers and users for sale. The agency traced access to a former employee’s administrator account. It confirmed that it had left the account enabled when the employee departed. [CISA and MS-ISAC · Review](https://www.cisa.gov/sites/default/files/2024-02/aa24-046a-threat-actor-leverages-compromised%20account-of%20former-employee.pdf#page=2)

The agency disabled the account and took two associated servers offline. Responders attributed the activity to an unidentified intruder. They couldn’t confirm how that person had obtained the credentials. [CISA and MS-ISAC · Review](https://www.cisa.gov/sites/default/files/2024-02/aa24-046a-threat-actor-leverages-compromised%20account-of%20former-employee.pdf#page=2)

A second administrator account turned up in the investigation. The first had signed in to four services. This one had signed in to twelve. Its privileges extended into Azure. [CISA and MS-ISAC · Review](https://www.cisa.gov/sites/default/files/2024-02/aa24-046a-threat-actor-leverages-compromised%20account-of%20former-employee.pdf#page=2)

The agency changed the second account’s password and removed its administrator rights. Investigators from the U.S. Cybersecurity and Infrastructure Security Agency and the Multi-State Information Sharing and Analysis Center examined records from the cloud and the agency’s computers. [CISA and MS-ISAC · Review](https://www.cisa.gov/sites/default/files/2024-02/aa24-046a-threat-actor-leverages-compromised%20account-of%20former-employee.pdf#page=2)

The number of services alone couldn’t settle the question about Azure. An account with permission to administer the cloud environment could turn up in the agency’s own records without ever having been used in the cloud. The responders checked the Azure records separately. [CISA and MS-ISAC · Review](https://www.cisa.gov/sites/default/files/2024-02/aa24-046a-threat-actor-leverages-compromised%20account-of%20former-employee.pdf#page=2)

The investigators found no indication that the intruder had crossed into Azure. In February 2024 they reported that the agency had disabled unneeded administrator accounts and turned on multifactor authentication for all administrators. [CISA and MS-ISAC · Review](https://www.cisa.gov/sites/default/files/2024-02/aa24-046a-threat-actor-leverages-compromised%20account-of%20former-employee.pdf#page=2)

## Read alongside

[Cloudflare’s second investigation after the Okta breach](https://www.thesubtlety.com/cybercasestudies/cases/cloudflare/)

At Cloudflare, an alert a month later drew attention to a service account the team had thought nobody used.

[A former administrator’s access at Illuminate Education](https://www.thesubtlety.com/cybercasestudies/cases/illuminate/)

At Illuminate Education, investigators traced actual cloud access to credentials assigned to an administrator who had left years earlier.

## Compare decisions

- [Access after departure →](https://www.thesubtlety.com/cybercasestudies/decisions/offboarding/)

## Source notes

- CISA and MS-ISAC · Review · [Threat Actor Leverages Compromised Account of Former Employee to Access State Government Organization](https://www.cisa.gov/sites/default/files/2024-02/aa24-046a-threat-actor-leverages-compromised%20account-of%20former-employee.pdf#page=2)

  Joint advisory AA24-046A, February 15, 2024. Summary and overview on pp. 1–2, account status and response on pp. 3–4, and administrator protections on p. 7. If the PDF is restricted, search for the public copy of joint advisory AA24-046A, February 15, 2024.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
