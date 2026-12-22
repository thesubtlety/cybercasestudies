# Retesting alerts on a file sharing portal

File sharing portal / Application security / Security testers / 2020

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/portal-retest/)

A company used a portal to exchange files with its vendors. Both staff and vendors had to pass a second sign-in check. Once inside, employees could manage every file and each vendor was restricted to its own. [William Jardine](https://reversec.com/labs/posts/2020/09/application-level-purple-teaming-a-case-study)

When William Jardine and his colleagues asked for files outside a vendor’s limits, the logs showed a mixture of refusals and messages saying the file couldn’t be found. [William Jardine](https://reversec.com/labs/posts/2020/09/application-level-purple-teaming-a-case-study)

The testers couldn’t reliably tell from those messages which requests the portal had turned down because of an access rule. None of those file requests raised an alert. [William Jardine](https://reversec.com/labs/posts/2020/09/application-level-purple-teaming-a-case-study)

The portal had already been through security testing during development. That work had turned up issues rated low or medium. This time the developers were watching a request the software was supposed to refuse, and looking for what the person on duty could learn from the refusal. [William Jardine](https://reversec.com/labs/posts/2020/09/application-level-purple-teaming-a-case-study)

The developers recorded more detail, including which file someone asked for, who uploaded it and who tried to read it. They added a rule that looked specifically for refusals from the part of the application that handled downloads. [William Jardine](https://reversec.com/labs/posts/2020/09/application-level-purple-teaming-a-case-study)

The portal gave internal staff permission to read files from every vendor. Even an unusual burst of downloads could go through without a single refusal. So the team also counted downloads by person. [William Jardine](https://reversec.com/labs/posts/2020/09/application-level-purple-teaming-a-case-study)

## The second round

When the testers repeated their checks, both kinds of warning appeared on the dashboard. The new rules still gave people little help working out why a request had been refused. The thresholds for raising an alert were too low, and the team saw false alarms. [William Jardine](https://reversec.com/labs/posts/2020/09/application-level-purple-teaming-a-case-study)

Jardine put the two rounds side by side. The bars for logging and alerting had changed. The row labelled “Responded” looked exactly the same in both rounds. The team had deliberately left response for later. [William Jardine](https://reversec.com/labs/posts/2020/09/application-level-purple-teaming-a-case-study)

## Read alongside

[Retesting a bank’s ransomware defenses](https://www.thesubtlety.com/cybercasestudies/cases/bank-retest/)

A bank’s second exercise ended so early that the testers had less evidence about the later steps.

## Compare decisions

- [Detection retesting →](https://www.thesubtlety.com/cybercasestudies/decisions/detection-retesting/)

## Source notes

- William Jardine · [Application-level Purple Teaming · A case study](https://reversec.com/labs/posts/2020/09/application-level-purple-teaming-a-case-study)

  September 29, 2020. In each iteration, see “Enumeration” for the file checks. Compare the two alert examples with the discussion of false positives and the chart “Logged/Alerted/Responded by Category” in “The results”. The updated bars are on the left.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
