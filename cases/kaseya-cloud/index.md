# Restarting Kaseya’s hosted VSA service

Kaseya / Remote management / Service provider / 2021

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/kaseya-cloud/)

Support companies used Kaseya’s VSA software to manage many customers’ computers from one place. Some operated the central server themselves. Others paid Kaseya to run it for them. [Kaseya · Incident updates](https://helpdesk.kaseya.com/hc/en-gb/articles/4403440684689-Important-Notice-August-4th-2021)

On July 2, 2021, Kaseya’s response team heard of a possible attack. The first indications pointed to customers who ran their own VSA servers. Kaseya asked them to shut those servers down. [Kaseya · Incident updates](https://helpdesk.kaseya.com/hc/en-gb/articles/4403440684689-Important-Notice-August-4th-2021)

What about the customers whose servers Kaseya ran? None had reported a compromise. Kaseya shut down its hosted service as well. That night it estimated it could bring those customers back online within 24 to 48 hours. [Kaseya · Incident updates](https://helpdesk.kaseya.com/hc/en-gb/articles/4403440684689-Important-Notice-August-4th-2021)

## July 6

By July 6, Ricoh New Zealand could tell customers which services were still running with its own VSA servers off. Technicians could help remotely or visit in person. Alerts for backups, networks and antivirus still worked. Event log and performance alerts were unavailable. Ricoh had found no evidence of compromise and was keeping its servers off. [Ricoh NZ · July 6](https://www.ricoh.co.nz/news/information-on-the-global-kaseya-ransomware-attack)

At 9 p.m. Eastern time on July 6, Kaseya told customers that the hosted rollout had started. Servers would come back through the night. The company expected everyone to have access by six the next morning and promised progress reports every hour. [Kaseya · Incident updates](https://helpdesk.kaseya.com/hc/en-gb/articles/4403440684689-Important-Notice-August-4th-2021)

The first hourly report, at 10 p.m., changed the timetable. A problem during the rollout had stopped the release. The service would miss its deadline. [Kaseya · Incident updates](https://helpdesk.kaseya.com/hc/en-gb/articles/4403440684689-Important-Notice-August-4th-2021)

## Before the restart

On July 7, Kaseya told hosted customers it had cleared the jobs that had accumulated during the shutdown. Each managed computer ran a program called an agent. Kaseya had suspended all of them. When the service came back, an agent would need the customer’s permission before it could reconnect or accept work. [Kaseya · Startup guide](https://helpdesk.kaseya.com/hc/en-gb/articles/4403709476369-VSA-SaaS-Startup-Guide-July-7-2021)

That gave customers control over how fast to bring machines back. Kaseya suggested trying a small group first. Could a technician open a remote session and control a computer again? Customers could check before reconnecting the rest. [Kaseya · Startup guide](https://helpdesk.kaseya.com/hc/en-gb/articles/4403709476369-VSA-SaaS-Startup-Guide-July-7-2021)

On July 12, Kaseya reported “100% of our SaaS customers live” as of 3:30 a.m. Eastern time. So many users returned at once that Kaseya had to restart the servers that afternoon. Neither update gave a count of the computers customers had reconnected. [Kaseya · Incident updates](https://helpdesk.kaseya.com/hc/en-gb/articles/4403440684689-Important-Notice-August-4th-2021)

Background [The Kaseya ransomware attack on Wikipedia](https://en.wikipedia.org/wiki/Kaseya_VSA_ransomware_attack)

## Read alongside

[Restoring Heroku’s connection to GitHub](https://www.thesubtlety.com/cybercasestudies/cases/heroku/)

Heroku’s customers could still send code directly while the automatic connection to GitHub was unavailable.

[Coretelligent’s staged return to remote support](https://www.thesubtlety.com/cybercasestudies/cases/coretelligent/)

Coretelligent ran its own VSA servers and recorded separate dates for technicians, workstations and customer administrators.

## Compare decisions

- [Remote support →](https://www.thesubtlety.com/cybercasestudies/decisions/remote-support/)

## Source notes

- Kaseya · Incident updates · [Important Notice August 4th, 2021 · VSA incident updates](https://helpdesk.kaseya.com/hc/en-gb/articles/4403440684689-Important-Notice-August-4th-2021)

  The July 2, 10 p.m. update records the initial actions and forecast. See July 6, 10 p.m. for the delay and July 12, 8 a.m. for hosted availability. The later July 12 posts describe a further restart for performance issues. Times are Eastern.

- Ricoh NZ · July 6 · [Information on the global Kaseya ransomware attack](https://www.ricoh.co.nz/news/information-on-the-global-kaseya-ransomware-attack)

  July 5, 2021, updated at 9 a.m. on July 6. See “Key Points” and the description of continuing support. These are Ricoh New Zealand’s servers.

- Kaseya · Startup guide · [VSA SaaS Startup Guide – July 7, 2021](https://helpdesk.kaseya.com/hc/en-gb/articles/4403709476369-VSA-SaaS-Startup-Guide-July-7-2021)

  Introduction on the queue and suspended agents. Steps 2–4 describe the proposed trial group and remote control check. The guide covers the hosted service.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
