# Facebook’s investigation of the View As breach

Facebook / Identity / Platform security / 2018

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/facebook/)

Facebook’s View As feature let someone check a profile from another person’s point of view. If you wanted to know which photos a particular friend could see, you could look at the page as that friend. The preview was supposed to be read-only. [Facebook · security update](https://about.fb.com/news/2018/09/security-update/)

In September 2018, Facebook’s security team saw an unusual spike in video uploads. By September 25 it had traced the activity to an attack. [Irish Data Protection Commission · 2024](https://www.dataprotection.ie/en/dpc-guidance/decisions/inquiries-meta-platforms-ireland-limited-token-breach) · [Facebook · 12 Oct 2018](https://about.fb.com/news/2018/10/update-on-security-issue/)

The connection between uploads and a privacy setting took three bugs to explain. Pedro Canahuati, a Facebook engineering executive, described how a birthday greeting still offered a video upload inside a read-only preview. The software issued a sign-in token for the person whose view of the page was being shown. [Facebook · security update](https://about.fb.com/news/2018/09/security-update/)

Facebook fixed the flaw and turned off View As for review. Engineers believed nearly 50 million accounts were affected and reset the tokens that kept those people signed in. [Facebook · security update](https://about.fb.com/news/2018/09/security-update/)

They had another list to consider. Someone had looked up a further 40 million accounts through View As in the preceding year. Facebook reset those tokens as a precaution too. Around 90 million people would have to sign in again. [Facebook · security update](https://about.fb.com/news/2018/09/security-update/)

## October 12

On October 12 Facebook said the attackers had stolen tokens for about 30 million people. They read names and contact details for 15 million and additional profile details for another 14 million. “For 1 million people, the attackers did not access any information.” [Facebook · 12 Oct 2018](https://about.fb.com/news/2018/10/update-on-security-issue/)

For the group of 14 million, that could include a history of recent movements. Facebook listed the last ten places where a person had checked in or been tagged, along with details such as hometown, workplace and birth date where people had supplied them. [Facebook · 12 Oct 2018](https://about.fb.com/news/2018/10/update-on-security-issue/)

On May 14, 2019, Facebook said it was bringing back the option to see a profile as the public saw it. The company said that version had been unaffected and was “significantly more popular” than the option to preview the profile as a specific person. [Facebook · security update](https://about.fb.com/news/2018/09/security-update/)

In May 2021, a federal judge approved a settlement in a lawsuit over the breach. One of the promises Facebook made concerned apps that held on to permissions they no longer used. If an app went 90 days without using a permission tied to an access token, Facebook agreed to remove that permission automatically. [US District Court · Settlement order](https://law.justia.com/cases/federal/district-courts/california/candce/3%3A2018cv05982/332800/349/)

In December 2024, Ireland’s Data Protection Commission put the number of accounts accessed worldwide at about 29 million. The much larger group who had to sign in again reflected how broadly Facebook had drawn the precaution in the first days. [Irish Data Protection Commission · 2024](https://www.dataprotection.ie/en/dpc-guidance/decisions/inquiries-meta-platforms-ireland-limited-token-breach)

ATT&CK context · [Stealing credentials · Credential Access (TA0006)](https://attack.mitre.org/tactics/TA0006/)

## Decisions in this case

### Which profile preview to restore

**Before the suspension**

People could check how their profile looked to the public or pick a particular person and see it through that person’s eyes. Facebook suspended the whole feature during the review. [Facebook · security update](https://about.fb.com/news/2018/09/security-update/)

**May 2019**

Facebook announced the return of the public preview alone. The company said that version had escaped the flaw and that far more people used it. [Facebook · security update](https://about.fb.com/news/2018/09/security-update/)

## Read alongside

[Coinbase’s investigation of two Firefox vulnerabilities](https://www.thesubtlety.com/cybercasestudies/cases/coinbase/)

Coinbase’s responders saw two Firefox flaws in a single incident. Mozilla gave them different ratings and issued two updates.

[Private package data and published releases at npm](https://www.thesubtlety.com/cybercasestudies/cases/npm/)

GitHub knew someone had copied private software. It still had to check whether the packages people installed from npm had changed.

## Compare decisions

- [Combined exposures →](https://www.thesubtlety.com/cybercasestudies/decisions/combined-exposures/)
- [Impact assessment →](https://www.thesubtlety.com/cybercasestudies/decisions/impact/)

## Source notes

- Facebook · security update · [Security Update](https://about.fb.com/news/2018/09/security-update/)

  September 28, 2018. See the opening precautions, Pedro Canahuati’s explanation of three interacting bugs and the May 14, 2019 amendment to the third precaution.

- Facebook · 12 Oct 2018 · [An Update on the Security Issue](https://about.fb.com/news/2018/10/update-on-security-issue/)

  The paragraphs breaking the 30 million tokens into groups of 15 million, 14 million and one million distinguish different levels of information access.

- Irish Data Protection Commission · 2024 · [Inquiries into Meta Platforms Ireland Limited (Token Breach)](https://www.dataprotection.ie/en/dpc-guidance/decisions/inquiries-meta-platforms-ireland-limited-token-breach)

  Decision of December 12, 2024. The opening account identifies the video upload signal and the approximate number of accounts accessed worldwide.

- US District Court · Settlement order · [Adkins v. Facebook, Inc. · Final settlement approval](https://law.justia.com/cases/federal/district-courts/california/candce/3%3A2018cv05982/332800/349/)

  Northern District of California, No. C 18-05982 WHA, May 6, 2021. Judge William Alsup’s order, p. 2, items 2, 5 and 6. The court lists Facebook’s commitments. The order gives no count of permissions later removed. Text reproduced by Justia. If the reproduction is unavailable, look up Adkins v. Facebook, Inc., 3:18-cv-05982-WHA, May 6, 2021, final settlement approval, p. 2.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
