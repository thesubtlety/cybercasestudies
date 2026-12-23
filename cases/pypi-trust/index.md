# Extending two-factor authentication across PyPI

PyPI / Software supply chain / Package registry / 2023–24

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/pypi-trust/)

On a Python Package Index project page, a developer could look up the people who could publish the next release. For the maintainers of the index, known as PyPI, each of those names represented an account they needed to protect. [PyPI · Policy](https://blog.pypi.org/posts/2023-05-25-securing-pypi-with-2fa/)

PyPI could rank projects by downloads. It had already required a second sign-in factor for its most popular projects. [PyPI · Policy](https://blog.pypi.org/posts/2023-05-25-securing-pypi-with-2fa/) · [PyPI · Enforcement](https://blog.pypi.org/posts/2024-01-01-2fa-enforced/)

Download counts were a convenient way to decide whom to ask first. In May 2023 the team explained why it was uncomfortable using the same numbers to decide where to stop. [PyPI · Policy](https://blog.pypi.org/posts/2023-05-25-securing-pypi-with-2fa/)

A developer could pick a popular program by name. The installer could then fetch several other packages the developer had never heard of. The people who maintained those packages would have a say in what ran on the developer’s machine too. [PyPI · Policy](https://blog.pypi.org/posts/2023-05-25-securing-pypi-with-2fa/)

As PyPI put it, “it only takes one compromised project in someone's dependency set” to put that person’s computer at risk. [PyPI · Policy](https://blog.pypi.org/posts/2023-05-25-securing-pypi-with-2fa/)

PyPI moved the boundary. An extra step at sign-in cost time for users and work for the registry, so the question became what the account could do. By the end of 2023 anyone who could maintain a project or organization would need that second check, however small the project. [PyPI · Policy](https://blog.pypi.org/posts/2023-05-25-securing-pypi-with-2fa/)

## After the upload

In August, PyPI began emailing people who had just uploaded a file without having enabled two-factor authentication. By January the registry had sent more than 474,000 emails. [PyPI · Enforcement](https://blog.pypi.org/posts/2024-01-01-2fa-enforced/)

On January 1, 2024, PyPI confirmed the rule was in force for all users. Anyone who had yet to enroll would have to do so before managing a project or uploading a file. [PyPI · Enforcement](https://blog.pypi.org/posts/2024-01-01-2fa-enforced/)

## Read alongside

[Google’s switch from one-time codes to security keys](https://www.thesubtlety.com/cybercasestudies/cases/google-keys/)

Google kept track of how often staff needed help after it switched to hardware keys.

[HashiCorp’s signing change and Terraform downloads](https://www.thesubtlety.com/cybercasestudies/cases/hashicorp/)

HashiCorp had to account for software that automatically checked whether the publisher of a new release was one it trusted.

## Compare decisions

- [Trusted systems →](https://www.thesubtlety.com/cybercasestudies/decisions/trusted-systems/)

## Source notes

- PyPI · Policy · [Securing PyPI accounts via Two-Factor Authentication](https://blog.pypi.org/posts/2023-05-25-securing-pypi-with-2fa/)

  May 25, 2023. Opening announcement and “Why every project or organization maintainer?” cover earlier enrollment, the cost of the rule and small dependencies.

- PyPI · Enforcement · [2FA Required for PyPI](https://blog.pypi.org/posts/2024-01-01-2fa-enforced/)

  Mike Fiedler, January 1, 2024. Opening requirements and “Why didn’t I hear about this?” cover the July 2022 giveaway, August 2023 email campaign and message count.

---

An experimental casebook inspired by [Gary Klein’s work on decision making](https://www.gary-klein.com/rpd) and [Cedric Chin’s Commoncog Case Library](https://commoncog.com/c/). LLMs wrote most of the text. [Issues welcome](https://github.com/thesubtlety/cybercasestudies/issues).
