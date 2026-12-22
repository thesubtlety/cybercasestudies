# Restoring Heroku’s connection to GitHub

Heroku / Software delivery / Service operator / 2022

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/heroku/)

Software teams could connect a GitHub project to Heroku and have a change in the code start a deployment. To do that work on a customer’s behalf, Heroku kept a token representing the permission the customer had granted. [Heroku · 2022 incident review](https://www.heroku.com/blog/april-2022-incident-review/) · [Heroku · May 2022](https://www.heroku.com/blog/github-integration-update/)

In April 2022, GitHub traced downloads of private code to stolen sign-in tokens. Heroku revoked all existing tokens for the way its dashboard connected to GitHub and stopped issuing new ones. Customers lost the automated connection. They could still send code directly to Heroku. [Heroku · 2022 incident review](https://www.heroku.com/blog/april-2022-incident-review/) · [Heroku · May 2022](https://www.heroku.com/blog/github-integration-update/)

The first response had been much narrower. Heroku said it disabled the reported token and the associated GitHub account within three hours. Tracing that one token back led investigators to an April 7 download from a database holding tokens for other customers too. [Heroku · 2022 incident review](https://www.heroku.com/blog/april-2022-incident-review/)

A team using the dashboard could pick a project on GitHub and have Heroku watch for changes to its code. When the team tried to put a new version into service, Heroku could tell GitHub whether the deployment had worked. [Heroku · May 2022](https://www.heroku.com/blog/github-integration-update/)

Heroku’s reviewers looked at the permission a customer had to grant to get those services. It gave Heroku “greater access than we need to get the integration working.” Narrowing the permission would take changes at both companies. [Heroku · May 2022](https://www.heroku.com/blog/github-integration-update/)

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
