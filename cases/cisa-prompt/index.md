# Two servers in CISA’s three-month exercise

CISA · Business systems / Access control / Government red team / 2022 exercise

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/cisa-prompt/)

A large U.S. organization gave a government red team two assignments. First, see whether it could get into sensitive business systems without attracting attention. Then make enough noise to find out who would respond. The whole exercise would last three months. [CISA · The assignment](https://www.cisa.gov/sites/default/files/2023-03/aa23-059a-cisa_red_team_shares_key_findings_to_improve_monitoring_and_hardening_of_networks_0.pdf#page=2)

The first assignment came down to two servers. The Cybersecurity and Infrastructure Security Agency (CISA) team had already gained administrator privileges on three workstations connected to those systems. The testers still had to get from the workstations to the servers. [CISA · The workstations](https://www.cisa.gov/sites/default/files/2023-03/aa23-059a-cisa_red_team_shares_key_findings_to_improve_monitoring_and_hardening_of_networks_0.pdf#page=6)

On one of the servers the team tried to sign in. The system asked for a second factor, a passcode the testers couldn’t supply. That attempt ended at the prompt. [CISA · The prompt](https://www.cisa.gov/sites/default/files/2023-03/aa23-059a-cisa_red_team_shares_key_findings_to_improve_monitoring_and_hardening_of_networks_0.pdf#page=8)

For the other server, the team had worked out a plan it thought might succeed. The first phase of the exercise ended before the testers could try it. They also ran out of time to pursue another way into the server that had asked for the code. [CISA · The untried plan](https://www.cisa.gov/sites/default/files/2023-03/aa23-059a-cisa_red_team_shares_key_findings_to_improve_monitoring_and_hardening_of_networks_0.pdf#page=7)

The testers still had time left with the organization. But the next phase called for them to try to set off alarms. The team that had just been trying to pass unnoticed now wanted to be seen. [CISA · The next phase](https://www.cisa.gov/sites/default/files/2023-03/aa23-059a-cisa_red_team_shares_key_findings_to_improve_monitoring_and_hardening_of_networks_0.pdf#page=9)

On page six of the report the two results occupy consecutive lines. One records an untested plan. The other records a sign-in stopped by a passcode prompt. A tally of servers reached would give the team the same score on both. [CISA · The workstations](https://www.cisa.gov/sites/default/files/2023-03/aa23-059a-cisa_red_team_shares_key_findings_to_improve_monitoring_and_hardening_of_networks_0.pdf#page=6)

## Read alongside

[How two bank branches checked the same visitors](https://www.thesubtlety.com/cybercasestudies/cases/branch-check/)

At two branches, staff challenged the same visitors. One challenge left them free to continue.

[Retesting a bank’s ransomware defenses](https://www.thesubtlety.com/cybercasestudies/cases/bank-retest/)

When a bank stopped a repeat exercise early, its analysts lost the chance to see how they’d handle seven steps they’d missed before.

## Compare decisions

- [Adversarial assessments →](https://www.thesubtlety.com/cybercasestudies/decisions/adversarial-assessments/)
- [Attack path interruption →](https://www.thesubtlety.com/cybercasestudies/decisions/attack-path-interruption/)

## Source notes

- CISA · The assignment · [CISA Red Team Shares Key Findings to Improve Monitoring and Hardening of Networks (AA23-059A)](https://www.cisa.gov/sites/default/files/2023-03/aa23-059a-cisa_red_team_shares_key_findings_to_improve_monitoring_and_hardening_of_networks_0.pdf#page=2)

  Pages 2–3. The three months cover both phases of the unnamed organization’s assessment.

- CISA · The workstations · [CISA Red Team Shares Key Findings to Improve Monitoring and Hardening of Networks (AA23-059A)](https://www.cisa.gov/sites/default/files/2023-03/aa23-059a-cisa_red_team_shares_key_findings_to_improve_monitoring_and_hardening_of_networks_0.pdf#page=6)

  Page 6. The sponsor’s two objectives and the three workstations. The two consecutive findings distinguish a blocked attempt from an untested plan.

- CISA · The prompt · [CISA Red Team Shares Key Findings to Improve Monitoring and Hardening of Networks (AA23-059A)](https://www.cisa.gov/sites/default/files/2023-03/aa23-059a-cisa_red_team_shares_key_findings_to_improve_monitoring_and_hardening_of_networks_0.pdf#page=8)

  Page 8. The team describes the passcode prompt during the attempt to reach the system labeled SBS 2.

- CISA · The untried plan · [CISA Red Team Shares Key Findings to Improve Monitoring and Hardening of Networks (AA23-059A)](https://www.cisa.gov/sites/default/files/2023-03/aa23-059a-cisa_red_team_shares_key_findings_to_improve_monitoring_and_hardening_of_networks_0.pdf#page=7)

  Pages 6–7. The plan for SBS 1 remained a proposal. Page 6 also describes the time limit on alternatives for SBS 2.

- CISA · The next phase · [CISA Red Team Shares Key Findings to Improve Monitoring and Hardening of Networks (AA23-059A)](https://www.cisa.gov/sites/default/files/2023-03/aa23-059a-cisa_red_team_shares_key_findings_to_improve_monitoring_and_hardening_of_networks_0.pdf#page=9)

  Page 9. The team switched to events that were meant to prompt a response.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
