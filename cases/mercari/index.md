# Mercari’s passkey rollout and account recovery

Mercari / Account security / Product managers / 2022–2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/mercari/)

A single Mercari account could give a customer access to both a marketplace and a payment service. For customers signing in with a password, a one-time code sent by text gave Mercari another way to check who was there. [Mercari interview](https://careers.mercari.com/en/mercan/articles/52225/) · [Tatsuya Karino · 2025](https://engineering.mercari.com/en/blog/entry/20251106-mercari-phishing-resistant-accounts-with-passkey/)

After phishing incidents in 2022, Mercari’s product managers took another look at the codes. Keisuke Tanaka recalled that even with them, his team couldn’t stop every scam. [Mercari interview](https://careers.mercari.com/en/mercan/articles/52225/)

Tanaka told management that sending those codes cost several hundred million yen a year. Then he asked them to consider a hypothetical loss. If Mercari reimbursed customers ¥100 million after a phishing campaign, he estimated it would take roughly ¥1 billion in merchandise sales to earn that money back. [Mercari interview](https://careers.mercari.com/en/mercan/articles/52225/)

The team chose passkeys, which let customers sign in by unlocking a device. Kotaro Oi recalled how the team set a target of ten million registrations. Mercari had about twenty million monthly users. The team hoped that protecting half of them would make Mercari a less attractive target. [Mercari interview](https://careers.mercari.com/en/mercan/articles/52225/)

When the team set the goal, two million people had registered. At 200,000 to 300,000 registrations a month, Oi expected it to take three years to reach ten million. The team anticipated another phishing campaign in 2025. It wanted to get there in one. [Mercari interview](https://careers.mercari.com/en/mercan/articles/52225/)

Mercari began requiring people to sign in to use the app. It offered passkeys as a way to make that faster, including a reminder after customers signed in by text. The team gave priority to Merpay customers who kept balances or used credit. [Mercari interview](https://careers.mercari.com/en/mercan/articles/52225/)

## A change of phone

By March 3, 2025, more than ten million people had registered. In June, Tanaka explained why Mercari still wanted a way to use the app without a passkey. A customer who switched phones could get locked out. Mercari engineer Tatsuya Karino put the wait for help at “days or even weeks” in some cases. [Mercari interview](https://careers.mercari.com/en/mercan/articles/52225/) · [Tatsuya Karino · 2025](https://engineering.mercari.com/en/blog/entry/20251106-mercari-phishing-resistant-accounts-with-passkey/)

Registering a passkey had changed the kind of account the customer held. The old password and text code stopped working. Mercari also ruled out a sign-in link by email because someone could be tricked into handing it over. For a customer who lost the passkey, that left a person at the support desk to verify their identity. [Tatsuya Karino · 2025](https://engineering.mercari.com/en/blog/entry/20251106-mercari-phishing-resistant-accounts-with-passkey/)

Mercari gave customers a way to prove their identity with Japan’s My Number card and register a replacement passkey themselves. By September it counted 10.9 million passkey accounts. Passkeys accounted for 31.6% of sign-ins. [Tatsuya Karino · 2025](https://engineering.mercari.com/en/blog/entry/20251106-mercari-phishing-resistant-accounts-with-passkey/)

## July 2026

In July 2026 Karino reported that financial losses from large-scale phishing were “effectively zero” where Mercari required passkeys. Where customers had a choice, he said losses fell sharply as adoption grew. He gave no loss totals for either group. [Tatsuya Karino · 2026](https://engineering.mercari.com/en/blog/entry/20260730-bridging-the-gap-between-passwords-and-passkeys-with-risk-based-authentication/)

Karino also saw customers abandon services when they couldn’t register. Others got locked out and contacted support. [Tatsuya Karino · 2026](https://engineering.mercari.com/en/blog/entry/20260730-bridging-the-gap-between-passwords-and-passkeys-with-risk-based-authentication/)

By then Mercari had reconsidered the email link it once ruled out. Some customers who registered a passkey could lose the password option and still get back in by email. For accounts that met Mercari’s risk threshold, the email option disappeared too. [Tatsuya Karino · 2026](https://engineering.mercari.com/en/blog/entry/20260730-bridging-the-gap-between-passwords-and-passkeys-with-risk-based-authentication/)

## Decisions in this case

### What a customer could recover

By July 2026 a customer who had lost a passkey and access to both email and phone could prove identity with a My Number card or an identity document and a selfie. Mercari let the customer restore contact details and register a passkey. Recovery left the password disabled. [Tatsuya Karino · 2026](https://engineering.mercari.com/en/blog/entry/20260730-bridging-the-gap-between-passwords-and-passkeys-with-risk-based-authentication/)

## Read alongside

[Google’s switch from one-time codes to security keys](https://www.thesubtlety.com/cybercasestudies/cases/google-keys/)

Google paid more for hardware and followed the work that reached its support desk during the switch.

## Compare decisions

- [Security investment →](https://www.thesubtlety.com/cybercasestudies/decisions/security-investment/)

## Source notes

- Mercari interview · [Over 10 Million Passkey-Authenticated Users! The Story Behind the Success and the Future of Security Measures](https://careers.mercari.com/en/mercan/articles/52225/)

  June 5, 2025. The introduction dates the ten million registrations to March 3. Keisuke Tanaka describes the annual SMS bill and a hypothetical reimbursement. Kotaro Oi gives the original target and monthly pace. See also their closing discussion of changing devices.

- Tatsuya Karino · 2025 · [Mercari’s Phishing-Resistant Accounts with Passkey](https://engineering.mercari.com/en/blog/entry/20251106-mercari-phishing-resistant-accounts-with-passkey/)

  November 6, 2025. See the account recovery discussion and the September registration count. The share of logins uses a different denominator.

- Tatsuya Karino · 2026 · [Bridging the Gap Between Passwords and Passkeys with Risk-Based Authentication](https://engineering.mercari.com/en/blog/entry/20260730-bridging-the-gap-between-passwords-and-passkeys-with-risk-based-authentication/)

  July 30, 2026. The opening recap separates financial losses where passkeys were required and optional. The conclusion describes the gradual transition. The table of account types and the login and recovery sections explain when an email link stayed available and what recovery restored.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
