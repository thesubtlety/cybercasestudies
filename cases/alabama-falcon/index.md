# Restoring Alabama’s servers after the Falcon update

University of Alabama / Server protection / Campus security team / 2024

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/alabama-falcon/)

At the University of Alabama, the campus security team had a plan for testing new versions of CrowdStrike’s Falcon security software before they reached its most important servers. [Alabama · Campus review](https://oit.ua.edu/2024/07/24/how-oit-resolved-a-critical-incident-with-crowdstrike-and-enhanced-security-protocols/)

The campus security team had chosen to “defer sensor updates” on critical systems. That gave staff time to see how a release behaved on other computers first. [Alabama · Campus review](https://oit.ua.edu/2024/07/24/how-oit-resolved-a-critical-incident-with-crowdstrike-and-enhanced-security-protocols/)

Around midnight on July 19, 2024, the university got alerts about server outages. Windows machines were rebooting over and over. The systems and security teams investigated with CrowdStrike support. [Alabama · Campus review](https://oit.ua.edu/2024/07/24/how-oit-resolved-a-critical-incident-with-crowdstrike-and-enhanced-security-protocols/)

By 4 a.m. the teams had most systems back. They worked with individual campus units on the remaining problems until 10 a.m. [Alabama · Campus review](https://oit.ua.edu/2024/07/24/how-oit-resolved-a-critical-incident-with-crowdstrike-and-enhanced-security-protocols/)

The campus technology office later explained why a server could be running an older version of Falcon and crash along with the rest. The delay applied to major versions of the sensor. CrowdStrike also sent the installed software new instructions about what to detect. Those arrived overnight even on the machines set to wait. [Alabama · Campus review](https://oit.ua.edu/2024/07/24/how-oit-resolved-a-critical-incident-with-crowdstrike-and-enhanced-security-protocols/)

CrowdStrike gave customers a way to delay those changes too. Alabama split the rollout into three groups. Test systems would go first, followed by less critical systems already in use. The servers the campus had originally meant to protect would go last. [Alabama · Campus review](https://oit.ua.edu/2024/07/24/how-oit-resolved-a-critical-incident-with-crowdstrike-and-enhanced-security-protocols/)

Background [The CrowdStrike outage on Wikipedia](https://en.wikipedia.org/wiki/2024_CrowdStrike-related_IT_outages)

## Decisions in this case

### Which updates the campus could delay

**July 19**

Alabama had already chosen to hold back major versions of the sensor on critical machines. That setting left the daily changes to what the sensor looked for untouched. [Alabama · Campus review](https://oit.ua.edu/2024/07/24/how-oit-resolved-a-critical-incident-with-crowdstrike-and-enhanced-security-protocols/)

**After the outage**

CrowdStrike let customers delay content updates too. Alabama put test machines first, then less critical machines in use. Critical systems would receive the update last. The campus didn’t specify what would halt that sequence. [Alabama · Campus review](https://oit.ua.edu/2024/07/24/how-oit-resolved-a-critical-incident-with-crowdstrike-and-enhanced-security-protocols/)

## Read alongside

[Kinsta’s response to the PHP2Shell vulnerabilities](https://www.thesubtlety.com/cybercasestudies/cases/kinsta/)

Kinsta had a count of protected websites when it closed the incident and checked again afterward.

[Restoring clinical computers at Upstate Medical University](https://www.thesubtlety.com/cybercasestudies/cases/upstate/)

At Upstate Medical University the choice was which computers to repair first when thousands needed individual attention.

## Compare decisions

- [Security update rollback →](https://www.thesubtlety.com/cybercasestudies/decisions/security-rollback/)

## Source notes

- Alabama · Campus review · [How OIT Resolved a Critical Incident with Crowdstrike and Enhanced Security Protocols](https://oit.ua.edu/2024/07/24/how-oit-resolved-a-critical-incident-with-crowdstrike-and-enhanced-security-protocols/)

  University of Alabama Office of Information Technology, July 2024. Read the opening account and What We’ve Done to Prevent Future Incidents for the local recovery times, the original setting and the three groups.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
