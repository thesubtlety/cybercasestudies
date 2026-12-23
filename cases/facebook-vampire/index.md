# Facebook’s Project Vampire exercise

Facebook / Incident response / Exercise organizers / 2012

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/facebook-vampire/)

At about 9:30 on April 11, 2012, a Facebook security employee found a laptop behind a filing cabinet. It was plugged into the wall and connected to the corporate network. Facebook hadn’t issued it. [Threatpost · Discovery](https://threatpost.com/how-facebook-prepared-be-hacked-030813/77602/#:~:text=a%20Facebook%20security%20employee%20found%20a%20laptop)

Chad Greene, who managed Facebook’s emergency response team, recalled the first concern. Was someone using the laptop to connect an outside network to Facebook’s? The investigators found it talking to a server on the internet. The firewall logs showed other computers inside Facebook talking to the same server. [Threatpost · Discovery](https://threatpost.com/how-facebook-prepared-be-hacked-030813/77602/#:~:text=a%20Facebook%20security%20employee%20found%20a%20laptop)

By 11:30 the investigators knew the intruders had administrator access. Some of the computers they’d compromised belonged to the responders themselves. “One of those laptops was mine,” Greene recalled. Even the team’s log searches kept failing. Someone on the server was stopping them. [Greene · Response](https://threatpost.com/how-facebook-prepared-be-hacked-030813/77602/#:~:text=One%20of%20those%20laptops%20was%20mine)

Hours after the laptop was disconnected, the team received a demand for a retraction from someone claiming to represent a group Facebook had publicly identified. An attached screenshot showed the system Facebook used to put code into production. Responders checked their personal email and bank accounts. By the next day they’d decided to rebuild the domain that managed employee accounts. [Ars Technica · Email](https://arstechnica.com/information-technology/2013/02/at-facebook-zero-day-exploits-backdoor-code-bring-war-games-drill-to-life/#:~:text=a%20few%20hours%20after%20the%20laptop%20was%20disconnected) · [Threatpost · Demands](https://threatpost.com/how-facebook-prepared-be-hacked-030813/77602/#:~:text=The%20email%20contained%20several%20screenshots)

That morning Ryan McGeehan, Facebook’s incident response director, told the room he’d helped stage the intrusion. The organizers called it Project Vampire. Several defenders came up to him afterwards. How could it be a drill? They’d found real malware they’d never seen before. [McGeehan · Debrief](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=Next%20morning%2C%20we%20broke%20the%20news)

The organizers had commissioned it. They’d also helped an outside red team gain administrator access. They wanted the defenders to face the question of how much of Facebook they’d have to rebuild if the intruders already had that much control. [McGeehan · Vampire](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=We%20had%20a%20third%20party%20contracted%20Red%20Team) · [McGeehan · Debrief](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=Next%20morning%2C%20we%20broke%20the%20news)

One employee had found out much earlier. He’d said he would have to cancel the vacation he was due to start the following week. McGeehan took him aside, told him it was a drill and asked him to keep it to himself. [Ars Technica · Vacation](https://arstechnica.com/information-technology/2013/02/at-facebook-zero-day-exploits-backdoor-code-bring-war-games-drill-to-life/#:~:text=The%20organizers%20made%20an%20exception)

McGeehan recalled having to calm panicked employees while the team debated which production systems to shut down. A day, he wrote later, was as long as he was willing to let people believe the emergency was real. [McGeehan · Vampire](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=We%20had%20a%20third%20party%20contracted%20Red%20Team) · [McGeehan · Time limit](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=Vampire%20was%20high%20panic)

For later exercises, McGeehan and his colleagues gave the defenders advance notice. They named a two-month window in which the red team would turn up. [McGeehan · Advance notice](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=In%20later%20exercises%2C%20we%20announced)

In his account McGeehan compares incident responders to athletes. An athlete knows when the next match is. An incident responder has to be ready every day of the year. Now the team had a particular opponent to train for. [McGeehan · Training](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=Observe%20that%20professional%20athletes%20compete)

In the month before the window opened, people dug out old tools and trained together. McGeehan remembered how badly each of them wanted to be the one who caught the red team. [McGeehan · Preparation](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=For%20the%20month%20leading%20up)

## Decisions in this case

### Giving the outside team a head start

The organizers wanted their colleagues to face a decision about rebuilding the entire corporate network while there was still time to respond. They helped the outsiders past defenses and supervised what happened next. The exercise offers little evidence about how far the outsiders would have gone on their own. [McGeehan · Vampire](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=We%20had%20a%20third%20party%20contracted%20Red%20Team)

### Announcing a two-month window

**Project Vampire**

The organizers gave responders no advance notice. Ryan McGeehan said the strain was such that they would let people believe a drill was real for at most 24 hours. [McGeehan · Time limit](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=Vampire%20was%20high%20panic)

**Later exercises**

McGeehan’s team announced a two-month window. A month before it opened, he saw colleagues training and bringing old tools back into use. A mistake during the drill could still affect live systems. [McGeehan · Advance notice](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=In%20later%20exercises%2C%20we%20announced) · [McGeehan · Time limit](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=Vampire%20was%20high%20panic)

### Letting responders ask for a clue

In a later exercise, organizers handed over a wooden box of wax-sealed envelopes. Each held a clue the team could use if the investigation stalled. McGeehan wanted to keep things moving. For the responders, opening as few envelopes as possible became a point of pride. [McGeehan · The Box](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=To%20symbolize%20this%2C%20we%20gave%20responders%20a%20wooden%20box)

## Read alongside

[CISA’s detection exercise at a critical infrastructure operator](https://www.thesubtlety.com/cybercasestudies/cases/cisa/)

CISA’s testers lost contact with six servers. Without an independent observer they had to reconstruct what the defenders had done.

[GitLab’s Slack security drill](https://www.thesubtlety.com/cybercasestudies/cases/gitlab-drill/)

At GitLab, the organizers asked one colleague to wait before answering a message. The red team found out at the debrief what responders had done in the meantime.

## Compare decisions

- [Adversarial assessments →](https://www.thesubtlety.com/cybercasestudies/decisions/adversarial-assessments/)

## Source notes

- Threatpost · Discovery · [How Facebook Prepared to Be Hacked](https://threatpost.com/how-facebook-prepared-be-hacked-030813/77602/#:~:text=a%20Facebook%20security%20employee%20found%20a%20laptop)

  Dennis Fisher, March 8, 2013. Reporting on Chad Greene and Ryan McGeehan’s CanSecWest talk. The discovery at about 9:30, the network connection and the firewall records.

- Greene · Response · [How Facebook Prepared to Be Hacked](https://threatpost.com/how-facebook-prepared-be-hacked-030813/77602/#:~:text=One%20of%20those%20laptops%20was%20mine)

  Greene describes the team’s findings by 11:30, his own laptop and the interrupted log searches.

- Ars Technica · Email · [At Facebook, zero-day exploits, backdoor code bring war games drill to life](https://arstechnica.com/information-technology/2013/02/at-facebook-zero-day-exploits-backdoor-code-bring-war-games-drill-to-life/#:~:text=a%20few%20hours%20after%20the%20laptop%20was%20disconnected)

  Dan Goodin, February 11, 2013. Under “Stress testing Facebook’s incident response”, Goodin dates the message relative to the disconnection and identifies the group the organizers impersonated.

- Threatpost · Demands · [How Facebook Prepared to Be Hacked](https://threatpost.com/how-facebook-prepared-be-hacked-030813/77602/#:~:text=The%20email%20contained%20several%20screenshots)

  Fisher describes the deployment screenshot, the demand to retract the identification, personal account checks and the decision McGeehan recounts about rebuilding the domain.

- McGeehan · Vampire · [Red Teams](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=We%20had%20a%20third%20party%20contracted%20Red%20Team)

  Ryan McGeehan, March 30, 2015. Under “Red Team One”, the organizers’ role in arranging access, discussions about production shutdowns and the recovery plan. Medium may restrict access. See the sections “Red Team One” and “Evolving the Exercise” in Ryan McGeehan’s March 30, 2015 account.

- McGeehan · Debrief · [Red Teams](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=Next%20morning%2C%20we%20broke%20the%20news)

  The next morning’s meeting and the explanation for the unfamiliar malware. The photograph in Goodin’s account shows McGeehan and a colleague placing the laptop.

- Ars Technica · Vacation · [At Facebook, zero-day exploits, backdoor code bring war games drill to life](https://arstechnica.com/information-technology/2013/02/at-facebook-zero-day-exploits-backdoor-code-bring-war-games-drill-to-life/#:~:text=The%20organizers%20made%20an%20exception)

  The account of the exception McGeehan made for one employee follows the photograph of the organizers planting the laptop.

- McGeehan · Advance notice · [Red Teams](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=In%20later%20exercises%2C%20we%20announced)

  Under “Evolving the Exercise”, McGeehan recalls how responders prepared in the month before the announced window. He gives no comparative response times.

- McGeehan · Time limit · [Red Teams](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=Vampire%20was%20high%20panic)

  Under “Panic”, McGeehan describes the 24-hour limit on fully immersive drills and why advance warning still left room for concern.

- McGeehan · The Box · [Red Teams](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=To%20symbolize%20this%2C%20we%20gave%20responders%20a%20wooden%20box)

  Under “The Box”, McGeehan describes the sealed clues, their intended purpose and the responders’ reaction in a later exercise.

- McGeehan · Training · [Red Teams](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=Observe%20that%20professional%20athletes%20compete)

  McGeehan draws a comparison with the time athletes spend in training.

- McGeehan · Preparation · [Red Teams](https://medium.com/starting-up-security/red-teams-6faa8d95f602#:~:text=For%20the%20month%20leading%20up)

  What responders did during the month preceding a later exercise.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
