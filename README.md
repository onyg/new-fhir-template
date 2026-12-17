<img align="right" width="250" height="47" alt="gematik GmbH" src="img/Gematik_Logo_Flag_With_Background.png"/> <br/>

# FHIR Implementation Guide Template

`onyg.ig.template2` builds on [HL7's FHIR base template](https://github.com/HL7/ig-template-base2). It includes a German interface, a responsive layout, linked citations and section-specific feedback through GitHub Issues.

Version **1.0.0** uses `fhir2.base.template` **1.1.1** and requires **IG Publisher 3.0.10 or later**. See the [release notes](./ReleaseNotes.md) for details.

## Using the template

In your Implementation Guide (IG), add or update the following line in the existing `[IG]` section of `ig.ini` to follow this repository's `main` branch.

```ini
template = https://github.com/onyg/new-fhir-template
```

To use German as the default language, add `i18n-default-lang` to the existing `parameters` section of `sushi-config.yaml`.

```yaml
parameters:
  i18n-default-lang: de
```

Keep the following data files in your IG project. Rebuild the IG after changing them.

## Bibliography

### Define and cite sources

Create `input/data/bibliography.yaml`. Give each source a unique, case-sensitive key.

```yaml
entries:
  - key: FHIR-R4
    author: HL7
    title: FHIR Release 4
    link: https://hl7.org/fhir/R4/
  - key: ISIK
    author: gematik
    title: Informationstechnische Systeme in Krankenhäusern
    link: https://www.gematik.de/anwendungen/isik
```

Use the key in square brackets in your Markdown text.

```markdown
The profiles use [FHIR-R4]. For the hospital use case, see [ISIK].
```

When the page loads, the browser turns each matching citation into a link to the source. Hovering over it shows the author and title. Clicking it opens the source in a new tab. Unknown keys and citations inside existing links stay unchanged.

### Display a bibliography table

Add the following Liquid include to a page such as `input/pagecontent/references.md`. The table lists all entries in file order, including sources that have no inline citation.

```liquid
{% include bibliography.html %}
```

To split the table into sections, filter by the exact value of `author`. Separate multiple names with commas and no extra spaces. Exclusions take precedence.

```liquid
## Standards

{% include bibliography.html authors="HL7,ISO" %}

## Other sources

{% include bibliography.html excludeAuthors="HL7,ISO" %}
```

The filters apply only to the table. Inline citations still work throughout the IG.

## Ballot feedback through GitHub Issues

During a ballot, reviewers can click a speech bubble beside a heading or requirement to open a GitHub issue form in a new tab. The form includes a link back to the relevant section. Reviewers enter their feedback and submit the issue themselves. The template does not record votes or submit issues automatically.

### 1. Configure the IG

Add these settings to `input/data/constants.yaml`. Replace `OWNER` and `REPOSITORY` with the GitHub account and repository that should receive feedback. Enable Issues in that repository.

```yaml
ballot: true
ballotIssueGithubLink: "https://github.com/OWNER/REPOSITORY/issues/new?template=ballot.yml"
ballotLinkParameter: page-link
```

### 2. Create the issue form

In the **receiving repository**, add `.github/ISSUE_TEMPLATE/ballot.yml` to the default branch.

For this German example, create the `kommentierung` label in the receiving repository if it does not already exist. Reviewers must describe the problem and identify the affected page. Suggestions, screenshots and additional context are optional.

```yaml
name: "Kommentierung für den IG"
description: "Erstellen Sie einen Kommentar, um uns bei der Verbesserung des Implementierungsleitfadens oder der FHIR-Profile zu helfen."
title: "[Kommentierung] <title>"
labels:
  - kommentierung
body:
  - type: textarea
    id: issue-description
    attributes:
      label: "Beschreibung des Problems"
      description: Beschreiben Sie das Problem oder den Kommentar zum Implementierungsleitfaden oder FHIR-Profil.
      placeholder: Eine klare und präzise Beschreibung des Problems oder Kommentars zum Implementierungsleitfaden oder FHIR-Profil.
    validations:
      required: true
  - type: input
    id: page-link
    attributes:
      label: "Seite des IG oder FHIR-Profils"
      description: Nennen Sie den Titel oder geben Sie einen Link zur betroffenen Seite des Implementierungsleitfadens oder FHIR-Profils an.
      placeholder: Geben Sie einen Link oder Titel der betroffenen Seite oder des FHIR-Profils an.
    validations:
      required: true
  - type: textarea
    id: suggestion
    attributes:
      label: "Vorschlag zur Verbesserung"
      description: Machen Sie Vorschläge zur Verbesserung des Implementierungsleitfadens oder FHIR-Profils.
      placeholder: Ein klarer und präziser Vorschlag zur Verbesserung des Implementierungsleitfadens oder FHIR-Profils.
    validations:
      required: false
  - type: textarea
    id: screenshots
    attributes:
      label: "Screenshots"
      description: Fügen Sie gegebenenfalls Screenshots hinzu, um Ihr Problem oder Ihren Vorschlag zu erläutern.
      placeholder: Fügen Sie hier Screenshots hinzu.
    validations:
      required: false
  - type: textarea
    id: additional-context
    attributes:
      label: "Zusätzlicher Kontext"
      description: Fügen Sie hier weiteren Kontext oder Informationen zum Problem oder Vorschlag hinzu.
      placeholder: Fügen Sie hier weiteren Kontext oder Informationen zum Problem oder Vorschlag hinzu.
    validations:
      required: false
```

The filename must match the `template` query parameter. The input field's `id` must match `ballotLinkParameter`, which defaults to `page-link`. For details, see [GitHub's guide to creating issues with URL parameters](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue#creating-an-issue-from-a-url-query).

### 3. Check the feedback link

Open the published IG and click a speech bubble. Check that **Seite des IG oder FHIR-Profils** contains the published page URL and the expected anchor. The template prefers the enclosing requirement's ID, then the heading's AnchorJS link, then the heading's ID. If none is available, it links to the page.

Use a published build for the ballot because the link comes from the reviewer's browser. A local preview would put a local URL in the issue form.

To close the feedback period, set `ballot: false` in `input/data/constants.yaml` and rebuild the IG. This removes the feedback buttons and leaves existing GitHub issues unchanged.

## License

The [LICENSE](./LICENSE) file contains the Apache License, Version 2.0, with a 2025 copyright notice for gematik GmbH. The [package metadata](./package/package.json) currently lists `CC0-1.0`. These declarations differ and need clarification before redistribution.
