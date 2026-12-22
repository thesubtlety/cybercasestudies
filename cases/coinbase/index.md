# Coinbase’s investigation of two Firefox vulnerabilities

Coinbase / Financial services / Incident responders / 2019

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/coinbase/)

In May 2019 a group of Coinbase employees began receiving correspondence about university research. By the time the security team examined one employee’s computer in June, there was a conversation stretching back several weeks to reconstruct. [Coinbase · August 8](https://www.coinbase.com/blog/responding-to-firefox-0-days-in-the-wild)

Coinbase’s security chief, Philip Martin, said the team began investigating on June 17, 2019, after “both a report from an employee and automated alerts.” On the employee’s computer, one detail stood out. Firefox had started another program. [Coinbase · August 8](https://www.coinbase.com/blog/responding-to-firefox-0-days-in-the-wild)

More than a dozen employees had received an email in May that appeared to come from a university research administrator. A follow-up on June 17 led to an attack. Investigators found two Firefox flaws at work. In combination, they could put the computer itself under someone else’s control. [Coinbase · August 8](https://www.coinbase.com/blog/responding-to-firefox-0-days-in-the-wild)

The security team went back to the first messages, sent on May 30. Even the link in the example Martin published was harmless at that point. There had been several exchanges before the employee received a link to the page that caused the problem. [Coinbase · August 8](https://www.coinbase.com/blog/responding-to-firefox-0-days-in-the-wild)

The team looked for the same signs on other machines and found none. Responders revoked the credentials on the employee’s computer and locked the employee’s accounts. Once they believed they had contained the incident, they sent Mozilla the evidence. [Coinbase · August 8](https://www.coinbase.com/blog/responding-to-firefox-0-days-in-the-wild)

## June 18 and 20

On June 18, Mozilla released Firefox 67.0.3 to fix the flaw it rated critical. Anyone who installed it that day had another update waiting two days later. Firefox 67.0.4 fixed the second flaw, which Mozilla rated high. Coinbase had seen both in the same attack. [Mozilla · June 18](https://www.mozilla.org/en-US/security/advisories/mfsa2019-18/) · [Mozilla · June 20](https://www.mozilla.org/en-US/security/advisories/mfsa2019-19/) · [Coinbase · August 8](https://www.coinbase.com/blog/responding-to-firefox-0-days-in-the-wild)

Martin said his team eventually identified more than 200 people the attackers had targeted. Responders tracked down their employers to warn them. Martin didn’t say how many computers across those organizations had been compromised. [Coinbase · August 8](https://www.coinbase.com/blog/responding-to-firefox-0-days-in-the-wild)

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
