# Restarting Kaseya’s hosted VSA service

Kaseya / Remote management / Service provider / 2021

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/kaseya-cloud/)

Support companies used Kaseya’s VSA software to manage many customers’ computers from one place. Some operated the central server themselves. Others paid Kaseya to run it for them. [Kaseya · Incident updates](https://helpdesk.kaseya.com/hc/en-gb/articles/4403440684689-Important-Notice-August-4th-2021)

On July 2, 2021, Kaseya’s response team heard of a possible attack. The first indications pointed to customers who ran their own VSA servers. Kaseya asked them to shut those servers down. [Kaseya · Incident updates](https://helpdesk.kaseya.com/hc/en-gb/articles/4403440684689-Important-Notice-August-4th-2021)

The company also shut down the service it hosted itself. It had received no reports of compromise from customers using that service. That night, Kaseya estimated it could bring them back online within 24 to 48 hours. [Kaseya · Incident updates](https://helpdesk.kaseya.com/hc/en-gb/articles/4403440684689-Important-Notice-August-4th-2021)

## July 6

By July 6, Ricoh New Zealand was briefing customers on the ransomware attack. It said it was keeping its own VSA servers off despite finding no evidence of compromise. Event log and performance alerts were unavailable. Alerts for backups, networks and antivirus still worked. Staff continued to provide remote and on-site support. [Ricoh NZ · July 6](https://www.ricoh.co.nz/news/information-on-the-global-kaseya-ransomware-attack)

At 9 p.m. Eastern time on July 6, Kaseya told customers that the hosted rollout had started. Servers would come back through the night. The company expected everyone to have access by six the next morning and promised progress reports every hour. [Kaseya · Incident updates](https://helpdesk.kaseya.com/hc/en-gb/articles/4403440684689-Important-Notice-August-4th-2021)

At 10 p.m., the next update brought word that a problem during the rollout had stopped the release. The service would miss its deadline. [Kaseya · Incident updates](https://helpdesk.kaseya.com/hc/en-gb/articles/4403440684689-Important-Notice-August-4th-2021)

## Before the restart

On July 7, Kaseya told hosted customers it had cleared the jobs that had accumulated during the shutdown. Each managed computer ran a program called an agent. Kaseya had suspended all of them. When the service came back, an agent would need the customer’s permission before it could reconnect or accept work. [Kaseya · Startup guide](https://helpdesk.kaseya.com/hc/en-gb/articles/4403709476369-VSA-SaaS-Startup-Guide-July-7-2021)

Kaseya suggested trying a small group of machines first. Before reconnecting more, customers could check whether a technician could open a remote session and control a computer again. [Kaseya · Startup guide](https://helpdesk.kaseya.com/hc/en-gb/articles/4403709476369-VSA-SaaS-Startup-Guide-July-7-2021)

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
