# Testing containment at a cloud consultancy

Josh Armitage / Cloud security / Internal red team / 2019 exercise

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/armitage/)

The first thing the incident plan told staff to do was call the chief executive. When the call came, Josh Armitage watched him pick up his phone, look at it and put it back down. He went on drinking his coffee. [Armitage · The call](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=the%20CEO%20was%20called)

The chief executive was in on the exercise. In 2019 Armitage and another engineer at a cloud consultancy were testing how their colleagues would respond to a break-in at their own company. The two testers and the firm’s leaders were in a coffee shop next door. They wanted to see who would take charge back at the office. [Armitage · Organizers](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=Who%20would%20stand%20up) · [Armitage · Photograph](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=we%20did%20send%20them%20a%20photo)

The exercise had started at ten that morning. The testers started a virtual machine in the firm’s Amazon Web Services account. The consultancy did that so rarely that it had set up a Slack alert whenever it happened. The testers also sent a simulated phishing email. [Armitage · First warning](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=we%20tripped%20the%20wire)

When an engineer named Paul asked about something odd he’d seen, a colleague came over. The two tried to act and promptly lost their access. Twelve minutes into the exercise, the call had gone out for everyone to drop their work and help. [Armitage · First response](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=someone%20did%20notice)

That gave Paul about twenty people trying to tell him things at once. The group took stock of who could still get into which systems. The colleague beside Paul took over fielding reports so Paul could decide what to do next. [Armitage · Regrouping](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=They%20ran%20an%20access%20poll)

## The observer

One person in the room seemed to be doing very little. When the engineers questioned him, they discovered he’d been keeping the testers informed. They sent him out. Later they moved their conversation off the Slack channel the testers could read. [Armitage · Observer](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=they%20kicked%20him%20out) · [Armitage · Containment call](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=the%20false%20contain)

The two testers could no longer follow the investigation. The firm’s operations and technology chiefs went back to the office to check on the people handling the incident. Just before eleven, the responders said they thought they’d got the testers out. [Armitage · Containment call](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=the%20false%20contain)

By then the testers had lost their view of the conversation in the office. From the coffee shop they could still get into the company’s systems. How long should they let their colleagues keep looking? [Armitage · Photograph](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=we%20did%20send%20them%20a%20photo) · [Armitage · Time to stop](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=There%20are%20diminishing%20returns)

About eighteen minutes later they began drawing attention to themselves in places they knew their colleagues were watching. Five minutes after that, they sent a photograph of themselves on Slack. Eight minutes after the photo, Armitage says, the last of their access was gone. [Armitage · Photograph](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=we%20did%20send%20them%20a%20photo)

Armitage put the total time at an hour and twenty-eight minutes. That included the help the testers had given toward the end. He didn’t want his colleagues to spend the entire day chasing them. The pair went back to the office to help with cleanup. [Armitage · Photograph](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=we%20did%20send%20them%20a%20photo) · [Armitage · Time to stop](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=There%20are%20diminishing%20returns) · [Armitage · Tally](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=Time%20to%20identify%20was%20twelve%20minutes)

## The testers’ log

Back at the office the testers had a way to count even the things nobody had reported. They’d kept a private log of their own activity. Working down that list, they put the fraction their colleagues had spotted at about two thirds. [Armitage · Tally](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=Time%20to%20identify%20was%20twelve%20minutes)

The responders had done much of the searching by hand. In the debrief, engineers started mentioning tools from client projects that could have done some of that work. The consultancy already had those tools. They were sitting on individual engineers’ laptops. [Armitage · Debrief](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=tooling%20on%20random)

## Decisions in this case

### Who could still make changes?

The organizers had restricted the senior engineers’ access on purpose. The people with the most experience had to talk their junior colleagues through the work. When the responders stopped to count who could act, seniority was a poor guide. [Armitage · Regrouping](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=They%20ran%20an%20access%20poll) · [Armitage · Staffing](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=The%20seniors%20had%20to%20channel)

### When to tell the responders they still had company

By moving the conversation and sending out the observer, the responders had cut the testers off from the investigation. The testers could still use cloud accounts. The organizers wanted time to help with cleanup, so they made the remaining activity easier to see. [Armitage · Observer](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=they%20kicked%20him%20out) · [Armitage · Containment call](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=the%20false%20contain) · [Armitage · Photograph](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=we%20did%20send%20them%20a%20photo) · [Armitage · Time to stop](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=There%20are%20diminishing%20returns)

### Making time for follow-up work

The debrief turned up useful tools scattered across consultants’ laptops. The team recorded the gaps in Jira. Armitage recalls colleagues picking up those tickets between client assignments. He leaves open which tools eventually reached the whole team. [Armitage · Debrief](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=tooling%20on%20random) · [Armitage · Follow-up](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=backlog%20and%20work)

## Read alongside

[CISA’s detection exercise at a critical infrastructure operator](https://www.thesubtlety.com/cybercasestudies/cases/cisa/)

CISA’s testers really did lose six connections. It took the defenders’ account to explain which activity had prompted the block.

## Compare decisions

- [Adversarial assessments →](https://www.thesubtlety.com/cybercasestudies/decisions/adversarial-assessments/)
- [Containment →](https://www.thesubtlety.com/cybercasestudies/decisions/containment/)

## Source notes

- Armitage · The call · [Red Teaming AWS: Practice What You Preach](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=the%20CEO%20was%20called)

  In the Conf42 talk, Armitage recounts the first instruction in the response plan and watching the chief executive check his phone.

- Armitage · Organizers · [Red Teaming AWS: Practice What You Preach](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=Who%20would%20stand%20up)

  Armitage describes the consultancy where he worked, the two testers and the directors who knew. He dates the exercise to 2019 and identifies the coffee shop when he describes going back to the office.

- Armitage · First warning · [Red Teaming AWS: Practice What You Preach](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=we%20tripped%20the%20wire)

  The morning began at ten. The testers deliberately triggered a cloud warning and sent a simulated phishing message. The transcript doesn’t identify which first caught Paul’s attention.

- Armitage · First response · [Red Teaming AWS: Practice What You Preach](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=someone%20did%20notice)

  Armitage describes the Slack discussion and the first two people to react. He gives twelve minutes to declare the incident in his later tally.

- Armitage · Regrouping · [Red Teaming AWS: Practice What You Preach](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=They%20ran%20an%20access%20poll)

  After about twenty people began reporting to Paul, a colleague took on communications. The senior engineers had deliberately lost access as part of the exercise design.

- Armitage · Observer · [Red Teaming AWS: Practice What You Preach](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=they%20kicked%20him%20out)

  One observer had been asked to report back on how the team was coping. Staff discovered his role and sent him out.

- Armitage · Containment call · [Red Teaming AWS: Practice What You Preach](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=the%20false%20contain)

  The change of channel, the executives’ return and the exchange Armitage places at 10:57. He recounts the responders’ answer secondhand.

- Armitage · Photograph · [Red Teaming AWS: Practice What You Preach](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=we%20did%20send%20them%20a%20photo)

  Armitage recalls the testers making their activity conspicuous, a photo five minutes later and the loss of all access eight minutes after that. Times are approximate recollections from a conference talk.

- Armitage · Time to stop · [Red Teaming AWS: Practice What You Preach](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=There%20are%20diminishing%20returns)

  After giving his figures, Armitage explains why the testers wanted to help the responders find them. Earlier he describes their return to help with cleanup.

- Armitage · Tally · [Red Teaming AWS: Practice What You Preach](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=Time%20to%20identify%20was%20twelve%20minutes)

  Armitage reports 88 minutes, the tally of activity detected and the testers’ private log. The talk transcript is autogenerated. The talk does not include the underlying log.

- Armitage · Debrief · [Red Teaming AWS: Practice What You Preach](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=tooling%20on%20random)

  After the tally Armitage describes manual work, tools on individuals’ laptops and recording follow-up work in Jira.

- Armitage · Staffing · [Red Teaming AWS: Practice What You Preach](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=The%20seniors%20had%20to%20channel)

  Armitage recalls deliberately leaving senior engineers dependent on junior colleagues for access.

- Armitage · Follow-up · [Red Teaming AWS: Practice What You Preach](https://www.conf42.com/DevSecOps_2022_Josh_Armitage_red_teaming_aws_practice_preach#:~:text=backlog%20and%20work)

  At the end of the talk Armitage describes consultants taking on follow-up work between assignments. He gives no count of completed fixes.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
