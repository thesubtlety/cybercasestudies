# GitLab’s Slack security drill

GitLab / Incident response / Internal red team / 2019

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/gitlab-drill/)

GitLab’s infrastructure team ran the systems behind GitLab.com. In 2019 a new member of that team received an urgent Slack message in the CEO’s name asking him to grant access to those systems. [Michael Fahey · GitLab](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=in%20my%20second%20week)

The man behind the message was new too. Michael Fahey was in his second week at GitLab, shadowing CEO Sid Sijbrandij in San Francisco, when Sijbrandij suggested a security exercise. [Michael Fahey · GitLab](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=in%20my%20second%20week)

For the exercise GitLab gave the testers a Slack account that stood in for the CEO. Fahey’s team expected a quick sequence of events. Someone would report the request, security operations would deactivate the account and the testers would lose access to Slack. The responders had no advance warning. [Michael Fahey · GitLab](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=in%20my%20second%20week)

The new employee never replied. The employee’s manager agreed to look into it. Then more than an hour passed. [Fahey · The wait](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=Our%20access%20was%20still%20intact)

“Our access was still intact,” Fahey wrote. From their end of the conversation, the team couldn’t tell whether anyone had caught them or someone was arranging the access they’d requested. [Fahey · The wait](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=Our%20access%20was%20still%20intact)

On the other side of the exchange, the new employee had replied in a place the testers couldn’t see. He’d opened a security ticket. Security operations took it up immediately. Nobody granted the requested access. [Fahey · The response](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=What%20actually%20happened)

The team still had to establish whether the CEO was using his own account. The Slack audit logs showed no sign of a break-in, just as they should for an exercise that started with the testers already signed in. His executive assistant said he was in an interview and asked security to wait. Half an hour passed. [Fahey · The response](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=What%20actually%20happened)

Fahey’s team had arranged that delay with the assistant. The silence they’d spent an hour trying to interpret included a prompt report by the employee and a wait of their own making. The exercise left open how soon responders would have disabled the account on their own. [Fahey · The response](https://gitlab.com/gitlab-com/www-gitlab-com/-/raw/9c5c5b8e3955864e4aad19413faddc8e1f00376f/source/posts/2019-04-26-agile-iteration-unique-onboarding-experience.html.md.erb#:~:text=What%20actually%20happened)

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
