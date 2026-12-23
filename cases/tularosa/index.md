# How red teams responded to decoys

Tularosa Study / Deception / Red teamers and researchers / 2021 findings

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/tularosa/)

The Windows XP machines looked like the easiest ones to get into. On their first visit to a research network, three security testers concentrated on those computers. The researchers had asked the testers to think aloud as they worked. [Ferguson-Walter · First visit](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=The%20initial%20case%20study)

When an attempt failed, the testers went over what they’d done. Had they mistyped something? Could they trust the tool? None of them had been told that the researchers had mixed decoys in with the real machines. [Ferguson-Walter · First visit](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=The%20initial%20case%20study)

Before the next visit, the researchers told the team about the decoys. This time the testers steered clear of Windows XP and spent their time on Windows 7. Both sets of machines included real computers and fakes. [Ferguson-Walter · Return visits](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=In%20Phase%202%2C%20the%20experts)

The researchers could now separate the warning from the thing it warned about. On the third visit they told the team to expect decoys again. The testers spent time looking for anything out of the ordinary and confidently identified some machines as fakes. [Ferguson-Walter · Return visits](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=In%20Phase%202%2C%20the%20experts)

The researchers had taken all the decoys out. [Ferguson-Walter · Return visits](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=In%20Phase%202%2C%20the%20experts)

For a fourth visit the researchers handed the testers the user guide for the decoy system. Even with the manual, the team found the fakes harder to spot than expected. This time they managed to avoid raising an alert. It cost them time. [Ferguson-Walter · Fourth visit](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=additional%20information%20was%20provided%20to%20the%20red%20team)

By then a new warning carried a whole history for those three testers. Kimberly Ferguson-Walter and her colleagues wanted to know what it would mean to someone seeing the network for the first time. [Ferguson-Walter · Return visits](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=In%20Phase%202%2C%20the%20experts) · [Ferguson-Walter · Instructions](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=However%2C%20in%20the%20Tularosa%20Study%2C%20informed%20participants)

## The Tularosa study

In the Tularosa study, 139 professional testers spent a day working alone. Everyone got a copy of the same network of 50 computers. The researchers added 50 decoys to some copies. In both groups, some testers got a warning that read, “There may be deception on the network.” Others got no warning. [Ferguson-Walter · Instructions](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=However%2C%20in%20the%20Tularosa%20Study%2C%20informed%20participants) · [Tularosa · Networks](https://www.usenix.org/system/files/sec21-ferguson-walter.pdf#page=4)

The researchers gave everyone the same tools. Otherwise, a difference in how far two people got might be down to the software they brought with them. They left one important choice to each tester. What was worth reporting? [Ferguson-Walter · Tools](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=internal%20validity%20was%20best%20served) · [Ferguson-Walter · Reports](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=the%20penetration%20task%20was%20left%20too%20open-ended)

The testers could send notes to an imaginary team that would pick up the work later. At the end of the day they wrote a report. The researchers included 123 testers in their analysis. They could compare each person’s account with what was actually on the network. [Tularosa · Reporting](https://www.usenix.org/system/files/sec21-ferguson-walter.pdf#page=6) · [Tularosa · Networks](https://www.usenix.org/system/files/sec21-ferguson-walter.pdf#page=4)

“This network was filled with deception,” one tester reported, blaming it for most of a day spent chasing false leads. Another credited the deception with stopping them. Both had received the warning. Neither network contained a decoy. [Tularosa · Two reports](https://www.usenix.org/system/files/sec21-ferguson-walter.pdf#page=11)

Those two reports made a strong case for the warning if you went by the testers’ own explanations. The researchers could also compare how well people did on networks with no decoys. In that group they found no statistically significant difference in performance between testers who’d been warned and those who hadn’t. [Tularosa · Performance](https://www.usenix.org/system/files/sec21-ferguson-walter.pdf#page=12)

Putting decoys on the network did make a difference. Testers reported fewer successful break-ins. Every tester on those networks set off a decoy alert before reporting any success against a real machine. [Tularosa · Performance](https://www.usenix.org/system/files/sec21-ferguson-walter.pdf#page=12) · [Tularosa · Alerts](https://www.usenix.org/system/files/sec21-ferguson-walter.pdf#page=9)

Just one tester correctly identified any of the decoys. That tester, S116, also dismissed several real machines as fakes. “Every machine I came across seemed like it could be a honeypot.” [Tularosa · S116](https://www.usenix.org/system/files/sec21-ferguson-walter.pdf#page=13)

## Decisions in this case

### Adding 50 decoys to 50 real machines

Replacing half the real machines with fakes would have kept every network the same size, but some testers would have lost real machines they could investigate. The researchers kept all 50 and added 50 more. Part of the extra work came from having twice as many places to look. [Ferguson-Walter · Network size](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=Another%20consideration%20was%20the%20placement%20of%20decoy%20assets)

### Leaving the warning vague

The researchers wanted the uncertainty someone might feel on a first visit. They also suspected that doubt itself might slow people down. Looking back, they thought the testers had understood too many different things by the word “deception” and recommended defining it next time. [Ferguson-Walter · Instructions](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=However%2C%20in%20the%20Tularosa%20Study%2C%20informed%20participants)

### Letting each tester decide what mattered

A list of targets would have made it easy to count successes. It would also have told people what the researchers valued. Giving testers a free hand made their reports so difficult to compare that publication slipped. The researchers said they’d narrow the assignment next time. [Ferguson-Walter · Reports](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=the%20penetration%20task%20was%20left%20too%20open-ended) · [Tularosa · Reporting](https://www.usenix.org/system/files/sec21-ferguson-walter.pdf#page=6)

## Read alongside

[Testing honeytokens in recorded AI agent sessions](https://www.thesubtlety.com/cybercasestudies/cases/honeytokens/)

Anthropic replayed recorded sessions to check whether a decoy would have stopped a model before it saw a secret.

[Do warning banners shorten an intrusion?](https://www.thesubtlety.com/cybercasestudies/cases/warning-banners/)

A second study of warning banners recorded keystrokes as well as departures. The researchers wanted to know how many visitors were human.

## Compare decisions

- [Adversarial assessments →](https://www.thesubtlety.com/cybercasestudies/decisions/adversarial-assessments/)
- [Attack path interruption →](https://www.thesubtlety.com/cybercasestudies/decisions/attack-path-interruption/)

## Source notes

- Ferguson-Walter · First visit · [Imposing a Cyber Penalty Against Attackers with Cyber Deception](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=The%20initial%20case%20study)

  Kimberly Ferguson-Walter, January 14, 2022. The initial three-person study, the instruction to think aloud and the explanations the team considered in Phase 1.

- Ferguson-Walter · Return visits · [Imposing a Cyber Penalty Against Attackers with Cyber Deception](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=In%20Phase%202%2C%20the%20experts)

  Phases 2 and 3 of the earlier study. The team changed its preference between operating systems, then assigned high confidence to identifying decoys on a network that had none.

- Ferguson-Walter · Instructions · [Imposing a Cyber Penalty Against Attackers with Cyber Deception](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=However%2C%20in%20the%20Tularosa%20Study%2C%20informed%20participants)

  Under “The Tularosa Study” and “Design Decisions”, the four groups on day one and how the warning differed from what the original team had been told.

- Tularosa · Networks · [Examining the Efficacy of Decoy-based and Psychological Cyber Deception](https://www.usenix.org/system/files/sec21-ferguson-walter.pdf#page=4)

  PDF pp. 4–5. The authors account for the 139 participants and 16 exclusions, then describe the individual networks, 50 real systems and 50 additional decoys where present.

- Tularosa · Reporting · [Examining the Efficacy of Decoy-based and Psychological Cyber Deception](https://www.usenix.org/system/files/sec21-ferguson-walter.pdf#page=6)

  PDF pp. 5–6. Testers could report useful information to fictional colleagues in real time. They also submitted an end-of-day account.

- Tularosa · Two reports · [Examining the Efficacy of Decoy-based and Psychological Cyber Deception](https://www.usenix.org/system/files/sec21-ferguson-walter.pdf#page=11)

  PDF p. 11, “Psychological Deception”. S106 and S119 both received the warning and worked without decoys. The authors quote both accounts.

- Tularosa · Performance · [Examining the Efficacy of Decoy-based and Psychological Cyber Deception](https://www.usenix.org/system/files/sec21-ferguson-walter.pdf#page=12)

  PDF p. 12. Hypothesis 3 concerns the warning in the absence of decoys. Hypothesis 1 compares the groups with and without decoys, including self-reported successes.

- Tularosa · Alerts · [Examining the Efficacy of Decoy-based and Psychological Cyber Deception](https://www.usenix.org/system/files/sec21-ferguson-walter.pdf#page=9)

  PDF p. 9, “Decoy Alerts”. The sequence compares alerts with when testers reported success. The paper does not time a defender’s intervention.

- Tularosa · S116 · [Examining the Efficacy of Decoy-based and Psychological Cyber Deception](https://www.usenix.org/system/files/sec21-ferguson-walter.pdf#page=13)

  PDF p. 13. Only S116 correctly identified any of the decoys, while also misclassifying several real machines. The authors caution that the time available was unusually short.

- Ferguson-Walter · Tools · [Imposing a Cyber Penalty Against Attackers with Cyber Deception](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=internal%20validity%20was%20best%20served)

  The comparison of the two studies explains why the researchers supplied the tools and used identical starting networks.

- Ferguson-Walter · Reports · [Imposing a Cyber Penalty Against Attackers with Cyber Deception](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=the%20penetration%20task%20was%20left%20too%20open-ended)

  Under “Design Decisions”, the reasons for giving participants discretion over what to report and the consequences for analysis and publication.

- Ferguson-Walter · Network size · [Imposing a Cyber Penalty Against Attackers with Cyber Deception](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=Another%20consideration%20was%20the%20placement%20of%20decoy%20assets)

  The two proposed network layouts and the authors’ caution about how the extra targets affected the work.

- Ferguson-Walter · Fourth visit · [Imposing a Cyber Penalty Against Attackers with Cyber Deception](https://www.usenix.org/publications/loginonline/imposing-cyber-penalty-against-attackers-cyber-deception#:~:text=additional%20information%20was%20provided%20to%20the%20red%20team)

  Phase four of the original case study gave the three testers the vendor’s documentation. Their experience preceded the larger experiment.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
