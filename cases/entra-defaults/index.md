# Microsoft’s rollout of multifactor sign-in by default

Microsoft / Identity protection / Product team / 2017–2023

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/entra-defaults/)

Microsoft could offer a second check at sign-in to every organization using its identity service. A customer administrator still had to choose to turn it on, and each user had to set it up. [Microsoft · Results](https://www.microsoft.com/en-us/security/blog/2023/11/06/automatic-conditional-access-policies-in-microsoft-entra-streamline-identity-protection/) · [Microsoft · Rollout](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/raising-the-baseline-security-for-all-organizations-in-the-world/3299048)

In 2017, Microsoft’s Nitika Gupta and Alex Weinert reported that just 0.7% of monthly active users used multifactor authentication. They counted second checks from other providers too. [Microsoft · Results](https://www.microsoft.com/en-us/security/blog/2023/11/06/automatic-conditional-access-policies-in-microsoft-entra-streamline-identity-protection/)

Microsoft made the feature free at every license level in 2018. Over the next year the figure reached 1.8%. Weinert put the pace in perspective. “At this rate, unless something changed, we wouldn’t reach 100 percent adoption for another 50 years.” [Microsoft · Results](https://www.microsoft.com/en-us/security/blog/2023/11/06/automatic-conditional-access-policies-in-microsoft-entra-streamline-identity-protection/)

In October 2019, Microsoft began switching on a set of protections called security defaults for new customer organizations. Those protections included multifactor authentication. Organizations that had signed up earlier kept their existing settings. [Microsoft · Rollout](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/raising-the-baseline-security-for-all-organizations-in-the-world/3299048) · [Microsoft · Results](https://www.microsoft.com/en-us/security/blog/2023/11/06/automatic-conditional-access-policies-in-microsoft-entra-streamline-identity-protection/)

In May 2022, Microsoft began going back to older organizations that had left their security settings untouched. Administrators could accept, delay for up to 14 days or opt out. Once the protections were on, users had a separate 14 days to register. [Microsoft · Rollout](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/raising-the-baseline-security-for-all-organizations-in-the-world/3299048)

The prompts reached different people at different times. An employee signing in after the change was asked to register with the Authenticator app. An administrator with control over the whole organization was asked for a phone number too. The employee’s registration period began only once the organization’s settings had changed. [Microsoft · Rollout](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/raising-the-baseline-security-for-all-organizations-in-the-world/3299048)

By November 2023, Weinert reported that more than 94% of the existing organizations reached so far had kept the defaults on. The rollout was still underway. The 1.8% figure measured use by people. The 94% figure measured a choice by organizations. [Microsoft · Results](https://www.microsoft.com/en-us/security/blog/2023/11/06/automatic-conditional-access-policies-in-microsoft-entra-streamline-identity-protection/)

## Read alongside

[Phishing texts and hardware keys at Cloudflare](https://www.thesubtlety.com/cybercasestudies/cases/cloudflare-sms/)

At Cloudflare, responders could see where the second check stopped a sign-in after the password passed.

[1Password’s November 2026 production breach](https://www.thesubtlety.com/cybercasestudies/cases/onepassword-release/)

After moving to GitHub, 1Password enforced code review across the company. Its release rules still varied from one repository to the next.

## Compare decisions

- [Inherited settings →](https://www.thesubtlety.com/cybercasestudies/decisions/inherited-settings/)

## Source notes

- Microsoft · Results · [Automatic Conditional Access policies in Microsoft Entra streamline identity protection](https://www.microsoft.com/en-us/security/blog/2023/11/06/automatic-conditional-access-policies-in-microsoft-entra-streamline-identity-protection/)

  Alex Weinert, Microsoft Security Blog, November 6, 2023. Read the account of the 2017 Ignite presentation through the 2022 expansion, before the section on automatic rollout. The 94% figure applies only to organizations reached in that expansion.

- Microsoft · Rollout · [Raising the Baseline Security for all Organizations in the World](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/raising-the-baseline-security-for-all-organizations-in-the-world/3299048)

  Alex Weinert, Microsoft Entra Blog, May 25, 2022. Opening announcement and the paragraphs around the administrator and user notices describing the October 2019 cutoff and the two grace periods. If Community Hub restricts access, search the Microsoft Entra Blog for Alex Weinert’s May 25, 2022 post on security defaults.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
