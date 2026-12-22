# React’s successive fixes for server outages

React / Web applications / Software publisher / 2025–2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/react-patches/)

A React application can run entirely in a visitor’s browser. With React Server Components, a server does some of the work of building the page. A fault there could leave everyone waiting on the same machine. [React team](https://react.dev/blog/2025/12/11/denial-of-service-and-source-code-exposure-in-react-server-components)

On December 4, 2025, a researcher known as RyotaK reported a problem with React Server Components to Meta. An affected server could get stuck in a loop and stop answering requests. The React team confirmed the denial of service and began checking a fix. [React team](https://react.dev/blog/2025/12/11/denial-of-service-and-source-code-exposure-in-react-server-components)

On Wednesday, December 10, the React team recorded where things stood. “Hosting provider mitigations in place and patches verified.” [React team](https://react.dev/blog/2025/12/11/denial-of-service-and-source-code-exposure-in-react-server-components)

For the people deciding whether to upgrade, React drew a fairly precise boundary. A browser-only application was outside it. So was an application whose framework and build tools had no support for Server Components. Finding React in a list of installed software was only the first check. [React team](https://react.dev/blog/2025/12/11/denial-of-service-and-source-code-exposure-in-react-server-components)

On Thursday React published the fix for CVE-2025-55184. That same day, the team’s own reviewers found a case the fix missed. React issued another patch under CVE-2025-67779. [React team](https://react.dev/blog/2025/12/11/denial-of-service-and-source-code-exposure-in-react-server-components)

The Next.js team added a note for readers who had already acted on its advice. “The initial fix for CVE-2025-55184 was incomplete.” Anyone who had installed one of the versions it first recommended had to upgrade again. [Next.js team](https://nextjs.org/blog/security-update-2025-12-11)

## January 2026

On January 26, 2026, React disclosed more ways the server could stop responding and published fixes under CVE-2026-23864. Once again, the warning reached back to people who had followed the last one. React specifically named releases 19.0.3, 19.1.4 and 19.2.3. [React team](https://react.dev/blog/2025/12/11/denial-of-service-and-source-code-exposure-in-react-server-components)

The researchers had been examining an earlier emergency patch for React2Shell. React said that patch still protected against the original remote code execution flaw. The repeated corrections concerned availability. [React team](https://react.dev/blog/2025/12/11/denial-of-service-and-source-code-exposure-in-react-server-components)

## Decisions in this case

### Limiting the update in a shared project

A team keeping a mobile app and a website in the same repository had a second concern. Updating React itself could leave the mobile app with incompatible versions. The React team told those developers to update just the affected server packages if they were present. [React team](https://react.dev/blog/2025/12/11/denial-of-service-and-source-code-exposure-in-react-server-components)

## Read alongside

[Which Ubuntu releases needed the OpenSSH fix](https://www.thesubtlety.com/cybercasestudies/cases/openssh-review/)

Ubuntu traced an OpenSSH flaw to a change made fourteen years after the original repair.

## Compare decisions

- [Recurring vulnerabilities →](https://www.thesubtlety.com/cybercasestudies/decisions/recurring-vulnerabilities/)

## Source notes

- React team · [Denial of Service and Source Code Exposure in React Server Components](https://react.dev/blog/2025/12/11/denial-of-service-and-source-code-exposure-in-react-server-components)

  December 11, 2025, updated January 26, 2026. Compare the opening update with “Denial of Service” and “Timeline” for December 4–11 and January 26. The React Native section distinguishes a shared repository from a standalone app.

- Next.js team · [Next.js Security Update · December 11, 2025](https://nextjs.org/blog/security-update-2025-12-11)

  The addendum addresses people who already upgraded. It identifies the replacement fix for CVE-2025-55184.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
