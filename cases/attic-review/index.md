# Tracing a bank customer’s missing €21,000

Attic Security / Payment fraud / Incident responder / 2021–22

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/attic-review/)

The customer knew roughly how much money he was missing. He couldn’t show the investigator where it had gone. Rabobank had blocked his card after he reported the fraud, and he could no longer get into online banking. [Attic Security · Responder](https://atticsecurity.com/en/blog/recovering-21k-after-helpdesk-fraud/)

It was December 30, 2021. The previous evening the customer had installed AnyDesk to share his screen with someone he believed worked for the bank. His screen had gone black several times. About €21,000 was gone. [Attic Security · Responder](https://atticsecurity.com/en/blog/recovering-21k-after-helpdesk-fraud/)

The investigator, who later wrote about the case for Attic Security, asked the customer to leave the computer untouched in case police wanted to examine it. Later that day the police said they wouldn’t. [Attic Security · Responder](https://atticsecurity.com/en/blog/recovering-21k-after-helpdesk-fraud/)

The customer initially remembered a counterfeit Rabobank website. As he talked it through, he also remembered searching for AnyDesk at the caller’s request. The investigator could check the sequence of pages the browser had visited even while the bank account was inaccessible. [Attic Security · Responder](https://atticsecurity.com/en/blog/recovering-21k-after-helpdesk-fraud/)

The responder used TeamViewer to collect the browser history from the same computer. During the earlier AnyDesk session, someone had visited a Rolex page on Farfetch, gone through checkout and reached a payment page at Rabobank. [Attic Security · Responder](https://atticsecurity.com/en/blog/recovering-21k-after-helpdesk-fraud/)

The investigator was convinced someone had got into the account and transferred money to their own bank. So the Rolex looked like one piece of a larger puzzle. “I was still looking for the actual break-in to online banking.” The investigator saved a copy of the history to study the next day. [Attic Security · Responder](https://atticsecurity.com/en/blog/recovering-21k-after-helpdesk-fraud/)

## New Year’s Eve

On December 31 a question occurred to the investigator. Would iDEAL, the payment service in the browser history, let a customer spend €21,000 in one go? A check of the limits showed it would. The watch could account for the entire loss. [Attic Security · Responder](https://atticsecurity.com/en/blog/recovering-21k-after-helpdesk-fraud/)

If it was a purchase, there was an order someone might still be able to cancel. The investigator spent New Year’s Eve contacting three companies. The browser history supplied a transaction number for Farfetch and separate references for Rabobank and the payment processor, Adyen. [Attic Security · Responder](https://atticsecurity.com/en/blog/recovering-21k-after-helpdesk-fraud/)

On January 4 word came back that the order would be cancelled and the money refunded. The customer got a new card that day and checked his account. The money was back. [Attic Security · Responder](https://atticsecurity.com/en/blog/recovering-21k-after-helpdesk-fraud/)

In the responder’s reconstruction, the customer had confirmed a purchase on his own bank’s screen, believing it was a security check. The responder couldn’t say which contact, if any, had secured the refund. [Attic Security · Responder](https://atticsecurity.com/en/blog/recovering-21k-after-helpdesk-fraud/)

## Read alongside

[A false support call using Microsoft Quick Assist](https://www.thesubtlety.com/cybercasestudies/cases/quick-assist/)

An employee ended a remote session when the caller kept failing to install what looked like a spam filter.

[Unauthorized ScreenConnect installations on managed computers](https://www.thesubtlety.com/cybercasestudies/cases/screenconnect/)

At the companies Blackpoint investigated, a second copy of the usual support software connected computers to an unfamiliar operator.

## Compare decisions

- [Remote support →](https://www.thesubtlety.com/cybercasestudies/decisions/remote-support/)

## Source notes

- Attic Security · Responder · [How we recovered 21k after helpdesk fraud](https://atticsecurity.com/en/blog/recovering-21k-after-helpdesk-fraud/)

  December 18, 2025. The responder’s retrospective covers the report, the wait for police, the browser history, the iDEAL purchase and the customer’s confirmation on January 4. The conclusion reconstructs what the customer thought he was approving.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
