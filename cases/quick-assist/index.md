# A false support call using Microsoft Quick Assist

InfoGuard / Workplace security / Employee and responders / 2025 report

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/quick-assist/)

Microsoft Quick Assist lets someone at a distance see and control a computer with its user’s agreement. At an organization that later called in InfoGuard, an employee had a very visible reason to welcome help. [InfoGuard · Incident response](https://www.infoguard.ch/en/blog/csirt-analyzes-fake-support-anttack-via-teams)

An employee’s inbox filled with more than 2,000 messages. Someone called on Microsoft Teams, knew the details of the flood and offered to fix it. The employee gave the caller control of his computer. [InfoGuard · Incident response](https://www.infoguard.ch/en/blog/csirt-analyzes-fake-support-anttack-via-teams)

The caller tried to install what looked like a spam filter. The employee watched the attempts fail, one after another. He began to doubt that the caller worked in support. About 40 minutes into the call, he ended both the conversation and the remote session. [InfoGuard · Incident response](https://www.infoguard.ch/en/blog/csirt-analyzes-fake-support-anttack-via-teams)

He called his own IT team. Staff changed his password and isolated the computer. [InfoGuard · Incident response](https://www.infoguard.ch/en/blog/csirt-analyzes-fake-support-anttack-via-teams)

## After the call

When InfoGuard’s responders checked the Teams records, they found the name “Help Desk Manager” on a call from outside the organization. On the employee’s computer, the record of programs he had used showed Microsoft Quick Assist starting about three minutes into the call. It was the only recorded use on that device. [InfoGuard · Incident response](https://www.infoguard.ch/en/blog/csirt-analyzes-fake-support-anttack-via-teams)

The staff looking at the computer could account for the start of the remote session. The people looking after the network had a puzzle. The organization had a rule blocking remote access tools, and nobody had needed to lift it to let this call through. [InfoGuard · Incident response](https://www.infoguard.ch/en/blog/csirt-analyzes-fake-support-anttack-via-teams)

The web filter had allowed Quick Assist under a broader rule for Microsoft services that the company relied on for Microsoft 365. The same filter turned away requests to file-sharing sites later in the session. [InfoGuard · Incident response](https://www.infoguard.ch/en/blog/csirt-analyzes-fake-support-anttack-via-teams)

The caller had also tried to install a second remote access tool. That was where the employee’s ordinary account permissions mattered. He could let someone share the screen, but he couldn’t install new software. [InfoGuard · Incident response](https://www.infoguard.ch/en/blog/csirt-analyzes-fake-support-anttack-via-teams)

The sign-in records showed what happened as soon as the call ended. Someone began trying to get into the employee’s Office 365 account. InfoGuard describes the attempts without reporting a successful sign-in. [InfoGuard · Incident response](https://www.infoguard.ch/en/blog/csirt-analyzes-fake-support-anttack-via-teams)

## Read alongside

[Tracing a bank customer’s missing €21,000](https://www.thesubtlety.com/cybercasestudies/cases/attic-review/)

After a caller used AnyDesk in a fraud, the investigator used a second remote session to recover a record of the payment.

## Compare decisions

- [Remote support →](https://www.thesubtlety.com/cybercasestudies/decisions/remote-support/)

## Source notes

- InfoGuard · Incident response · [CSIRT warns · New wave of cyberattacks via Teams fake support](https://www.infoguard.ch/en/blog/csirt-analyzes-fake-support-anttack-via-teams)

  Asger Deleuran Strunk, September 1, 2025. Opening account and figures 3–5 on the caller, timing and filter. See figures 7–9 and the surrounding text for the failed installation, blocked transfers, call duration and sign-in attempts. The article dates the report only.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
