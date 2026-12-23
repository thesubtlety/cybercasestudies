# Ubuntu’s fixes for four printing vulnerabilities

Ubuntu / Operating systems / Distribution maintainer / 2024–2025

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/ubuntu-print/)

An office print server and a laptop running Ubuntu could use the same printing software. Turn off automatic printer discovery and the server would still have its list of printers. Someone arriving at a different office with the laptop might have no list at all. [Canonical · September 2024](https://ubuntu.com/blog/cups-remote-code-execution-vulnerability-fix-available)

On September 26, 2024, Canonical’s Luci Stanescu described four flaws that could work together in CUPS, Ubuntu’s printing software. Disabling discovery looked particularly attractive on a print server. People could carry on printing. [Canonical · September 2024](https://ubuntu.com/blog/cups-remote-code-execution-vulnerability-fix-available)

But on Ubuntu, changing the configuration by hand could keep a later automatic upgrade from finishing. A temporary measure could get in the way of the repair. Stanescu recommended applying the updates and reserved the manual change for systems that couldn’t yet be updated. [Canonical · September 2024](https://ubuntu.com/blog/cups-remote-code-execution-vulnerability-fix-available)

The security team explained how it had covered all four reports. For Ubuntu releases in standard long-term support, the fixes for three flaws also addressed the fourth. The September update to printer discovery disabled an older way of finding printers. In October, the team removed support for it entirely. [Canonical · September 2024](https://ubuntu.com/blog/cups-remote-code-execution-vulnerability-fix-available) · [Ubuntu · September 26](https://ubuntu.com/security/notices/USN-7042-1) · [Ubuntu · October 9](https://ubuntu.com/security/notices/USN-7042-2)

Even the number of updates depended on the age of the installation. For releases in extended security maintenance, Canonical listed fixes for just two of the flaws as sufficient to address the combined problem. An administrator comparing the notices side by side would see different lists for the same risk. [Canonical · September 2024](https://ubuntu.com/blog/cups-remote-code-execution-vulnerability-fix-available)

The fourth report still had its own number, CVE-2024-47177. In a note referring to January 7, 2025, an Ubuntu maintainer listed the three fixes that covered it and ended with “Marking as ignored.” [Ubuntu · security tracker](https://ubuntu.com/security/CVE-2024-47177)

On May 12, 2025, the public record changed too. The fourth number was rejected as a duplicate. The entry for it sent readers back to the other three. [CVE Program · Rejection record](https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2024/47xxx/CVE-2024-47177.json)

## Read alongside

[Facebook’s investigation of the View As breach](https://www.thesubtlety.com/cybercasestudies/cases/facebook/)

Facebook fixed three interacting bugs, then had to decide which version of a feature it could bring back.

[Coinbase’s investigation of two Firefox vulnerabilities](https://www.thesubtlety.com/cybercasestudies/cases/coinbase/)

Mozilla issued a second Firefox update two days after the first. Coinbase’s responders had seen both flaws in one incident.

## Compare decisions

- [Combined exposures →](https://www.thesubtlety.com/cybercasestudies/decisions/combined-exposures/)

## Source notes

- Canonical · September 2024 · [CUPS Remote Code Execution Vulnerability Fix Available](https://ubuntu.com/blog/cups-remote-code-execution-vulnerability-fix-available)

  Luci Stanescu, September 26, with an October update. The opening explains how fixes for CVE-2024-47076, CVE-2024-47175 and CVE-2024-47176 addressed CVE-2024-47177. The coverage for extended maintenance differs. See also the discussion of automatic updates.

- Ubuntu · September 26 · [Ubuntu security notice USN-7042-1 · Printer discovery](https://ubuntu.com/security/notices/USN-7042-1)

  September 26, 2024. The last sentence under “Details” describes disabling support for the older protocol.

- Ubuntu · October 9 · [Ubuntu security notice USN-7042-2 · Revised fix](https://ubuntu.com/security/notices/USN-7042-2)

  October 9, 2024. The first paragraph under “Details” distinguishes removing support from disabling it. The notice lists the releases covered.

- Ubuntu · security tracker · [Ubuntu security team notes · CVE-2024-47177](https://ubuntu.com/security/CVE-2024-47177)

  See the note from mdeslaur referring to January 7, 2025, and the later description. The entry was updated on May 14, 2025.

- CVE Program · Rejection record · [CVE-2024-47177 · Rejected as a duplicate](https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2024/47xxx/CVE-2024-47177.json)

  May 12, 2025. The official record lists the rejection date under dateRejected and all three earlier identifiers under rejectedReasons.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
