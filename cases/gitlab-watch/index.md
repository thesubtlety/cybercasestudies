# GitLab’s automated tests for security alerts

GitLab / Detection engineering / Security engineers / 2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/gitlab-watch/)

Some of GitLab’s most important security warnings rarely appear. A quiet week might mean that nobody did anything to set one off. It could also leave a broken rule undisturbed for another week. [Evan Baltman · GitLab](https://about.gitlab.com/blog/automated-detection-testing-framework/)

GitLab’s Evan Baltman said the team used to find out during an incident, when “the expected alert was missing.” Checking a rule meant digging through records by hand. [Evan Baltman · GitLab](https://about.gitlab.com/blog/automated-detection-testing-framework/)

The team built a system called WATCH. Each week it scheduled simulations in staging, a test environment separate from production. Before each run it recorded which alerts to expect. Then it checked whether the monitoring system recognized the activity and routed those alerts. [Evan Baltman · GitLab](https://about.gitlab.com/blog/automated-detection-testing-framework/)

WATCH divided the active tests into groups and assigned them different times during the week. The schedule changed at random. Engineers could look back at a particular run and know which warnings should have turned up, even on a day when the live service had been quiet. [Evan Baltman · GitLab](https://about.gitlab.com/blog/automated-detection-testing-framework/)

If an expected alert never arrived, the engineers got a message in Slack. For alerts that did arrive, a dashboard showed the elapsed time. The team could repeat the check against the recorded run without starting the simulation again. [Evan Baltman · GitLab](https://about.gitlab.com/blog/automated-detection-testing-framework/)

Engineers could also repeat a simulation after a red-team review to check a new detection. WATCH kept recognized test alerts out of the live incident queue. The timer ended at delivery, before any responder had to investigate or stop the activity. [Evan Baltman · GitLab](https://about.gitlab.com/blog/automated-detection-testing-framework/)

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

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
