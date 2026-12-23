# Microsoft’s rollout of multifactor sign-in by default

Microsoft / Identity protection / Product team / 2017–2023

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/entra-defaults/)

For an organization using Microsoft’s identity service, adding a second check at sign-in took two steps. An administrator had to enable it. Then each employee had to set it up. [Microsoft · Results](https://www.microsoft.com/en-us/security/blog/2023/11/06/automatic-conditional-access-policies-in-microsoft-entra-streamline-identity-protection/) · [Microsoft · Rollout](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/raising-the-baseline-security-for-all-organizations-in-the-world/3299048)

In 2017, Microsoft’s Nitika Gupta and Alex Weinert reported that just 0.7% of monthly active users used multifactor authentication. They counted second checks from other providers too. [Microsoft · Results](https://www.microsoft.com/en-us/security/blog/2023/11/06/automatic-conditional-access-policies-in-microsoft-entra-streamline-identity-protection/)

Microsoft made the feature free at every license level in 2018. Over the next year the figure reached 1.8%. Weinert put the pace in perspective. “At this rate, unless something changed, we wouldn’t reach 100 percent adoption for another 50 years.” [Microsoft · Results](https://www.microsoft.com/en-us/security/blog/2023/11/06/automatic-conditional-access-policies-in-microsoft-entra-streamline-identity-protection/)

In October 2019, Microsoft changed what happened if an administrator did nothing. New organizations got a set of protections called security defaults, including multifactor authentication. Customers who had signed up the day before could carry on exactly as before. [Microsoft · Rollout](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/raising-the-baseline-security-for-all-organizations-in-the-world/3299048) · [Microsoft · Results](https://www.microsoft.com/en-us/security/blog/2023/11/06/automatic-conditional-access-policies-in-microsoft-entra-streamline-identity-protection/)

For the next expansion Microsoft picked existing customers who had never touched their security settings. Starting in May 2022, their administrators could accept the change, delay it by up to 14 days or opt out. [Microsoft · Rollout](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/raising-the-baseline-security-for-all-organizations-in-the-world/3299048)

Once the setting changed, another clock started. Users had 14 days to register. An employee signing in got a prompt to set up the Authenticator app. An administrator with control over the whole organization was asked for a phone number too. [Microsoft · Rollout](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/raising-the-baseline-security-for-all-organizations-in-the-world/3299048)

By November 2023, more than 94% of the existing organizations reached so far had kept the defaults. How many people actually used a second check? Across Microsoft Entra, Weinert put that figure at just over 37%. The rollout was still underway. [Microsoft · Results](https://www.microsoft.com/en-us/security/blog/2023/11/06/automatic-conditional-access-policies-in-microsoft-entra-streamline-identity-protection/)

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
