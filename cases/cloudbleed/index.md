# Estimating the reach of Cloudbleed

Cloudflare / Web infrastructure / Security investigators / 2017

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/cloudbleed/)

In 2013, a Cloudflare customer could ask how many visits a site got that day. Asking which computers had made those visits was a different proposition. [Cloudflare · 2013](https://blog.cloudflare.com/what-cloudflare-logs/)

A year of web logs would have taken more than ten petabytes, Cloudflare’s Matthew Prince explained at the time. For most customers Cloudflare threw away individual access records within four hours and kept totals such as visits and bandwidth. [Cloudflare · 2013](https://blog.cloudflare.com/what-cloudflare-logs/)

In February 2017, Google’s Project Zero alerted Cloudflare to a flaw that leaked private data into web pages. By February 18, Cloudflare had fixed it. The team wanted to know whether anyone had deliberately collected the leaked data before the repair. [Cloudflare · 2017](https://blog.cloudflare.com/quantifying-the-impact-of-cloudbleed/)

For February 8 to 18, the team had a 1% sample of requests. Earlier records at that level of detail were gone. Before drawing conclusions from the sample, investigators looked for a page where they knew exactly how many requests they should find. [Cloudflare · 2017](https://blog.cloudflare.com/quantifying-the-impact-of-cloudbleed/)

They’d built one themselves. A test server had counted 31,874 requests to the page Cloudflare used to reproduce the leak and verify the fix. In a one percent sample, that would come to about 319 requests. [Cloudflare · 2017](https://blog.cloudflare.com/quantifying-the-impact-of-cloudbleed/)

They found 316. They could even see the fix take effect as the replies got smaller. [Cloudflare · 2017](https://blog.cloudflare.com/quantifying-the-impact-of-cloudbleed/)

Now they looked for computers that had requested the same page more than 1,000 times and received unusually large amounts of data. Seven IP addresses stood out. Six led to three unusually large pages. The seventh belonged to a mobile network carrying traffic for a ticket booking app. That page was large too. On inspection, none of the pages had the defect needed to trigger the leak. [Cloudflare · 2017](https://blog.cloudflare.com/quantifying-the-impact-of-cloudbleed/)

What if the requests came from many different addresses? The team took the pages requested more than 1,000 times across affected sites and ran them through the old software in a test environment. Only Cloudflare’s own test pages reproduced the leak. [Cloudflare · 2017](https://blog.cloudflare.com/quantifying-the-impact-of-cloudbleed/)

## Back to September

The flaw had been present since September 22, 2016. Cloudflare still had hourly totals for each site and a record of software crashes throughout that period. Investigators compared traffic with each site’s earlier patterns and checked how often the affected software crashed. Neither check showed signs of deliberate collection. [Cloudflare · 2017](https://blog.cloudflare.com/quantifying-the-impact-of-cloudbleed/)

Search engines had kept another kind of evidence. Reviewing tens of thousands of cached pages, Cloudflare found internal headers and customer cookies. At the time of its report the team had yet to find passwords, credit card numbers or health records in that collection. It was still looking. [Cloudflare · 2017](https://blog.cloudflare.com/quantifying-the-impact-of-cloudbleed/)

By March 1 the company reported removing more than 80,000 distinct cached pages. The search for deliberate abuse was still open. [Cloudflare · 2017](https://blog.cloudflare.com/quantifying-the-impact-of-cloudbleed/)

Background [Cloudbleed on Wikipedia](https://en.wikipedia.org/wiki/Cloudbleed)

## Decisions in this case

### Clearing copies outside Cloudflare

Cloudflare worked with search engines to remove most of the cached pages it knew about before announcing the leak. For some sites the team asked the search engine to clear and revisit the entire site. Those requests made even the count of 80,000 pages an underestimate. [Cloudflare · 2017](https://blog.cloudflare.com/quantifying-the-impact-of-cloudbleed/)

## Read alongside

[MapRoulette’s review of exposed user data](https://www.thesubtlety.com/cybercasestudies/cases/maproulette/)

Jake Low could date the start of his server logs but couldn’t rule out earlier abuse of MapRoulette.

[Patient access logs at Rouge Valley Health System](https://www.thesubtlety.com/cybercasestudies/cases/rouge-audit/)

At Rouge Valley, keeping months of history still left investigators unable to identify whose contact details appeared on a scheduling screen.

## Compare decisions

- [Log retention →](https://www.thesubtlety.com/cybercasestudies/decisions/log-retention/)

## Source notes

- Cloudflare · 2013 · [What CloudFlare Logs](https://blog.cloudflare.com/what-cloudflare-logs/)

  Matthew Prince, April 23, 2013. See the storage estimate, separate enterprise export option and “Crunching Data”. These time limits describe the 2013 policy.

- Cloudflare · 2017 · [Quantifying the Impact of “Cloudbleed”](https://blog.cloudflare.com/quantifying-the-impact-of-cloudbleed/)

  Matthew Prince, March 1, 2017. See “Identifying Patterns of Malicious Behavior”, “Reviewing the Logs”, “Reviewing Customer Analytics”, “Reviewing Crash Data”, “Purging Search Engine Caches” and “Interim Conclusion”.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
