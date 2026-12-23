# Heartbleed and Cloudflare’s certificate replacements

Cloudflare / Web security / Security engineers / 2014

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/heartbleed/)

By the time Nick Sullivan and his colleagues at Cloudflare learned the name Heartbleed in April 2014, they had already patched their systems. A second job could take considerably longer. [Cloudflare · April 17](https://blog.cloudflare.com/the-heartbleed-aftermath-all-cloudflare-certificates-revoked-and-reissued/)

Cloudflare managed certificates for customers’ websites. If the flaw in OpenSSL had exposed the private key behind one of those certificates before the patch, the site would need a replacement. The company had to decide how quickly to arrange replacements across its network. [Cloudflare · April 11](https://blog.cloudflare.com/answering-the-critical-question-can-you-get-private-ssl-keys-using-heartbleed/)

Cloudflare’s engineers tried to reproduce that loss on a test server running their own combination of software. They came up empty. They thought it might even be impossible on their setup. Still, they were talking to the authorities that issued certificates for their customers’ sites. Replacing so many certificates at once could overwhelm the issuers. [Cloudflare · April 11](https://blog.cloudflare.com/answering-the-critical-question-can-you-get-private-ssl-keys-using-heartbleed/)

On Friday, April 11, Cloudflare put two plans in motion. It invited outsiders to test the engineers’ conclusion. While it waited for an answer, it began replacing the certificates in stages. [Cloudflare · April 11](https://blog.cloudflare.com/answering-the-critical-question-can-you-get-private-ssl-keys-using-heartbleed/) · [Cloudflare · April 17](https://blog.cloudflare.com/the-heartbleed-aftermath-all-cloudflare-certificates-revoked-and-reissued/)

About nine hours after the challenge went up, Fedor Indutny and Ilkka Mattila had each succeeded on the test server. Cloudflare added a correction above its original account. “It turns out we were wrong.” The company sped up the replacements. [Cloudflare · April 11](https://blog.cloudflare.com/answering-the-critical-question-can-you-get-private-ssl-keys-using-heartbleed/)

Cloudflare kept the challenge running for five days and received 8,000 submissions. The certificate work left its own public trace. Sullivan pointed readers to a chart tracking the withdrawal of old certificates across the internet. Cloudflare’s mass withdrawal showed up as a visible spike. [Cloudflare · April 17](https://blog.cloudflare.com/the-heartbleed-aftermath-all-cloudflare-certificates-revoked-and-reissued/)

On April 17 Cloudflare reported that it had revoked and replaced every certificate it managed or used itself. Customers who had supplied their own certificates still had to arrange replacements. They faced a decision under much the same uncertainty. The public result applied to a test server. It said nothing about the history of an individual customer’s key. [Cloudflare · April 17](https://blog.cloudflare.com/the-heartbleed-aftermath-all-cloudflare-certificates-revoked-and-reissued/) · [Cloudflare · April 11](https://blog.cloudflare.com/answering-the-critical-question-can-you-get-private-ssl-keys-using-heartbleed/)

Background [Heartbleed on Wikipedia](https://en.wikipedia.org/wiki/Heartbleed)

## Read alongside

[Retesting a bank’s ransomware defenses](https://www.thesubtlety.com/cybercasestudies/cases/bank-retest/)

At a bank, testers returned after a change. The second test ended so much earlier that the two runs were hard to compare.

[HashiCorp’s signing change and Terraform downloads](https://www.thesubtlety.com/cybercasestudies/cases/hashicorp/)

HashiCorp replaced a signing key without finding evidence that anyone had misused it. The next download would fail for some customers.

## Compare decisions

- [Adversarial assessments →](https://www.thesubtlety.com/cybercasestudies/decisions/adversarial-assessments/)

## Source notes

- Cloudflare · April 11 · [Answering the Critical Question · Cloudflare’s Heartbleed challenge](https://blog.cloudflare.com/answering-the-critical-question-can-you-get-private-ssl-keys-using-heartbleed/)

  See the original post below the update, especially the discussion of the strain on issuing authorities. The update records the names of the first two participants to succeed. April 11. The update appears above the original account. Compare the two accounts of the certificate replacement schedule.

- Cloudflare · April 17 · [The Heartbleed Aftermath · All CloudFlare certificates revoked and reissued](https://blog.cloudflare.com/the-heartbleed-aftermath-all-cloudflare-certificates-revoked-and-reissued/)

  See the account of the challenge and the certificate work beginning on the same Friday. April 17. The opening paragraphs distinguish managed certificates from customers’ custom certificates.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
