# Private package data and published releases at npm

GitHub and npm / Supply chain / Registry operator / 2022

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/npm/)

Developers use npm to publish software and install other people’s work. A private project has a catalog entry as well as the software itself. The catalog can give away what a team has built even when nobody has copied its code. [GitHub · 26 May–2 Jun 2022](https://github.blog/news-insights/company-news/npm-security-update-oauth-tokens/)

In April 2022, GitHub investigators learned that an intruder had taken a backup from npm. It described every private package on the service as of April 7, 2021, down to its release history and installation instructions. The packages themselves were missing from the backup. [GitHub · 26 May–2 Jun 2022](https://github.blog/news-insights/company-news/npm-security-update-oauth-tokens/)

Inside that year-old backup was an older archive still. It contained usernames, email addresses and password hashes dating to 2015 for roughly 100,000 npm users. Investigators had to account separately for the date of the backup and the age of the records inside it. [GitHub · 26 May–2 Jun 2022](https://github.blog/news-insights/company-news/npm-security-update-oauth-tokens/)

The intruder had also taken a much newer inventory. It listed the names and versions of private packages as of April 10, 2022. Then there was the code itself. GitHub found that the intruder had copied some private packages belonging to two organizations. It notified both. [GitHub · 26 May–2 Jun 2022](https://github.blog/news-insights/company-news/npm-security-update-oauth-tokens/)

For people installing software, the important copy was the one still on npm. GitHub checked activity logs and compared the digital fingerprints of “all versions of all packages.” The team said it was confident the intruder had neither changed a published package nor added a new version to an existing one. [GitHub · 26 May–2 Jun 2022](https://github.blog/news-insights/company-news/npm-security-update-oauth-tokens/)

ATT&CK context · [Taking data out · Exfiltration (TA0010)](https://attack.mitre.org/tactics/TA0010/)

## Decisions in this case

### Resetting passwords from a seven-year-old list

The archive dated to 2015. By March 2022 npm had already introduced email verification for accounts without two-factor authentication. When investigators found the old records in the stolen backup, GitHub reset the affected users’ passwords and began emailing them. [GitHub · 26 May–2 Jun 2022](https://github.blog/news-insights/company-news/npm-security-update-oauth-tokens/)

## Read alongside

[Ubuntu’s rebuild after the XZ backdoor](https://www.thesubtlety.com/cybercasestudies/cases/ubuntu-xz/)

Ubuntu’s engineers had to decide which packages to rebuild after a compromised library reached their test archive.

[Facebook’s investigation of the View As breach](https://www.thesubtlety.com/cybercasestudies/cases/facebook/)

Facebook’s investigators worked out whose profile information someone had read after millions of people had already been signed out.

## Compare decisions

- [Impact assessment →](https://www.thesubtlety.com/cybercasestudies/decisions/impact/)

## Source notes

- GitHub · 26 May–2 Jun 2022 · [npm security update on the stolen OAuth tokens](https://github.blog/news-insights/company-news/npm-security-update-oauth-tokens/)

  “Unauthorized access to npm infrastructure” dates the backup and inventory separately. Its last two paragraphs distinguish private copies from the integrity checks on published versions. The discussion of the 2015 archive and the notifications section describe password resets.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
