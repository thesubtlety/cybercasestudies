# GitLab’s Slack security drill

GitLab / Incident response / Internal red team / 2019

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/gitlab-drill/)

GitLab’s infrastructure team ran the systems behind GitLab.com. In 2019 a new member of that team received an urgent Slack message in the CEO’s name asking him to grant access to those systems. [Michael Fahey · GitLab](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=in%20my%20second%20week)

The man behind the message was new too. Michael Fahey was in his second week at GitLab, shadowing CEO Sid Sijbrandij in San Francisco, when Sijbrandij suggested a security exercise. [Michael Fahey · GitLab](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=in%20my%20second%20week)

GitLab set up an account for Fahey and his red team to stand in for the CEO on Slack. They expected someone to report the request and security operations to deactivate the account quickly. The responders had no advance warning. [Michael Fahey · GitLab](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=in%20my%20second%20week)

The new employee never replied. The employee’s manager agreed to look into it. Then more than an hour passed. [Fahey · The wait](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=Our%20access%20was%20still%20intact)

“Our access was still intact,” Fahey wrote. From their end of the conversation, the team couldn’t tell whether anyone had caught them or someone was arranging the access they’d requested. [Fahey · The wait](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=Our%20access%20was%20still%20intact)

The employee who’d said nothing on Slack had opened a security ticket. Security operations picked it up immediately. The request went nowhere. [Fahey · The response](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=What%20actually%20happened)

The responders checked the Slack audit logs and found no evidence of a break-in. The exercise had begun with the account already in the team’s hands. The CEO’s executive assistant confirmed that he was in an interview. She asked security to wait and went quiet for half an hour. [Fahey · The response](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=What%20actually%20happened)

The assistant knew about the exercise. The organizers had asked her to delay. For that half hour, Fahey’s team still had the account. How soon the responders would have shut it off on their own remained an open question. [Fahey · The response](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=What%20actually%20happened)

## Read alongside

[The missing investigation in CISA’s SILENTSHIELD exercise](https://www.thesubtlety.com/cybercasestudies/cases/silent/)

At a federal agency, the red team saw an investigation that the security operations team didn’t know about.

[GitLab’s automated tests for security alerts](https://www.thesubtlety.com/cybercasestudies/cases/gitlab-watch/)

A separate GitLab test in 2026 measured how long an alert took to arrive and deliberately stopped short of asking a responder to act.

## Compare decisions

- [Adversarial assessments →](https://www.thesubtlety.com/cybercasestudies/decisions/adversarial-assessments/)

## Source notes

- Michael Fahey · GitLab · [Agile iteration · My unique onboarding experience at GitLab](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=in%20my%20second%20week)

  April 26, 2019. The original article in GitLab’s publishing repository. See the opening account of shadowing the CEO and the exercise goals and scope, lines 14–34.

- Fahey · The wait · [Agile iteration · My unique onboarding experience at GitLab](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=Our%20access%20was%20still%20intact)

  Lines 55–59. The quotation is in the last paragraph before “What actually happened?”

- Fahey · The response · [Agile iteration · My unique onboarding experience at GitLab](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=What%20actually%20happened)

  Lines 61–80. Compare the ticket, the instructions to the executive assistant and the list of observations about the delay.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
