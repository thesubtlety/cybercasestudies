# Equifax’s credit dispute portal

Equifax / Enterprise systems / Technology leadership / 2017 incident

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/equifax/)

When someone challenged an entry on a credit report, Equifax had a portal for handling the dispute. Keeping it running meant keeping up with the law in each state. [House Oversight Committee · Leadership testimony](https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf#page=82)

Equifax had written the rules into the software itself. Each time a legislature changed one, developers had to go back into the code. [House Oversight Committee · Leadership testimony](https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf#page=82)

Graeme Payne inherited responsibility for the system in 2014. By then it had been in use for decades. Payne told congressional investigators that “we were lucky that we still had the original developers of the system on staff.” Asked how many people that meant, he replied, “A couple of people.” [House Oversight Committee · Leadership testimony](https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf#page=82)

Payne was worried about losing those people together. An aging workforce could take decades of knowledge about the system with it when it left. The people Equifax needed to keep updating the old software were themselves part of the reason to replace it. [House Oversight Committee · Leadership testimony](https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf#page=82)

Work on a replacement had already begun. Payne remembered the reason for the project. Security worried him, but what drove the effort was how hard the old system had become to maintain. [House Oversight Committee · Leadership testimony](https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf#page=82)

In 2015, an audit turned up a problem that would matter for as long as the old portal stayed in service. Little separated the servers that handled disputes from the rest of the company’s network. [House Oversight Committee · Audit findings](https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf#page=76)

Other projects kept getting priority. The replacement slipped, and the old portal was still taking disputes when intruders broke in during 2017. [House Oversight Committee · Leadership testimony](https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf#page=82)

Russ Ayres, Equifax’s interim security chief, later described the connections to investigators. The portal needed three databases to do its work. The intruders reached another 48 that had nothing to do with it. [House Oversight Committee · Audit findings](https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf#page=76) · [US Government Accountability Office · 2018](https://www.gao.gov/assets/gao-18-559.pdf#page=16)

In a 2020 indictment, federal prosecutors described what they believed the intruders did with that reach. They alleged that around May 13, 2017, one intruder looked at a sample of records. By early July, according to the indictment, the intruders were collecting full names, addresses and Social Security numbers. Prosecutors said the downloads continued until about July 30. [US indictment · Allegations](https://www.justice.gov/d9/press-releases/attachments/2020/02/10/wu_zhiyong_indictment.pdf#page=8)

The House investigation had already counted how often a search turned up personal information. Of roughly 9,000 queries, 265 returned records containing it. [House Oversight Committee · Audit findings](https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf#page=76)

Background [The Equifax breach on Wikipedia](https://en.wikipedia.org/wiki/2017_Equifax_data_breach)

## Decisions in this case

### Taking the dispute portal offline

On July 29, 2017, Equifax renewed a certificate on a device that inspected the portal’s traffic. Staff immediately saw suspicious transfers. The following day they found problems in the application and saw more traffic involving a second address. Equifax took the portal offline for emergency maintenance. [House Oversight · July 29–30](https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf#page=3)

## Read alongside

[Remote access at the British Library](https://www.thesubtlety.com/cybercasestudies/cases/british-library/)

The British Library’s governance group flagged a change in supplier access before the scheduled review.

## Compare decisions

- [Deferred protection →](https://www.thesubtlety.com/cybercasestudies/decisions/deferred-protection/)

## Source notes

- House Oversight Committee · Leadership testimony · [The Equifax Data Breach · Modernization efforts](https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf#page=82)

  House report, PDF pp. 72–73 and 83–84. Graeme Payne describes the age of the system, the number of original developers on staff and the reason for replacing it. The committee records delays to the replacement.

- House Oversight Committee · Audit findings · [The Equifax Data Breach · Security concerns in the dispute system](https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf#page=76)

  House report, pp. 32–33, on the queries that returned personal information. See pp. 75–77 for the 2015 audit and the interim security chief’s later account of database access.

- US Government Accountability Office · 2018 · [Data Protection: Actions Taken by Equifax and Federal Agencies in Response to the 2017 Breach](https://www.gao.gov/assets/gao-18-559.pdf#page=16)

  The passage on PDF page 16 attributes the three required databases and 48 additional databases to Equifax’s interim security chief.

- US indictment · Allegations · [United States v. Wu Zhiyong et al. · Indictment](https://www.justice.gov/d9/press-releases/attachments/2020/02/10/wu_zhiyong_indictment.pdf#page=8)

  Northern District of Georgia, January 28, 2020. Paragraphs 9 and 14(c), (g) and (p), PDF pp. 6, 8, 9 and 11. The dates and actions are allegations. The House report supplies the count of queries that returned personal information.

- House Oversight · July 29–30 · [The Equifax Data Breach · Emergency shutdown](https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf#page=3)

  The executive summary on page 3 describes the certificate renewal, the two observations and the shutdown.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
