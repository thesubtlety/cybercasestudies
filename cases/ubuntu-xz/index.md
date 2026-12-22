# Ubuntu’s rebuild after the XZ backdoor

Ubuntu / Software supply chain / Release team / 2024

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/ubuntu-xz/)

In early April 2024 Ubuntu was about to invite a much larger group to try its next release. Developers could already download a new copy each day. Behind those downloads sat a staging area where packages waited for approval. [Ubuntu · April 2](https://discourse.ubuntu.com/t/xz-liblzma-security-update-post-2/43801/1)

Two days before the scheduled beta of Ubuntu 24.04, the team opened a bulletin with a question. Had a compromised library called liblzma made it into those daily downloads? [Ubuntu · April 2](https://discourse.ubuntu.com/t/xz-liblzma-security-update-post-2/43801/1) · [Release team · April 3](https://lists.ubuntu.com/archives/ubuntu-devel-announce/2024-April/001346.html)

“No,” the team wrote on April 2. The library, part of the XZ compression tools, had reached a staging area called noble-proposed. People who took software from there or installed the library by hand could have picked it up. It hadn’t reached any supported Ubuntu release. [Ubuntu · April 2](https://discourse.ubuntu.com/t/xz-liblzma-security-update-post-2/43801/1)

The team had already removed the library from the staging area. That left a harder question. A program can depend on other software while it’s being built. Which of the packages already built for Ubuntu 24.04 could the team still trust? [Ubuntu · April 2](https://discourse.ubuntu.com/t/xz-liblzma-security-update-post-2/43801/1)

A package could depend on another piece of software just while it was being built. Searching the finished downloads for one library would leave that history out. The release engineers needed a date from which they could vouch for the machines doing the building as well as for the results. [Ubuntu · April 2](https://discourse.ubuntu.com/t/xz-liblzma-security-update-post-2/43801/1)

Canonical drew the line at February 26, the day it said the malicious code had gone into XZ. It would rebuild every binary package made for Ubuntu 24.04 after that date, using fresh systems. On April 3 the release team moved the beta from April 4 to April 11. [Ubuntu · April 2](https://discourse.ubuntu.com/t/xz-liblzma-security-update-post-2/43801/1) · [Release team · April 3](https://lists.ubuntu.com/archives/ubuntu-devel-announce/2024-April/001346.html)

On April 11 an engineer working on the version for 64-bit PCs put a number to the work left before the final release. Fewer than 100 packages still needed their replacements moved into the release archive. [Foundations team · April 11](https://discourse.ubuntu.com/t/foundations-team-updates-thursday-2024-04-11/43892)

At 01:02 UTC on April 12, Steve Langasek wrote to the Ubuntu announcement list. The beta was available. [Release team · April 12](https://lists.ubuntu.com/archives/ubuntu-announce/2024-April/000300.html)

Background [The XZ Utils backdoor on Wikipedia](https://en.wikipedia.org/wiki/XZ_Utils_backdoor)

## Read alongside

[Two supply chain incidents at OpenAI](https://www.thesubtlety.com/cybercasestudies/cases/openai-rollout/)

OpenAI was still changing how computers installed software when a second compromised library arrived.

[Private package data and published releases at npm](https://www.thesubtlety.com/cybercasestudies/cases/npm/)

GitHub could compare the fingerprints of every version of every package on npm with the copies it expected to find there.

## Compare decisions

- [Supplier breaches →](https://www.thesubtlety.com/cybercasestudies/decisions/supplier-access/)

## Source notes

- Ubuntu · April 2 · [Xz/liblzma security update (post #2)](https://discourse.ubuntu.com/t/xz-liblzma-security-update-post-2/43801/1)

  The answers distinguish Ubuntu’s test archive, the daily installation images and supported releases. The final answer also addresses people who run their own mirrors. April 2. Compare the answers on daily images, the archive rebuild and who could still be affected.

- Release team · April 3 · [Noble Numbat Beta milestone delayed (xz/liblzma security update)](https://lists.ubuntu.com/archives/ubuntu-devel-announce/2024-April/001346.html)

  Łukasz Zemczak, writing for Ubuntu’s release team. The date applies to packages built for Noble Numbat. April 3. See the opening paragraph for the rebuild boundary and change to the beta schedule.

- Foundations team · April 11 · [Foundations Team Updates · Thursday 2024/04/11](https://discourse.ubuntu.com/t/foundations-team-updates-thursday-2024-04-11/43892)

  See post 7 by vorlon, under “Distro.” The migration count concerns amd64 packages. The next section describes separate work on the beta images.

- Release team · April 12 · [Ubuntu 24.04 LTS (Noble Numbat) Beta released](https://lists.ubuntu.com/archives/ubuntu-announce/2024-April/000300.html)

  Steve Langasek’s message to ubuntu-announce, 01:02 UTC. See the first paragraph. April 12 UTC. The announcement establishes availability of the beta.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
