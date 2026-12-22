# Extending two-factor authentication across PyPI

PyPI / Software supply chain / Package registry / 2023–24

[Cybersecurity Casebook](https://www.thesubtlety.com/cybercasestudies/cases/pypi-trust/)

Developers use the Python Package Index, or PyPI, to publish software that other people can install. Control of a project’s account gives its maintainers a continuing say in what reaches those people. [PyPI · Policy](https://blog.pypi.org/posts/2023-05-25-securing-pypi-with-2fa/)

PyPI could rank projects by downloads. It had already required a second sign-in factor for its most popular projects. [PyPI · Policy](https://blog.pypi.org/posts/2023-05-25-securing-pypi-with-2fa/) · [PyPI · Enforcement](https://blog.pypi.org/posts/2024-01-01-2fa-enforced/)

PyPI described the promise it made to anyone looking at a project page. The names on that page were supposed to tell you who could change the software, upload a new release or delete one. A download count said something about the size of that audience. It said very little about who else depended on the project. [PyPI · Policy](https://blog.pypi.org/posts/2023-05-25-securing-pypi-with-2fa/)

In May 2023, PyPI explained what a count of downloads left out. A person might choose one popular program and, in the process, install many other people’s packages. Each had a maintainer who could publish the next version. [PyPI · Policy](https://blog.pypi.org/posts/2023-05-25-securing-pypi-with-2fa/)

As PyPI put it, “it only takes one compromised project in someone's dependency set” to put that person’s computer at risk. [PyPI · Policy](https://blog.pypi.org/posts/2023-05-25-securing-pypi-with-2fa/)

Requiring an extra sign-in step cost time for both users and PyPI. The registry decided to require it for every account that maintained a project or organization by the end of 2023, regardless of downloads. [PyPI · Policy](https://blog.pypi.org/posts/2023-05-25-securing-pypi-with-2fa/)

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
