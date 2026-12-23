# Unauthorized ScreenConnect installations on managed computers

ConnectWise / Managed services / Provider and responders / 2026

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/screenconnect/)

A technician supporting a customer’s computer remotely might use ScreenConnect every day. One detail distinguished the technician’s installation from another copy of the same software. Each copy reported back to a particular support service. [Blackpoint · Response team](https://blackpointcyber.com/blog/screenconnect-attack-sckit/) · [Huntress · Incident findings](https://www.huntress.com/blog/sckit-worm-rogue-screenconnect)

On November 11, 2026, Blackpoint’s analysts saw a second copy arrive on computers that already had one. They could trace its delivery to the usual support systems. When they followed the connections in the other direction, the new copies were reporting to systems outside the support network. [Blackpoint · Response team](https://blackpointcyber.com/blog/screenconnect-attack-sckit/)

Within 90 minutes, analysts at Huntress saw unauthorized installations on 288 computers across 48 organizations. [Huntress · Incident findings](https://www.huntress.com/blog/sckit-worm-rogue-screenconnect)

At 22:45 UTC, ConnectWise, the company behind ScreenConnect, reported finding five third-party extensions that might be involved. Around 400 partner environments had at least one of them installed. ConnectWise still had to establish how the intruders got in. [ConnectWise · Nov 11](https://www.connectwise.com/company/trust/advisories#screenconnect-original-advisory-2026-11-11)

ConnectWise disabled those extensions where it could act in the cloud. Partners running their own servers had to act for themselves. In its November 12 update the company explained what the 400 counted. “This represents environments with the extensions installed, not confirmed compromises.” [ConnectWise · Nov 12](https://www.connectwise.com/company/trust/advisories#screenconnect-investigation-update)

## November 13

On November 13, Blackpoint reported another wave of activity. This time its investigators pointed to installations that partners ran themselves, where the protective changes were still pending. [Blackpoint · Response team](https://blackpointcyber.com/blog/screenconnect-attack-sckit/)

Huntress counted a further 205 computers across 41 organizations in the November 13 surge. Its analysts could count computers where they saw activity. ConnectWise’s earlier figure of 400 described customer environments, each of which could manage many machines. [Huntress · Incident findings](https://www.huntress.com/blog/sckit-worm-rogue-screenconnect)

For some computers the change that mattered was coming out of isolation. Huntress saw them become infected again shortly afterwards. Its report gives no count for that group. [Huntress · Incident findings](https://www.huntress.com/blog/sckit-worm-rogue-screenconnect)

On November 16, ConnectWise closed its investigation and told partners to keep the five extensions disabled. The company warned that its findings couldn’t tell an individual customer whether its computers were safe. [ConnectWise · Nov 16](https://www.connectwise.com/company/trust/advisories#screenconnect-update-2026-11-16-investigation-complete)

## Read alongside

[Two supply chain incidents at OpenAI](https://www.thesubtlety.com/cybercasestudies/cases/openai-rollout/)

At OpenAI, two devices affected by a later incident still lacked the settings engineers had expected to protect them.

[Restarting Kaseya’s hosted VSA service](https://www.thesubtlety.com/cybercasestudies/cases/kaseya-cloud/)

Kaseya took its whole hosted service offline and left each customer to decide when its computers could reconnect.

## Compare decisions

- [Remote support →](https://www.thesubtlety.com/cybercasestudies/decisions/remote-support/)

## Source notes

- Blackpoint · Response team · [ScreenConnect Attack · SCKit Turns Remote Support Into an Attack Platform](https://blackpointcyber.com/blog/screenconnect-attack-sckit/)

  November 2026. “Executive Summary” on the November 11 observations and “APG SITREP UPDATE 03”, November 13, 14:23 ET, on the second wave. These are Blackpoint’s observations.

- Huntress · Incident findings · [SCKit Worm Installs Rogue ScreenConnect Clients and Session Cookie Relays Across Hundreds of Endpoints](https://www.huntress.com/blog/sckit-worm-rogue-screenconnect)

  November 2026. Opening findings and first paragraph of “Technical Details” for November 11. “Mitigation Guidance” describes reinfection after isolation. November 13 numbers are a separate observation.

- ConnectWise · Nov 11 · [ScreenConnect security advisory · Precautionary extension disabling and partner guidance](https://www.connectwise.com/company/trust/advisories#screenconnect-original-advisory-2026-11-11)

  Original advisory, November 11, 2026, 22:45 UTC. Reports of unauthorized access, five third-party extensions and the initial estimate of installations.

- ConnectWise · Nov 12 · [ScreenConnect security advisory · Precautionary extension disabling and partner guidance](https://www.connectwise.com/company/trust/advisories#screenconnect-investigation-update)

  November 12, 2026, 02:45 UTC. See “Current assessment” and “Actions ConnectWise is taking” for the basis of the count and limits of the provider’s authority.

- ConnectWise · Nov 16 · [ScreenConnect security advisory · Precautionary extension disabling and partner guidance](https://www.connectwise.com/company/trust/advisories#screenconnect-update-2026-11-16-investigation-complete)

  November 16, 2026, 20:00 UTC. See the status, five extensions to remain disabled and what closing the investigation established for individual environments.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
