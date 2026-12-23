# Public employee records on New York’s Power Apps portals

UpGuard / Employee data / Security researchers / 2021

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/power-apps/)

On a Microsoft Power Apps portal, a government office could publish a list for visitors and keep a table of records for its employees. UpGuard’s researchers wanted to see where a visitor without an account would run into a sign-in screen. [UpGuard · Investigation](https://www.upguard.com/labs/data-leaks/power-apps)

On a New York Metropolitan Transportation Authority website they could read 78,865 employee records, including names, dates of birth and work locations. Another list gave vaccination dates. [UpGuard · Investigation](https://www.upguard.com/labs/data-leaks/power-apps)

The site ran on Microsoft Power Apps. An owner could set rules about who could read a table and still publish a list that ignored those rules. At the time, each list needed a separate setting to enforce them. [UpGuard · Investigation](https://www.upguard.com/labs/data-leaks/power-apps)

On July 2, 2021, UpGuard followed the link in the authority’s privacy policy and filled out a complaint form. The automatic reply said a response could take up to 15 days. [UpGuard · Investigation](https://www.upguard.com/labs/data-leaks/power-apps)

A week later an analyst tried the corporate office, spoke to the help desk and emailed Business Services. That Friday an answer came through the original channel. The complaint had gone to threat intelligence. [UpGuard · Investigation](https://www.upguard.com/labs/data-leaks/power-apps)

“On Monday, July 12 the data was still available,” the researchers wrote. The authority was still well inside its 15 days. [UpGuard · Investigation](https://www.upguard.com/labs/data-leaks/power-apps)

UpGuard contacted New York State that Monday. On Thursday a mutual friend helped an analyst reach a city employee who supplied an address for the city’s security operations center. By Friday the researchers found the records secured. They reported the same turnaround for a separate city schools portal. [UpGuard · Investigation](https://www.upguard.com/labs/data-leaks/power-apps)

Microsoft changed the rule starting with version 9.3.7.x. New sites would enforce table permissions on every list, as would sites moving from trial to production. For portals already in use, UpGuard pointed owners to a checker that could flag lists open to the public. [UpGuard · Investigation](https://www.upguard.com/labs/data-leaks/power-apps) · [Microsoft · Scope](https://learn.microsoft.com/en-us/power-pages/configure/securing-lists)

## Read alongside

[GitHub’s investigation of a flaw in code uploads](https://www.thesubtlety.com/cybercasestudies/cases/github-push/)

GitHub’s engineers traced an unusual entry in their logs back to the people who first reported the flaw.

[Microsoft’s rollout of multifactor sign-in by default](https://www.thesubtlety.com/cybercasestudies/cases/entra-defaults/)

Microsoft went back to older customers when it changed the sign-in defaults and counted how many kept the new setting.

## Compare decisions

- [Inherited settings →](https://www.thesubtlety.com/cybercasestudies/decisions/inherited-settings/)

## Source notes

- UpGuard · Investigation · [By Design: How Default Permissions on Microsoft Power Apps Exposed Millions](https://www.upguard.com/labs/data-leaks/power-apps)

  UpGuard Research, August 22, 2021. See Background on list permissions, the section on the MTA and NYC Schools for July 2–16, and Microsoft Response for Portal Checker and the new default.

- Microsoft · Scope · [Securing lists](https://learn.microsoft.com/en-us/power-pages/configure/securing-lists)

  Microsoft Learn, Power Pages. Opening paragraphs and the note on release 9.3.7.x. The rule covers newly created sites and trial conversions. Owners can still grant anonymous access explicitly.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
