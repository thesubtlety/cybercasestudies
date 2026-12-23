# HashiCorp’s signing change and Terraform downloads

HashiCorp / Software supply chain / Software publisher / 2021

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/hashicorp/)

Two teams could be running the same version of Terraform on the day HashiCorp replaced a key it used to sign software releases. One could keep working as usual. The other might have trouble the very next time it installed an extension. [HashiCorp · Bulletin](https://discuss.hashicorp.com/t/hcsec-2021-12-codecov-security-event-and-hashicorp-gpg-key-exposure/23512) · [HashiCorp · Terraform](https://discuss.hashicorp.com/t/terraform-updates-for-hcsec-2021-12/23570)

After a security incident at Codecov, HashiCorp checked which of its software builds used the affected service. Only some did. Those builds exposed the key HashiCorp used to sign the files customers relied on to check downloads. [HashiCorp · Bulletin](https://discuss.hashicorp.com/t/hcsec-2021-12-codecov-security-event-and-hashicorp-gpg-key-exposure/23512)

HashiCorp’s investigators found no evidence that anyone had used the key without permission. The company revoked it anyway, issued a replacement, checked the releases already available and signed them again. [HashiCorp · Bulletin](https://discuss.hashicorp.com/t/hcsec-2021-12-codecov-security-event-and-hashicorp-gpg-key-exposure/23512)

The company could leave several other systems alone. Its separate signatures for Mac applications, Windows programs and Linux packages were unaffected. [HashiCorp · Bulletin](https://discuss.hashicorp.com/t/hcsec-2021-12-codecov-security-event-and-hashicorp-gpg-key-exposure/23512)

Terraform automatically checked the signature when it installed an extension, called a provider. HashiCorp could replace a signature on its download site. The copy of Terraform on a customer’s machine would still be checking with the old key. [HashiCorp · Bulletin](https://discuss.hashicorp.com/t/hcsec-2021-12-codecov-security-event-and-hashicorp-gpg-key-exposure/23512) · [HashiCorp · Terraform](https://discuss.hashicorp.com/t/terraform-updates-for-hcsec-2021-12/23570)

## Two teams on the same version

HashiCorp’s advice had two rows for Terraform 0.12.0 through 0.12.30. The difference was a choice customers had made about upgrades. A team that had pinned its providers to particular versions could keep working and update Terraform before it next changed providers. [HashiCorp · Terraform](https://discuss.hashicorp.com/t/terraform-updates-for-hcsec-2021-12/23570)

A team that took new releases as they arrived could fail the signature check on its next install. Terraform 0.12.31 carried the new key. HashiCorp didn’t say how many customers actually saw an error. [HashiCorp · Terraform](https://discuss.hashicorp.com/t/terraform-updates-for-hcsec-2021-12/23570)

HashiCorp issued updates across five branches of Terraform, from 0.11 through 0.15. A team tied to an older branch could pick up the newer verification key without moving all its projects to the latest branch at the same time. [HashiCorp · Terraform](https://discuss.hashicorp.com/t/terraform-updates-for-hcsec-2021-12/23570)

## Read alongside

[Two supply chain incidents at OpenAI](https://www.thesubtlety.com/cybercasestudies/cases/openai-rollout/)

At OpenAI, two incidents weeks apart brought a software change on employee devices back under scrutiny.

[Cloudflare support tickets exposed through Drift](https://www.thesubtlety.com/cybercasestudies/cases/drift-access/)

Cloudflare found a different kind of authority in the text of support tickets that a connected service could read.

## Compare decisions

- [Trusted systems →](https://www.thesubtlety.com/cybercasestudies/decisions/trusted-systems/)

## Source notes

- HashiCorp · Bulletin · [HCSEC-2021-12 - Codecov Security Event and HashiCorp GPG Key Exposure](https://discuss.hashicorp.com/t/hcsec-2021-12-codecov-security-event-and-hashicorp-gpg-key-exposure/23512)

  April 2021. “Exposure of HashiCorp GPG Key” covers scope, release checks, replacement, unaffected signing systems and automatic verification by Terraform.

- HashiCorp · Terraform · [Terraform Updates for HCSEC-2021-12](https://discuss.hashicorp.com/t/terraform-updates-for-hcsec-2021-12/23570)

  April 2021. Impact on Terraform and the table under “What should I do as a Terraform 0.X user?” Compare the two entries for 0.12.0 through 0.12.30.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
