# Do warning banners shorten an intrusion?

Maimon and colleagues / Deterrence / Field researchers / 2014 and 2020 studies

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/warning-banners/)

By the time the warning appeared, the visitor was already in. David Maimon and his colleagues had set up computers expressly to be broken into. On some, a message warned visitors that someone was watching. On the others there was no message. [Maimon et al. · 2014](https://ebcs.gsu.edu/download/restrictive-deterrent-effects-of-a-warning-banner-in-an-attacked-computer-system/)

To decide whether a warning discouraged anyone, the researchers had to choose what to count. Would a visitor leave immediately? Would a computer receive fewer visits? Or would the person stay for a shorter time? [Maimon et al. · 2014](https://ebcs.gsu.edu/download/restrictive-deterrent-effects-of-a-warning-banner-in-an-attacked-computer-system/)

First they watched 86 computers through 1,058 intrusions. Then they repeated the experiment on 502 computers and recorded another 3,768. The warning made no clear difference to immediate departures or how often intrusions happened. [Maimon et al. · 2014](https://ebcs.gsu.edu/download/restrictive-deterrent-effects-of-a-warning-banner-in-an-attacked-computer-system/)

The answer to the third question was more promising. Sessions on the machines with warnings were shorter. On repeat visits the effect weakened where the machines had more bandwidth. [Maimon et al. · 2014](https://ebcs.gsu.edu/download/restrictive-deterrent-effects-of-a-warning-banner-in-an-attacked-computer-system/)

Alexander Vetterl returned to the same university network. He could compare a warning with silence, as the first researchers had. For the next year he added a third group of machines. A visitor saw just as much text as someone who got the warning. It was the dummy text printers use to fill a page. [Vetterl · Design](https://www.cst.cam.ac.uk/techreports/UCAM-CL-TR-944.pdf#page=32)

Neither message made a measurable difference to the length of a visit this time. Vetterl could check something else about the 3,795 sessions he’d recorded. In how many had anyone typed anything? He found keystrokes in 176. [Vetterl · Results](https://www.cst.cam.ac.uk/techreports/UCAM-CL-TR-944.pdf#page=39)

On one machine, the same command arrived 524 times at roughly ten-minute intervals. The median session lasted a little over two seconds. It looked to Vetterl like a program was making the visits. [Vetterl · Keystrokes](https://www.cst.cam.ac.uk/techreports/UCAM-CL-TR-944.pdf#page=43)

Restricting the comparison to sessions with typing left just 25 distinct network addresses, too few for the analysis he’d planned. The experiment could count thousands of departures and still say very little about whether a person had read a warning and decided to leave. [Vetterl · Keystrokes](https://www.cst.cam.ac.uk/techreports/UCAM-CL-TR-944.pdf#page=43)

## Read alongside

[How red teams responded to decoys](https://www.thesubtlety.com/cybercasestudies/cases/tularosa/)

At Tularosa the researchers had something the banner studies lacked. They could read the testers’ own accounts of what they thought they had encountered.

[Tinker’s week inside a marketing department](https://www.thesubtlety.com/cybercasestudies/cases/tinker/)

A tester describes the result that made him stop on Wednesday and the conversation that brought him back on Thursday.

## Compare decisions

- [Attack path interruption →](https://www.thesubtlety.com/cybercasestudies/decisions/attack-path-interruption/)

## Source notes

- Maimon et al. · 2014 · [Restrictive Deterrent Effects of a Warning Banner in an Attacked Computer System](https://ebcs.gsu.edu/download/restrictive-deterrent-effects-of-a-warning-banner-in-an-attacked-computer-system/)

  David Maimon, Mariel Alper, Bertrand Sobesto and Michel Cukier, Criminology, 2014. The abstract gives the two samples, the three outcomes and the bandwidth qualification.

- Vetterl · Design · [Honeypots in the age of universal attacks and the Internet of Things](https://www.cst.cam.ac.uk/techreports/UCAM-CL-TR-944.pdf#page=32)

  Alexander Vetterl, University of Cambridge technical report 944, February 2020. Chapter 3, pp. 31–32. The same university network, a year of observation and an additional group shown equal-length filler text.

- Vetterl · Results · [Honeypots in the age of universal attacks and the Internet of Things](https://www.cst.cam.ac.uk/techreports/UCAM-CL-TR-944.pdf#page=39)

  Alexander Vetterl, University of Cambridge technical report 944, February 2020. Pages 39–40. Session duration, frequency and the distinction between interactive and noninteractive sessions.

- Vetterl · Keystrokes · [Honeypots in the age of universal attacks and the Internet of Things](https://www.cst.cam.ac.uk/techreports/UCAM-CL-TR-944.pdf#page=43)

  Alexander Vetterl, University of Cambridge technical report 944, February 2020. Pages 40–43. The 25 addresses, limits on the interactive-only analysis and regularly repeated commands. No count of unique people.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
