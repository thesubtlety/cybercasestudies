# Isolating font rendering in Firefox

Mozilla / Browser security / Browser engineers / 2020–21

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/firefox-fonts/)

When Firefox displays a page, some fonts need extra work to turn a string of characters into the right shapes. Mozilla relied on a small library called Graphite to do that work. [Mozilla · Design](https://hacks.mozilla.org/2020/02/securing-firefox-with-webassembly/)

Firefox could already keep one website apart from another. Nathan Froyd, a Mozilla engineer, described a problem that would survive that separation. Firefox still had to let Graphite work on the letters of the very page it was trying to protect. [Mozilla · Design](https://hacks.mozilla.org/2020/02/securing-firefox-with-webassembly/)

Firefox already ran audio and video software in a separate process. Doing the same for Graphite would mean reserving more memory for one tiny library. As Froyd put it, “It’s too small to put in its own process.” Rewriting it would leave Mozilla responsible for maintaining specialized font software. [Mozilla · Design](https://hacks.mozilla.org/2020/02/securing-firefox-with-webassembly/) · [Mozilla · Firefox 95](https://hacks.mozilla.org/2021/12/webassembly-and-back-again-fine-grained-sandboxing-in-firefox-95/)

Working with university researchers, Mozilla gave Graphite a small, isolated space inside Firefox called a sandbox. The existing library could carry on shaping letters there. That left a decision for every place where Firefox used an answer from Graphite. [Mozilla · Design](https://hacks.mozilla.org/2020/02/securing-firefox-with-webassembly/)

Froyd took a simple example. A function promises to return a number within a certain range. Normally, a programmer who knows that promise can use the number straight away. If the function has gone wrong inside the sandbox, the promise is precisely what Firefox can no longer rely on. The browser now checked the range itself. [Mozilla · Design](https://hacks.mozilla.org/2020/02/securing-firefox-with-webassembly/)

In 2020, Shravan Narayan and his colleagues reported that Firefox was already using their sandbox for Graphite. The team had also tested it with other libraries. [USENIX · Study](https://www.usenix.org/conference/usenixsecurity20/presentation/narayan)

## Firefox 95

In December 2021, Mozilla’s Bobby Holley described what reached users. The first version had gone to Mac and Linux. Firefox 95 brought the protection for Graphite to all supported desktop and mobile platforms. [Mozilla · Firefox 95](https://hacks.mozilla.org/2021/12/webassembly-and-back-again-fine-grained-sandboxing-in-firefox-95/)

Holley named five components in the announcement. A footnote put three in Firefox 95, including Graphite. The other two were scheduled for the next release. [Mozilla · Firefox 95](https://hacks.mozilla.org/2021/12/webassembly-and-back-again-fine-grained-sandboxing-in-firefox-95/)

## Decisions in this case

### Paying for a test of the boundary itself

Mozilla wanted to know whether the isolation would hold even if a library went wrong. It changed its reward program. Researchers could qualify by showing a failure of the sandbox itself, without first having to find a flaw in the library inside it. [Mozilla · Firefox 95](https://hacks.mozilla.org/2021/12/webassembly-and-back-again-fine-grained-sandboxing-in-firefox-95/)

## Read alongside

[Ubuntu’s fixes for four printing vulnerabilities](https://www.thesubtlety.com/cybercasestudies/cases/ubuntu-print/)

Ubuntu’s engineers weighed a change to the default printing settings against the work it would leave to administrators.

[Using Apple’s Lockdown Mode on a hiking trip](https://www.thesubtlety.com/cybercasestudies/cases/lockdown-map/)

On a hiking trip, a researcher saw a map disappear and had to decide whether to relax the protection on his phone.

## Compare decisions

- [Attack surface →](https://www.thesubtlety.com/cybercasestudies/decisions/attack-surface/)

## Source notes

- Mozilla · Design · [Securing Firefox with WebAssembly](https://hacks.mozilla.org/2020/02/securing-firefox-with-webassembly/)

  Nathan Froyd, February 25, 2020. Opening discussion of processes and rewrites, “A new approach” and the explanation of checks on returned values.

- USENIX · Study · [Retrofitting Fine Grain Isolation in the Firefox Renderer](https://www.usenix.org/conference/usenixsecurity20/presentation/narayan)

  Shravan Narayan and colleagues, USENIX Security 2020. The abstract separates the evaluation of several libraries from production use in Firefox.

- Mozilla · Firefox 95 · [WebAssembly and Back Again: Fine-Grained Sandboxing in Firefox 95](https://hacks.mozilla.org/2021/12/webassembly-and-back-again-fine-grained-sandboxing-in-firefox-95/)

  Bobby Holley, December 6, 2021. Opening rollout summary, discussion of process costs and footnote 1 on Firefox 95 and 96. The opening also explains the change to the bug bounty program.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
