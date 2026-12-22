# Cloudflare support tickets exposed through Drift

Cloudflare / Customer support / Service provider / 2025

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/drift-access/)

Cloudflare used Salesforce to keep customer support correspondence. Another service, Drift, was connected to that account. For customers describing a technical fault, the distinction between writing a message and attaching a file might seem small. [Cloudflare · Incident report](https://blog.cloudflare.com/response-to-salesloft-drift-incident)

On August 23, 2025, Salesforce and Salesloft notified Cloudflare about unusual activity involving Drift, a service with access to Cloudflare’s Salesforce account. Salesloft had disconnected Drift from Salesforce for its customers three days earlier. Cloudflare hadn’t known that the action concerned its own data. [Cloudflare · Incident report](https://blog.cloudflare.com/response-to-salesloft-drift-incident)

By August 25, Cloudflare had widened its response. The team disabled the Drift account, removed the supplier’s software and disconnected other services that could reach Salesforce. [Cloudflare · Incident report](https://blog.cloudflare.com/response-to-salesloft-drift-incident)

Salesforce held customer support requests. Cloudflare didn’t ask customers to send passwords or keys. But someone describing a problem could paste a log or an access token straight into the message. [Cloudflare · Incident report](https://blog.cloudflare.com/response-to-salesloft-drift-incident)

The investigators established that the intruder had taken case text and contact details. Attachments were outside the material taken. The team searched what was in the messages for credentials that could still authorize actions on customer accounts. [Cloudflare · Incident report](https://blog.cloudflare.com/response-to-salesloft-drift-incident)

For example, the same log could have been supplied two ways. A copy pasted into the body of a reply went with the stolen correspondence. A copy sent only as an attachment fell outside it. The subject lines went with the messages too. [Cloudflare · Incident report](https://blog.cloudflare.com/response-to-salesloft-drift-incident)

Over the next four days, Cloudflare began reconnecting other services with fresh credentials. Investigators checked the potential exposures and replaced Cloudflare tokens as they found them. In all, they replaced 104 API tokens. By the time of its report, the team had seen no suspicious activity tied to those tokens. [Cloudflare · Incident report](https://blog.cloudflare.com/response-to-salesloft-drift-incident)

On September 2, Cloudflare notified affected customers by email and through its dashboard. It advised customers to treat anything they had shared in the case text as compromised. [Cloudflare · Incident report](https://blog.cloudflare.com/response-to-salesloft-drift-incident)

## Decisions in this case

### Replacing credentials for connected services

**Before the warning**

Drift could reach Cloudflare’s Salesforce account. Salesloft disconnected it on August 20. Other services still had connections of their own. [Cloudflare · Incident report](https://blog.cloudflare.com/response-to-salesloft-drift-incident)

**During recovery**

Cloudflare disconnected the other integrations too. It issued fresh credentials and set up weekly replacements for those services. The 104 Cloudflare API tokens found in customer messages were a separate group. [Cloudflare · Incident report](https://blog.cloudflare.com/response-to-salesloft-drift-incident)

## Read alongside

[Cloudflare’s second investigation after the Okta breach](https://www.thesubtlety.com/cybercasestudies/cases/cloudflare/)

In an earlier incident, Cloudflare found an account it had left alone because the team thought nobody used it.

[Blocking compromised eMudhra certificates in Firefox](https://www.thesubtlety.com/cybercasestudies/cases/mozilla-trust/)

Mozilla could block a set of certificates in Firefox within hours, then had to reach software that shared its list of trusted issuers.

## Compare decisions

- [Trusted systems →](https://www.thesubtlety.com/cybercasestudies/decisions/trusted-systems/)

## Source notes

- Cloudflare · Incident report · [The impact of the Salesloft Drift breach on Cloudflare and our customers](https://blog.cloudflare.com/response-to-salesloft-drift-incident)

  September 2025. Opening scope and “Cloudflare’s response and remediation,” then the dated entries for August 20, 23, 25, 26–29 and September 2. The second response priority describes weekly rotation for connected services.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
