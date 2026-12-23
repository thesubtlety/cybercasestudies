# Administrator access after Marriott bought Starwood

Marriott / Hotel reservations / Privacy commissioner / 2016–2018

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/starwood/)

A hotel reservation could put a guest’s name, passport details and payment information into Starwood’s systems. When Marriott bought the chain in 2016, it inherited a working reservation service that hotels still depended on. [Canada · Privacy finding](https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2022/pipeda-2022-005/?wbdisable=true) · [Arne Sorenson · Senate testimony](https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/Soresnson%20Testimony.pdf#page=2)

When Marriott asked about administrator access, Starwood staff said administrators had to pass a second sign-in check. Independent assessments appeared to support that answer. Their wording concerned anyone entering the part of the network that held payment card data. [Canada · Privacy finding](https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2022/pipeda-2022-005/?wbdisable=true)

Marriott had picked its own reservation system for the combined business. That left 1,270 Starwood hotels to move over, all while guests were booking rooms. Marriott’s chief executive, Arne Sorenson, later told senators the move took two years. [Arne Sorenson · Senate testimony](https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/Soresnson%20Testimony.pdf#page=2)

During the move, Marriott removed obsolete administrator accounts and extended the extra check to certain payroll and human resources systems. Marriott understood that the reservation database already had that protection. [Canada · Privacy finding](https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2022/pipeda-2022-005/?wbdisable=true)

## September 2018

On September 8, 2018, Accenture, which managed the Starwood database, called Marriott’s attention to a query from the day before. An administrator’s account had asked how many rows were in a table of guest profiles. The table had an alert because it held payment card numbers. [Canada · Privacy finding](https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2022/pipeda-2022-005/?wbdisable=true) · [Arne Sorenson · Senate testimony](https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/Soresnson%20Testimony.pdf#page=2)

The query returned a single number. Nobody’s name or card details appeared in the answer. [Arne Sorenson · Senate testimony](https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/Soresnson%20Testimony.pdf#page=2)

There was still a question the database couldn’t answer. Who had asked for the count? Sorenson told senators that the administrator “had not actually made the query.” Marriott brought in outside investigators on September 10. A week later they found malware. Sorenson learned about the investigation that day. [Arne Sorenson · Senate testimony](https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/Soresnson%20Testimony.pdf#page=2)

Marriott’s investigators found that the intruder had reached the database through accounts in “certain administrator groups” that lacked the second check, according to Canada’s privacy commissioner. The gap dated back to before the purchase. [Canada · Privacy finding](https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2022/pipeda-2022-005/?wbdisable=true)

Marriott reset credentials and tightened access to the database. Investigators traced the intruder’s presence on Starwood’s network back to July 2014, two years before the deal. They couldn’t determine how the intruder first got in. [Canada · Privacy finding](https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2022/pipeda-2022-005/?wbdisable=true)

Even two months after the alert, Sorenson said, investigators had yet to find evidence that the intruder had seen guests’ information. On November 13 they found traces of two deleted files. Both were encrypted. [Arne Sorenson · Senate testimony](https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/Soresnson%20Testimony.pdf#page=2)

Six days later the investigators could read them. One held guest data. The other held passport information. That day Marriott began preparing to notify guests. [Arne Sorenson · Senate testimony](https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/Soresnson%20Testimony.pdf#page=2)

In his Senate testimony Sorenson explained why the first figure guests heard had changed. Investigators initially allowed for about 500 million guest records. Removing duplicates and doing further analysis brought the estimate down to 383 million. Even then a guest who appeared more than once could still account for several records. [Arne Sorenson · Senate testimony](https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/Soresnson%20Testimony.pdf#page=2)

## Decisions in this case

### What the offer to Canadian guests covered

Marriott offered affected Canadians a year of monitoring for their information appearing online. Canada’s privacy commissioner pointed out that someone applying for credit in a guest’s name might never post that information publicly. A service watching for credit applications could catch something the first service missed. [Canada · Privacy finding](https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2022/pipeda-2022-005/?wbdisable=true)

## Read alongside

[A former state employee’s administrator account](https://www.thesubtlety.com/cybercasestudies/cases/state-accounts/)

At a state agency, responders checked whether a second administrator account had been used to reach cloud services.

[Restoring pharmacy claims at Change Healthcare](https://www.thesubtlety.com/cybercasestudies/cases/change-healthcare/)

UnitedHealth could identify the first portal the intruders used and the sign-in check both companies required there.

## Compare decisions

- [Inherited settings →](https://www.thesubtlety.com/cybercasestudies/decisions/inherited-settings/)

## Source notes

- Canada · Privacy finding · [Hotel chain discovers breach of customer database following acquisition of a competitor](https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2022/pipeda-2022-005/?wbdisable=true)

  Office of the Privacy Commissioner of Canada, PIPEDA findings 2022-005, July 15, 2022. Read paragraphs 30–31 and 58(4) for the assurances and account groups, 21, 26 and 39 for the intrusion and alert, and 7 and 65 for the response and its limits. The discussion of monitoring distinguishes online searches from credit monitoring.

- Arne Sorenson · Senate testimony · [Testimony of Arne Sorenson, President and CEO of Marriott International](https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/Soresnson%20Testimony.pdf#page=2)

  Senate Permanent Subcommittee on Investigations, March 7, 2019. Sections A–C, printed pp. 2–4. The hotel count and September alert precede the November 13 discovery and November 19 identification of the two files. See also PDF page 5 for Sorenson’s explanation of duplicate guest records. If the PDF is restricted, look for Arne Sorenson’s March 7, 2019 testimony on the Marriott breach, sections A–C.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
