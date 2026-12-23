# Testing Trusted Types on Angular’s documentation site

Google / Application security / Security engineers / 2021

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/trusted-types/)

When a reader opened a page on Angular’s documentation site, the application fetched a finished HTML document from a server. The team knew where the words and the code examples on that page came from. Its own members had written and reviewed them. [Wang et al. · p. 13](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=13)

That history mattered when the engineers introduced Trusted Types. A browser can mistake text on a page for instructions to run. This safeguard let the engineers decide which parts of the application could vouch for a piece of HTML before the browser used it. For the documentation, they could point to the review that had already taken place. [Wang et al. · p. 13](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=13)

The engineers changed the type of the variable that held the page. From now on, the compiler would expect approved HTML there. It flagged a place where the application was putting an ordinary string into the same variable. [Wang et al. · p. 13](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=13)

They followed the assignment back to the code that ran when a page failed to load. [Wang et al. · p. 13](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=13)

The application wrote a helpful message telling the reader which page it couldn’t retrieve. That message went into the same variable as the reviewed documents. It came into existence in the reader’s browser, long after the review was over. [Wang et al. · p. 13](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=13)

Pei Wang and colleagues called this a near miss. In their tests, the way modern browsers handled the address kept the apparent problem from being exploitable. The team still changed how it built the message. The code now treated the address as text, right where it went into the message. [Wang et al. · p. 13](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=13)

Checking the application’s own code could only take them so far. The engineers tried two ways of finding places that broke the new rule. They ran a program called tsec over the code. An engineer also used a local copy of the site in a browser set to report each violation. [Wang et al. · p. 13](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=13)

The checker caught all 11 violations in the application’s own TypeScript. The browser reported 14. The other three came from a dependency, the library that colored the code samples, and an analytics snippet in a static page. [Wang et al. · p. 13](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=13)

They kept both checks. They added tsec to the routine checks on the site’s code. In the browser tests, they switched from reporting violations to enforcing the rule. A violation anywhere the test went would fail it, even if it came from somebody else’s library. [Wang et al. · p. 14](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=14)

## Elsewhere at Google

In July 2021, Google’s Krzysztof Kotowicz reported that more than 130 services on Google’s main web framework enforced the rule for HTML responses. In the applications that had switched, he reported “0 DOM XSS issues” observed so far. He also singled out an exception. Some older code still had permission to create trusted values, and a flaw there remained possible. [Krzysztof Kotowicz · Google](https://storage.googleapis.com/gweb-research2023-media/pubtools/6259.pdf#page=2)

## Read alongside

[React’s successive fixes for server outages](https://www.thesubtlety.com/cybercasestudies/cases/react-patches/)

The Next.js team had to reach people who’d already installed a patch when React reviewers found a case it missed.

## Compare decisions

- [Recurring vulnerabilities →](https://www.thesubtlety.com/cybercasestudies/decisions/recurring-vulnerabilities/)

## Source notes

- Wang et al. · p. 13 · [Adopting Trusted Types in Production Web Frameworks to Prevent DOM-Based Cross-Site Scripting · A Case Study](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=13)

  2021. Appendix A, PDF pp. 13–14. Sections A.2–A.3 account for the 14 violations and the code highlighter. A.4 describes how future violations could fail a test.

- Krzysztof Kotowicz · Google · [Trusted Types · Mid 2021 report](https://storage.googleapis.com/gweb-research2023-media/pubtools/6259.pdf#page=2)

  July 6, 2021. PDF pp. 2–4 cover browser reports, enforcement across services and exceptions for older code.

- Wang et al. · p. 14 · [Adopting Trusted Types in Production Web Frameworks to Prevent DOM-Based Cross-Site Scripting · A Case Study](https://storage.googleapis.com/gweb-research2023-media/pubtools/6260.pdf#page=14)

  Appendix A.4, PDF p. 14. How the Angular team combined static checking with browser tests.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
