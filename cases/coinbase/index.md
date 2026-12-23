# Coinbase’s investigation of two Firefox vulnerabilities

Coinbase / Financial services / Incident responders / 2019

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/coinbase/)

The email came from the University of Cambridge’s own domain. The sender wrote about research that fit the recipient’s background. On May 30, 2019, more than a dozen employees at Coinbase received a message like it. [Coinbase · August 8](https://www.coinbase.com/blog/responding-to-firefox-0-days-in-the-wild)

On June 17, Coinbase’s security team began investigating after “both a report from an employee and automated alerts,” according to security chief Philip Martin. Looking at the employee’s computer, the team saw Firefox start a command shell. There was no reason for the browser to do that in the course of reading a web page. [Coinbase · August 8](https://www.coinbase.com/blog/responding-to-firefox-0-days-in-the-wild)

The investigators traced the activity to a link in a follow-up email that morning. Two Firefox flaws used together had put the computer itself within reach. [Coinbase · August 8](https://www.coinbase.com/blog/responding-to-firefox-0-days-in-the-wild)

They went back to the May correspondence. The link in the first message Martin published had been harmless. Weeks of conversation could separate an introduction from the message that put a computer at risk. [Coinbase · August 8](https://www.coinbase.com/blog/responding-to-firefox-0-days-in-the-wild)

The team looked for the same signs on other machines and found none. Responders revoked the credentials on the employee’s computer and locked the employee’s accounts. Once they believed they had contained the incident, they sent Mozilla the evidence. [Coinbase · August 8](https://www.coinbase.com/blog/responding-to-firefox-0-days-in-the-wild)

## June 18 and 20

On June 18, Mozilla released Firefox 67.0.3 to fix the flaw it rated critical. Anyone who installed it that day had another update waiting two days later. Firefox 67.0.4 fixed the second flaw, which Mozilla rated high. Coinbase had seen both in the same attack. [Mozilla · June 18](https://www.mozilla.org/en-US/security/advisories/mfsa2019-18/) · [Mozilla · June 20](https://www.mozilla.org/en-US/security/advisories/mfsa2019-19/) · [Coinbase · August 8](https://www.coinbase.com/blog/responding-to-firefox-0-days-in-the-wild)

Martin’s team eventually identified more than 200 people targeted across organizations and tracked down their employers to warn them. Only about five people had received the dangerous link, by Martin’s estimate. He didn’t give a count of computers compromised. [Coinbase · August 8](https://www.coinbase.com/blog/responding-to-firefox-0-days-in-the-wild)

## Read alongside

[Ubuntu’s fixes for four printing vulnerabilities](https://www.thesubtlety.com/cybercasestudies/cases/ubuntu-print/)

Ubuntu’s security team could account for a fourth vulnerability report by pointing to fixes for the other three.

## Compare decisions

- [Combined exposures →](https://www.thesubtlety.com/cybercasestudies/decisions/combined-exposures/)

## Source notes

- Coinbase · August 8 · [Responding to Firefox 0-days in the wild](https://www.coinbase.com/blog/responding-to-firefox-0-days-in-the-wild)

  Philip Martin, August 8, 2019. See the opening timeline, the account of the two flaws and “Our response.” The search used the signs known to the team at the time. The wider count concerns people targeted across organizations.

- Mozilla · June 18 · [Firefox 67.0.3 and ESR 60.7.1 · MFSA 2019-18](https://www.mozilla.org/en-US/security/advisories/mfsa2019-18/)

  June 18, 2019. Mozilla rated CVE-2019-11707 critical and credited Samuel Groß and Coinbase Security. See the fixed releases and the note on targeted attacks.

- Mozilla · June 20 · [Firefox 67.0.4 and ESR 60.7.2 · MFSA 2019-19](https://www.mozilla.org/en-US/security/advisories/mfsa2019-19/)

  June 20, 2019. Mozilla rated CVE-2019-11708 high and credited Coinbase Security. The description qualifies the impact when other flaws are present.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
