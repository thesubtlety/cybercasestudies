# GitLab’s automated tests for security alerts

GitLab / Detection engineering / Security engineers / 2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/gitlab-watch/)

Some of the alerts GitLab cared about most hardly ever appeared. If one of those rules stopped working on a Monday, the security team could finish the week without seeing anything unusual. [GitLab · Rare alerts](https://about.gitlab.com/blog/automated-detection-testing-framework/#:~:text=critical%20detections%20which%20rarely%20fire)

GitLab’s Evan Baltman recalled when a broken rule used to come to light. An incident was already under way and “the expected alert was missing.” [GitLab · Before WATCH](https://about.gitlab.com/blog/automated-detection-testing-framework/#:~:text=Before%20WATCH)

The team already had an automated check that could tell them whether a rule would install. Baltman described a way to go further. Give the monitoring system a copy of a log entry that ought to set off the rule. See whether the alert arrives. [GitLab · Two ways to test](https://about.gitlab.com/blog/automated-detection-testing-framework/#:~:text=One%20way%20to%20trigger%20detections)

But suppose the service that produced the original log had stopped sending records. The copied entry could still set off the alert. The test itself would have supplied the very thing that was missing. [GitLab · Log collection](https://about.gitlab.com/blog/automated-detection-testing-framework/#:~:text=log%20ingestion)

GitLab built WATCH to start the test a step earlier. In a separate environment the team used for testing, WATCH could do something like reset an administrator’s password. The service itself had to make the record. The record had to reach the monitoring system. [GitLab · Staging](https://about.gitlab.com/blog/automated-detection-testing-framework/#:~:text=it%20resets%20an%20admin%20account%20password)

Before each run, WATCH told the software that routed alerts which warnings to expect. That gave it a record of the test even if nothing else ever arrived. [GitLab · Registration](https://about.gitlab.com/blog/automated-detection-testing-framework/#:~:text=Before%20a%20test%20runs)

When a warning came in, the software checked the time, the identity involved and the rule that had fired. A match kept the test out of the incident queue. If an expected warning failed to arrive, WATCH sent the engineers a message in Slack. [GitLab · Matching](https://about.gitlab.com/blog/automated-detection-testing-framework/#:~:text=As%20alerts%20arrive)

Each week WATCH scattered the tests across the calendar at random. A rule tested every Monday at the same hour could keep passing while a problem at another time went undetected. [GitLab · Timing](https://about.gitlab.com/blog/automated-detection-testing-framework/#:~:text=Randomization%20is%20important)

Engineers could now see how long it took an alert to arrive. That’s where the clock stopped. Nobody on duty had to investigate a test alert or decide what to do about it. [GitLab · Delivery](https://about.gitlab.com/blog/automated-detection-testing-framework/#:~:text=showing%20alert%20propagation%20times)

## Decisions in this case

### Keeping test alerts out of the incident queue

GitLab wanted a test warning to make the whole trip through its monitoring systems. At the receiving end, the team compared the arrival time, the identity involved and the rule that fired with a registered test. That let engineers count the delivery without asking an incident responder to investigate it. [Evan Baltman · GitLab](https://about.gitlab.com/blog/automated-detection-testing-framework/)

## Read alongside

[A missing field in a security alert](https://www.thesubtlety.com/cybercasestudies/cases/missing-field/)

Reza Hosseinzadeh describes the time to an alert after his team repaired a gap in the event data.

[GitLab’s Slack security drill](https://www.thesubtlety.com/cybercasestudies/cases/gitlab-drill/)

In an earlier GitLab exercise, Michael Fahey could time the wait for a reply on Slack. Only later did he learn what the responders had been doing.

## Compare decisions

- [Adversarial assessments →](https://www.thesubtlety.com/cybercasestudies/decisions/adversarial-assessments/)

## Source notes

- Evan Baltman · GitLab · [Build an automated detection testing framework with GitLab CI/CD and Duo](https://about.gitlab.com/blog/automated-detection-testing-framework/)

  April 30, 2026. See “A gap in detection validation,” steps 4–6 in “How WATCH works,” the two dashboards and the discussion of replay after a review. The examples describe staging. Matched test alerts were kept out of the live incident queue.

- GitLab · Rare alerts · [Build an automated detection testing framework with GitLab CI/CD and Duo](https://about.gitlab.com/blog/automated-detection-testing-framework/#:~:text=critical%20detections%20which%20rarely%20fire)

  Evan Baltman, April 30, 2026. See the discussion of infrequent detections in “A gap in detection validation.”

- GitLab · Before WATCH · [Build an automated detection testing framework with GitLab CI/CD and Duo](https://about.gitlab.com/blog/automated-detection-testing-framework/#:~:text=Before%20WATCH)

  How the team used to learn that a rule had stopped working.

- GitLab · Two ways to test · [Build an automated detection testing framework with GitLab CI/CD and Duo](https://about.gitlab.com/blog/automated-detection-testing-framework/#:~:text=One%20way%20to%20trigger%20detections)

  Baltman compares replaying a record with generating an event in the application.

- GitLab · Log collection · [Build an automated detection testing framework with GitLab CI/CD and Duo](https://about.gitlab.com/blog/automated-detection-testing-framework/#:~:text=log%20ingestion)

  The part of the logging process a replay can bypass.

- GitLab · Staging · [Build an automated detection testing framework with GitLab CI/CD and Duo](https://about.gitlab.com/blog/automated-detection-testing-framework/#:~:text=it%20resets%20an%20admin%20account%20password)

  The password reset example takes place in staging.

- GitLab · Registration · [Build an automated detection testing framework with GitLab CI/CD and Duo](https://about.gitlab.com/blog/automated-detection-testing-framework/#:~:text=Before%20a%20test%20runs)

  How the test is registered before the expected event.

- GitLab · Matching · [Build an automated detection testing framework with GitLab CI/CD and Duo](https://about.gitlab.com/blog/automated-detection-testing-framework/#:~:text=As%20alerts%20arrive)

  How incoming alerts are matched and kept out of the incident queue.

- GitLab · Timing · [Build an automated detection testing framework with GitLab CI/CD and Duo](https://about.gitlab.com/blog/automated-detection-testing-framework/#:~:text=Randomization%20is%20important)

  Why the team varies the time of each test.

- GitLab · Delivery · [Build an automated detection testing framework with GitLab CI/CD and Duo](https://about.gitlab.com/blog/automated-detection-testing-framework/#:~:text=showing%20alert%20propagation%20times)

  What the two dashboards measure about delivery.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
