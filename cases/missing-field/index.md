# A missing field in a security alert

Reza Hosseinzadeh / Detection engineering / Exercise participant / 2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/missing-field/)

Reza Hosseinzadeh’s team invited the people who’d played the intruders to sit down with the defenders. Both sides knew what the testers had managed to do. Now they could repeat an action while the defenders watched for it. [Reza Hosseinzadeh](https://www.linkedin.com/posts/drrezahosseinzadeh_purpleteam-detectionengineering-mitreattack-activity-7507470751860531200-N058)

The team ran a familiar test involving an attempt to collect credentials. The activity was right there in the logs. The alert they expected never came. [Reza Hosseinzadeh](https://www.linkedin.com/posts/drrezahosseinzadeh_purpleteam-detectionengineering-mitreattack-activity-7507470751860531200-N058)

The team followed the record through the monitoring system. “One field we thought we were parsing had been getting dropped in the pipeline for months,” Hosseinzadeh wrote. [Reza Hosseinzadeh](https://www.linkedin.com/posts/drrezahosseinzadeh_purpleteam-detectionengineering-mitreattack-activity-7507470751860531200-N058)

A person reading the original entry could see the activity. The alerting rule read a set of fields the monitoring system had extracted from that entry. It had been waiting for a value that never reached it. [Reza Hosseinzadeh](https://www.linkedin.com/posts/drrezahosseinzadeh_purpleteam-detectionengineering-mitreattack-activity-7507470751860531200-N058)

They fixed the problem and ran the same test again. In under two minutes the alert fired. Hosseinzadeh timed the delivery of the warning. His account leaves open when someone saw it or acted on it. [Reza Hosseinzadeh](https://www.linkedin.com/posts/drrezahosseinzadeh_purpleteam-detectionengineering-mitreattack-activity-7507470751860531200-N058)

## Read alongside

[Retesting alerts on a file sharing portal](https://www.thesubtlety.com/cybercasestudies/cases/portal-retest/)

The team testing a file sharing portal got alerts to appear on a dashboard and then had to deal with false alarms.

## Compare decisions

- [Detection retesting →](https://www.thesubtlety.com/cybercasestudies/decisions/detection-retesting/)

## Source notes

- Reza Hosseinzadeh · [Purple Team Exercise Highlights Telemetry Gap and Rapid Detection](https://www.linkedin.com/posts/drrezahosseinzadeh_purpleteam-detectionengineering-mitreattack-activity-7507470751860531200-N058)

  September 20, 2026. In the short first-person account, compare the missing field with the timing after the same procedure was repeated. The author gives no organization name or responder timeline. LinkedIn may ask readers to sign in.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
