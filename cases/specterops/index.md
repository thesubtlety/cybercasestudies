# Palantir’s keylogging alert during a SpecterOps assessment

SpecterOps / Endpoint security / Red team / 2018 accounts

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/specterops/)

Palantir regularly hired SpecterOps to test its defenses. Its investigators had even taken to using some of the outside team’s own tools. David McGuire of SpecterOps said his colleagues went into those assignments with “a healthy fear” of Palantir’s incident response team. [Palantir · Partnership](https://blog.palantir.com/palantir-specterops-partnership-288d06f7136d#:~:text=Our%20network%20defenders%20rapidly%20adopted) · [McGuire · Previous visits](https://specterops.io/blog/2018/04/05/announcing-our-formal-partnership-with-palantir/#:~:text=a%20healthy%20fear%20of%20what%20their%20CIRT%20team)

One of the things the testers had done successfully on other jobs was record what people typed on their computers. The software that does this is called a keylogger. SpecterOps tried one on Palantir’s Macs. [McGuire · Palantir’s Macs](https://specterops.io/blog/2018/04/05/announcing-our-formal-partnership-with-palantir/#:~:text=Among%20the%20security%20tooling%20present)

Palantir already collected information from its Macs with a tool called osquery. An update gave investigators a way to see a sign of keylogging. They looked at what was unusual on their own machines and wrote an alert around that distinction. [McGuire · Palantir’s Macs](https://specterops.io/blog/2018/04/05/announcing-our-formal-partnership-with-palantir/#:~:text=Among%20the%20security%20tooling%20present)

According to McGuire, the alert caught his team quickly. It also gave investigators leads on nearly every other tool and technique the testers had used during the exercise. [McGuire · Alert](https://specterops.io/blog/2018/04/05/announcing-our-formal-partnership-with-palantir/#:~:text=Their%20production%20detection%20quickly%20caught)

The cost of being spotted had been unusually high. McGuire’s team still had a reason to keep testing for this activity. Recording keystrokes was often central to what clients wanted the team to demonstrate. They decided it was worth spending more time on the problem. [McGuire · Objectives](https://specterops.io/blog/2018/04/05/announcing-our-formal-partnership-with-palantir/#:~:text=crucial%20component%20in%20achieving%20red%20team%20objectives)

His colleague Chris Ross built a replacement and checked it against the signal Palantir had been watching. This time, the signal was missing. [McGuire · Handoff](https://specterops.io/blog/2018/04/05/announcing-our-formal-partnership-with-palantir/#:~:text=was%20turned%20over%20to%20Palantir)

SpecterOps gave Palantir both the result and the details. Investigators could now put two examples of the same activity side by side. Their alert had led them from the first to almost everything else the team had done. In the second, the event the alert depended on never occurred. [McGuire · Alert](https://specterops.io/blog/2018/04/05/announcing-our-formal-partnership-with-palantir/#:~:text=Their%20production%20detection%20quickly%20caught) · [McGuire · Handoff](https://specterops.io/blog/2018/04/05/announcing-our-formal-partnership-with-palantir/#:~:text=was%20turned%20over%20to%20Palantir)

Months later, Palantir published its own account of the Mac assessments. Some of what the testers brought back helped the company improve alerts it already had. Some gave the defenders things to look for that they hadn’t anticipated at all. [Palantir · Mac tests](https://blog.palantir.com/palantir-specterops-partnership-288d06f7136d#:~:text=With%20their%20new%20macOS%20tooling)

## Decisions in this case

### What was worth testing again?

Ross checked whether one signal was still present. Palantir’s investigators had a wider question. Would they notice the activity another way? McGuire describes handing over the findings. Neither team reports a later test of a revised alert. [McGuire · Handoff](https://specterops.io/blog/2018/04/05/announcing-our-formal-partnership-with-palantir/#:~:text=was%20turned%20over%20to%20Palantir) · [Palantir · Mac tests](https://blog.palantir.com/palantir-specterops-partnership-288d06f7136d#:~:text=With%20their%20new%20macOS%20tooling)

[Compare with OmniCyber →](https://www.thesubtlety.com/cybercasestudies/cases/omnicyber/#decision-another-visit) By the time a return visit became an option, OmniCyber had already delivered what its client asked for.

## Read alongside

[Why OmniCyber left a financial firm’s office twice](https://www.thesubtlety.com/cybercasestudies/cases/omnicyber/)

OmniCyber thought it could try again after losing access. By then the testers had answered the questions the client had hired them to settle.

## Compare decisions

- [Adversarial assessments →](https://www.thesubtlety.com/cybercasestudies/decisions/adversarial-assessments/)
- [Attack path interruption →](https://www.thesubtlety.com/cybercasestudies/decisions/attack-path-interruption/)

## Source notes

- Palantir · Partnership · [Palantir + SpecterOps Partnership](https://blog.palantir.com/palantir-specterops-partnership-288d06f7136d#:~:text=Our%20network%20defenders%20rapidly%20adopted)

  Commitment to making Palantir safer. The security team describes the work it had adopted from SpecterOps and the pattern of repeated assessments. Medium may restrict access. See the sections on the partnership and the Mac assessments.

- McGuire · Palantir’s Macs · [Announcing Our Formal Partnership with Palantir](https://specterops.io/blog/2018/04/05/announcing-our-formal-partnership-with-palantir/#:~:text=Among%20the%20security%20tooling%20present)

  The macOS example begins with the software already deployed and the alert Palantir built. McGuire describes the testers’ prior experience on other engagements.

- McGuire · Alert · [Announcing Our Formal Partnership with Palantir](https://specterops.io/blog/2018/04/05/announcing-our-formal-partnership-with-palantir/#:~:text=Their%20production%20detection%20quickly%20caught)

  McGuire describes how much the response team could learn from the initial detection. He gives no elapsed time.

- McGuire · Objectives · [Announcing Our Formal Partnership with Palantir](https://specterops.io/blog/2018/04/05/announcing-our-formal-partnership-with-palantir/#:~:text=crucial%20component%20in%20achieving%20red%20team%20objectives)

  McGuire explains the importance of this capability across his team’s work. He does not publish the client’s brief.

- McGuire · Handoff · [Announcing Our Formal Partnership with Palantir](https://specterops.io/blog/2018/04/05/announcing-our-formal-partnership-with-palantir/#:~:text=was%20turned%20over%20to%20Palantir)

  End of the macOS example. Ross checked one signal and the team handed the findings to Palantir to improve detection. No subsequent test result is given.

- Palantir · Mac tests · [Palantir + SpecterOps Partnership](https://blog.palantir.com/palantir-specterops-partnership-288d06f7136d#:~:text=With%20their%20new%20macOS%20tooling)

  Examples, macOS tradecraft. Palantir describes what the tests contributed across its Mac fleet. It does not separately recount the keystroke alert.

- McGuire · Previous visits · [Announcing Our Formal Partnership with Palantir](https://specterops.io/blog/2018/04/05/announcing-our-formal-partnership-with-palantir/#:~:text=a%20healthy%20fear%20of%20what%20their%20CIRT%20team)

  Just before Examples of Innovation Through Collaboration, McGuire describes how his colleagues viewed Palantir’s incident response team.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
