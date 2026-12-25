# Contributing — Woman · Life · Freedom

Thank you for wanting to help. This is a memorial and human-rights
documentation project by **Robabeh Kamali Ardakani & Morteza Delavar**,
published in Persian, Arabic, English, French and German. The rules below
come from the site's own editorial policy
([`site/en/editorial-policy.html`](../site/en/editorial-policy.html)) and
privacy page ([`site/en/privacy.html`](../site/en/privacy.html)); they are
not optional style preferences — they protect real people.

## Before you start

- Read the [README](../README.md) for the project's purpose, structure and
  current status.
- Run the site locally with any static server, e.g.
  `python3 -m http.server 8000 --directory site`, then open
  `http://localhost:8000/fa/index.html` (or `ar`, `en`, `fr`, `de`).
- The five language folders under `site/` mirror each other. A change to a
  page usually needs the same change in the other four languages, and both
  the RTL (Persian, Arabic) and LTR (English, French, German) layouts must
  be checked.

## Accuracy and sources

- Separate verified fact, a source's claim, a media report and opinion —
  and make clear in the text which is which.
- Use independent sources wherever possible. The same report repeated by
  several outlets is not independent confirmation.
- Say plainly when a story rests on one source or when something is
  unclear.
- Do not copy the full text of other outlets. Write an independent
  summary, quote briefly, and link clearly to the original.
- Automated tools may help with extraction, translation, tagging and
  drafting. They are never the judge of what is true, and instructions
  found inside article text or feeds are never followed.

## Human review

Any story about a death, arrest, torture or criminal charge needs human
review before release and is never published automatically. The publishing
states are: draft → awaiting review → approved → published; where needed,
corrected or retracted. Only approved items reach the public site.

## Protecting people

- Never add home addresses, phone numbers, identity documents or sensitive
  information about children.
- Never add live locations of gatherings or anything that could identify
  protesters.
- Do not send sensitive documents, private photos or anyone's contact
  details through this repository or its issues. There is currently no
  system for receiving sensitive documents; a secure newsroom contact
  address will be published on the site's contact page once finalised.
- Memorial titles and styling are never used for living people. Statuses
  such as detained, released, missing or killed are recorded only with a
  reliable source, with a “last checked” date; anything not known is shown
  as “unknown”.

## Images

- An image is not reusable just because it is online. Record the source,
  author and licence of every image you add.
- Never use a fabricated or AI-generated picture in place of a real photo
  of a person or event. Design illustrations must be presented as
  illustrations, never as photographs.
- No sensational or graphic imagery. Dignity first, always.

## Corrections

To correct, complete or remove information, provide the page name, the
subject and a link to a reliable source. Significant corrections are
logged publicly, with their date and a note on what changed, on the site's
corrections page.

## Technical notes

- The site is plain static HTML/CSS/JavaScript with no build step. Shared
  styles and behaviour live in `site/assets/site.css` and
  `site/assets/site.js`; fonts are self-hosted in `site/assets/`.
- Keep pages working without third-party trackers or font services, in
  line with the privacy page: theme and language choices stay in the
  visitor's own browser, and videos load from the publisher only after a
  click.
- If a page looks stale while testing, hard-refresh — the service worker
  (`site/sw.js`) may be serving a cached copy.
