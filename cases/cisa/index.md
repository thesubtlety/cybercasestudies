# CISA’s detection exercise at a critical infrastructure operator

CISA · Critical infrastructure / Enterprise / Red team / 2024 report

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/cisa/)

During the second phase of an exercise, the U.S. Cybersecurity and Infrastructure Security Agency (CISA) staged 13 events intended to draw a response. Its testers could see their own connections. They had no independent observers sitting with the people defending the network. [CISA · Phase II](https://www.cisa.gov/sites/default/files/2024-11/aa24-326a-enhancing-cyber-resilience-insights-from-cisa-red-team-assessment_0.pdf#page=14)

On one occasion a scan had just given the testers reason to question the network’s design. Machines they expected to be kept apart could communicate. Now the team wanted to know whether anyone had seen the scan. [CISA · Phase II](https://www.cisa.gov/sites/default/files/2024-11/aa24-326a-enhancing-cyber-resilience-insights-from-cisa-red-team-assessment_0.pdf#page=14)

Then the testers lost contact with six servers used to manage other computers. The timing made it easy to put the two events together. [CISA · Phase II](https://www.cisa.gov/sites/default/files/2024-11/aa24-326a-enhancing-cyber-resilience-insights-from-cisa-red-team-assessment_0.pdf#page=14)

The defenders’ account supplied a different sequence. They’d noticed a tool querying the network directory and blocked a domain. CISA described the consequence as “temporarily losing access to six SCCM servers.” The defenders never reported seeing the scan itself. [CISA · Phase II](https://www.cisa.gov/sites/default/files/2024-11/aa24-326a-enhancing-cyber-resilience-insights-from-cisa-red-team-assessment_0.pdf#page=14)

The unexpected connection between machines still needed investigating, whatever had prompted the block. [CISA · Phase II](https://www.cisa.gov/sites/default/files/2024-11/aa24-326a-enhancing-cyber-resilience-insights-from-cisa-red-team-assessment_0.pdf#page=14)

In a separate test, the team saw traffic from a workstation stop. CISA reported that the organization had blocked the traffic but “did not appear to identify the source workstation.” [CISA · Phase II](https://www.cisa.gov/sites/default/files/2024-11/aa24-326a-enhancing-cyber-resilience-insights-from-cisa-red-team-assessment_0.pdf#page=14)

Then there was the ransomware simulation. No files were encrypted. Of the nine people who saw it run, five appeared to restart their computers. One signed out and back in. Another kept closing the program and carrying on with work. [CISA · Table 1, p. 19](https://www.cisa.gov/sites/default/files/2024-11/aa24-326a-enhancing-cyber-resilience-insights-from-cisa-red-team-assessment_0.pdf#page=19)

Two of the nine reported the event. The defenders identified every computer that ran the simulation. [CISA · Table 1, p. 19](https://www.cisa.gov/sites/default/files/2024-11/aa24-326a-enhancing-cyber-resilience-insights-from-cisa-red-team-assessment_0.pdf#page=19)

CISA’s report put the testers’ observations beside the defenders’ account for each event. In the ransomware test, just two reports accompanied nine affected computers. For the six management servers the testers knew they had lost access for a while, but it took the defenders’ account to explain which activity had prompted the block. [CISA · Phase II](https://www.cisa.gov/sites/default/files/2024-11/aa24-326a-enhancing-cyber-resilience-insights-from-cisa-red-team-assessment_0.pdf#page=14) · [CISA · Table 1, p. 19](https://www.cisa.gov/sites/default/files/2024-11/aa24-326a-enhancing-cyber-resilience-insights-from-cisa-red-team-assessment_0.pdf#page=19)

ATT&CK context · [Controlling remote systems · Command and Control (TA0011)](https://attack.mitre.org/tactics/TA0011/)

## Read alongside

[Facebook’s Project Vampire exercise](https://www.thesubtlety.com/cybercasestudies/cases/facebook-vampire/)

Facebook’s organizers could see the effect of the exercise on individual responders. They made an exception for one of them.

[Ending unauthorized access to Exchange Online mail](https://www.thesubtlety.com/cybercasestudies/cases/exchange/)

Microsoft inferred that access had been disrupted when it saw new attempts to reach the same mailboxes.

## Compare decisions

- [Adversarial assessments →](https://www.thesubtlety.com/cybercasestudies/decisions/adversarial-assessments/)
- [Containment →](https://www.thesubtlety.com/cybercasestudies/decisions/containment/)

## Source notes

- CISA · Phase II · [Red-team assessment of a U.S. critical infrastructure organization (AA24-326A)](https://www.cisa.gov/sites/default/files/2024-11/aa24-326a-enhancing-cyber-resilience-insights-from-cisa-red-team-assessment_0.pdf#page=14)

  November 21, 2024. Phase II, printed p. 14 and Table 1, pp. 15–16. Compare what defenders reported with what the red team could confirm. The interruption was temporary. If the publisher restricts access, look up CISA advisory AA24-326A, November 21, 2024, public TLP:CLEAR edition.

- CISA · Table 1, p. 19 · [AA24-326A · Ransomware simulation](https://www.cisa.gov/sites/default/files/2024-11/aa24-326a-enhancing-cyber-resilience-insights-from-cisa-red-team-assessment_0.pdf#page=19)

  The last row of Table 1 gives the user reports, defender identification of the affected hosts and the limit of the simulation. This is another observation from the same assessment.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
