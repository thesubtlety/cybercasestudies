# Testing Trusted Types on Angular’s documentation site

Google / Application security / Security engineers / 2021

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/trusted-types/)

A documentation page can be an awkward place to draw a line between writing and software. The people maintaining Angular’s site had to show working code to programmers while making sure the browser treated the examples as text. [Pei Wang, Bjarki Ágúst Guðmundsson and Krzysztof Kotowicz](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=13)

On Angular’s documentation site, even the examples of computer code had to pass a safety check. Then a piece of software called prettify.js went to work on them. Its job was to add color so visitors could read the examples more easily. [Pei Wang, Bjarki Ágúst Guðmundsson and Krzysztof Kotowicz](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=13)

A web page can mistake ordinary text for instructions to run. At Google, this kind of problem in the browser, known as DOM XSS, accounted for more than half the cross-site scripting reports in its rewards program. With a safeguard called Trusted Types, a browser could insist that a security policy check the text before the page used it in certain places. [Krzysztof Kotowicz · Google](https://storage.googleapis.com/gweb-research2023-media/pubtools/6259.pdf#page=2)

Pei Wang and colleagues checked the Angular site two ways. A program called tsec inspected the code the team had written. An engineer also used a local copy of the site with the browser set to report each violation of the rule. [Pei Wang, Bjarki Ágúst Guðmundsson and Krzysztof Kotowicz](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=13)

The code checker found all 11 violations in the application’s own TypeScript. The browser review turned up 14 in all. The other three came from an external dependency, a library that colored code samples and an analytics snippet in a static page. Each was a place to investigate. The count alone couldn’t tell the team how many were exploitable. [Pei Wang, Bjarki Ágúst Guðmundsson and Krzysztof Kotowicz](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=13)

Half of the 14 findings had straightforward fixes. In some places the page could simply tell the browser to display a string as text. No one needed to decide which instructions in the string were safe to run, because displaying the words was the whole job. [Pei Wang, Bjarki Ágúst Guðmundsson and Krzysztof Kotowicz](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=13)

That brought the engineers back to the code samples. The library took the checked copy, processed it and handed the browser a new copy. They changed the library to pass along the checked value directly. [Pei Wang, Bjarki Ágúst Guðmundsson and Krzysztof Kotowicz](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=13)

They kept the code checker and turned on enforcement in the site’s browser tests. From then on, a violation encountered during a test would fail it, even if the offending code came from a library. [Pei Wang, Bjarki Ágúst Guðmundsson and Krzysztof Kotowicz](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=13)

## Elsewhere at Google

In July 2021, Google’s Krzysztof Kotowicz reported that more than 130 services on Google’s main web framework enforced the rule for HTML responses. In the applications that had switched, he reported “0 DOM XSS issues” observed so far. He also singled out an exception. Some older code still had permission to create trusted values, and a flaw there remained possible. [Krzysztof Kotowicz · Google](https://storage.googleapis.com/gweb-research2023-media/pubtools/6259.pdf#page=2)

## Read alongside

[React’s successive fixes for server outages](https://www.thesubtlety.com/cybercasestudies/cases/react-patches/)

The Next.js team had to reach people who’d already installed a patch when React reviewers found a case it missed.

## Compare decisions

- [Recurring vulnerabilities →](https://www.thesubtlety.com/cybercasestudies/decisions/recurring-vulnerabilities/)

## Source notes

- Pei Wang, Bjarki Ágúst Guðmundsson and Krzysztof Kotowicz · [Adopting Trusted Types in Production Web Frameworks to Prevent DOM-Based Cross-Site Scripting · A Case Study](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=13)

  2021. Appendix A, PDF pp. 13–14. Sections A.2–A.3 account for the 14 violations and the code highlighter. A.4 describes how future violations could fail a test.

- Krzysztof Kotowicz · Google · [Trusted Types · Mid 2021 report](https://storage.googleapis.com/gweb-research2023-media/pubtools/6259.pdf#page=2)

  July 6, 2021. PDF pp. 2–4 cover browser reports, enforcement across services and exceptions for older code.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
