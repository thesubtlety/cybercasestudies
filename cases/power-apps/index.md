# Public employee records on New York’s Power Apps portals

UpGuard / Employee data / Security researchers / 2021

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/power-apps/)

Microsoft Power Apps let government offices publish lists on the web. A single portal could have a public face and also hold information intended for employees. UpGuard’s researchers examined what a visitor could read before signing in. [UpGuard · Investigation](https://www.upguard.com/labs/data-leaks/power-apps)

UpGuard’s researchers found that a visitor to a New York Metropolitan Transportation Authority website could read employee records without signing in. One list included names, dates of birth and work locations. Another included vaccination dates. [UpGuard · Investigation](https://www.upguard.com/labs/data-leaks/power-apps)

The site ran on Microsoft Power Apps. An owner could set rules about who could read a table and still publish a list that ignored those rules. At the time, each list needed a separate setting to enforce them. [UpGuard · Investigation](https://www.upguard.com/labs/data-leaks/power-apps)

On July 2, 2021, UpGuard reported the exposure through the authority’s complaint form. A week later, on Friday, the researchers heard that the report had gone to the threat intelligence team. “On Monday, July 12 the data was still available,” they wrote. [UpGuard · Investigation](https://www.upguard.com/labs/data-leaks/power-apps)

The form’s automatic reply allowed up to 15 days for a response. On July 9 an UpGuard analyst had also called the authority’s corporate office and spoken to the help desk. By Monday the report had reached the right team and the original response window still had several days to run. [UpGuard · Investigation](https://www.upguard.com/labs/data-leaks/power-apps)

UpGuard contacted New York State that Monday. On Thursday a personal introduction helped an analyst reach the city’s security operations center. By the next day the researchers found the records secured. They reported the same turnaround for a separate city schools portal. [UpGuard · Investigation](https://www.upguard.com/labs/data-leaks/power-apps)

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
