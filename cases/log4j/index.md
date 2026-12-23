# Cloudflare’s search for Log4j

Cloudflare / Infrastructure / Service operator / 2021

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/log4j/)

Cloudflare’s security team had two jobs when a flaw in the software library Log4j became public in December 2021. It could screen requests to customers’ websites. It also had to find out which of its own services needed repairs. [Cloudflare · December 2021](https://blog.cloudflare.com/how-cloudflare-security-responded-to-log4j2-vulnerability/)

At 16:57 UTC on December 9, a researcher reported a possible problem on Cloudflare’s developer site. Java applications use Log4j to record events. The same library could be running inside a service that had nothing to do with that website. [Cloudflare · December 2021](https://blog.cloudflare.com/how-cloudflare-security-responded-to-log4j2-vulnerability/)

The security team began asking a much larger question. In the team’s words, “where are all the places that the vulnerable software is actually running?” [Cloudflare · December 2021](https://blog.cloudflare.com/how-cloudflare-security-responded-to-log4j2-vulnerability/)

Cloudflare was already working on protection for its customers. At 09:56 UTC on December 10, the company put its first web firewall rule into service. A request blocked at the edge would tell the engineers very little about which applications inside the company needed repair. [Cloudflare · December 2021](https://blog.cloudflare.com/how-cloudflare-security-responded-to-log4j2-vulnerability/)

Four minutes later Cloudflare opened an engineering incident. To find the programs, the engineers went to the place where they kept the company’s code. They could list the Java applications from those repositories and check which version of Log4j came with each one. [Cloudflare · December 2021](https://blog.cloudflare.com/how-cloudflare-security-responded-to-log4j2-vulnerability/)

Three services had vulnerable versions. At 10:33 the team deployed a patch for Logstash. The restart of Elasticsearch took fifteen minutes, from 10:50 to 11:05. At 11:45 the team finished patching Bitbucket. [Cloudflare · December 2021](https://blog.cloudflare.com/how-cloudflare-security-responded-to-log4j2-vulnerability/)

The report on the developer site stayed open until 21:22. By the time Cloudflare closed it, engineers had patched three services elsewhere and still hadn’t been able to reproduce the problem on the site that had set the search in motion. [Cloudflare · December 2021](https://blog.cloudflare.com/how-cloudflare-security-responded-to-log4j2-vulnerability/)

Background [Log4Shell on Wikipedia](https://en.wikipedia.org/wiki/Log4Shell)

## Decisions in this case

### Checking whose server had answered

One report included a screenshot of a network lookup. The address belonged to Google. The documentation site used Google’s analytics library, and Cloudflare’s logging servers could contact only a short list of internal services. The team suspected the lookup came from Google. [Cloudflare · December 2021](https://blog.cloudflare.com/how-cloudflare-security-responded-to-log4j2-vulnerability/)

## Read alongside

[OpenSSL’s 2022 severity downgrade](https://www.thesubtlety.com/cybercasestudies/cases/openssl/)

OpenSSL revised a critical rating after organizations tested the vulnerability on platforms they used.

## Compare decisions

- [Asset discovery and visibility →](https://www.thesubtlety.com/cybercasestudies/decisions/asset-discovery/)
- [Urgent patching →](https://www.thesubtlety.com/cybercasestudies/decisions/emergency-work/)

## Source notes

- Cloudflare · December 2021 · [How Cloudflare security responded to Log4j 2 vulnerability](https://blog.cloudflare.com/how-cloudflare-security-responded-to-log4j2-vulnerability/)

  Timeline, December 9 at 16:57 UTC through December 10 at 21:22. Under “Addressing internal impact” the team describes its inventory and names the three services. See also the screenshot of the lookup involving the developer site and the discussion of Google’s analytics library immediately after it.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
