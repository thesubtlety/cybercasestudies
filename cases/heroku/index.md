# Restoring Heroku’s connection to GitHub

Heroku / Software delivery / Service operator / 2022

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/heroku/)

Software teams could connect a GitHub project to Heroku and have a change in the code start a deployment. To do that work on a customer’s behalf, Heroku kept a token representing the permission the customer had granted. [Heroku · 2022 incident review](https://www.heroku.com/blog/april-2022-incident-review/) · [Heroku · May 2022](https://www.heroku.com/blog/github-integration-update/)

On April 13, 2022, GitHub alerted Heroku to a problem with one of those tokens. Within three hours Heroku had disabled the token and the associated GitHub account. Where had the intruder got it? [Heroku · 2022 incident review](https://www.heroku.com/blog/april-2022-incident-review/)

Tracing the token back led investigators to an April 7 download from a Heroku database. The download included tokens for other customers too. GitHub had tracked downloads of private code to stolen tokens. [Heroku · 2022 incident review](https://www.heroku.com/blog/april-2022-incident-review/)

Heroku revoked every existing token for its dashboard connection to GitHub and stopped issuing new ones. It notified customers on April 15. Teams could still send code directly to Heroku. They lost the ability to have Heroku watch a project on GitHub and report back whether a deployment had worked. [Heroku · 2022 incident review](https://www.heroku.com/blog/april-2022-incident-review/) · [Heroku · May 2022](https://www.heroku.com/blog/github-integration-update/)

Before reopening the connection, Heroku’s reviewers looked at the permission customers had to grant. Even a brand-new token would give Heroku “greater access than we need to get the integration working.” Narrowing the permission would take changes at both companies. [Heroku · May 2022](https://www.heroku.com/blog/github-integration-update/)

On May 25, Heroku reopened the integration. A customer could grant a fresh token the existing permissions or keep deploying directly while waiting for narrower access. Heroku put the decision back in customers’ hands. “The choice is yours.” [Heroku · May 2022](https://www.heroku.com/blog/github-integration-update/)

## Read alongside

[Reconnecting Ireland’s health service after ransomware](https://www.thesubtlety.com/cybercasestudies/cases/hse/)

Ireland’s health service set one test for a single system and another for the hospital that depended on it.

## Compare decisions

- [Reconnection →](https://www.thesubtlety.com/cybercasestudies/decisions/reconnection/)

## Source notes

- Heroku · 2022 incident review · [April 2022 Incident Review](https://www.heroku.com/blog/april-2022-incident-review/)

  Incident chronology, April 8–9 access reported by GitHub and the paragraph on the April 15 customer notice, token revocation and suspension of new tokens.

- Heroku · May 2022 · [Plans to Re-enable the GitHub Integration](https://www.heroku.com/blog/github-integration-update/)

  The May 19 explanation details permissions and the alternate deployment method. The May 25 update confirms reopening.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
