# Publishing a post / Beiträge veröffentlichen

> **English only for now (decision 30.12.2026).** Write new posts and pages in English only, with
> `lang: en` and no `translation` field. Without `translation` the language switch and the
> `hreflang` links disappear automatically. Exception: the legal pages (`impressum.html`,
> `datenschutz.html` with `legal.md`, `privacy.md`) stay a German/English pair. The German
> strings in `_data/portfolio.json` and the `de` branches in the layouts are kept so that German
> can return later; the removed German pages are in the Git history (commit that introduced this note).

## English

Copy an existing pair of Markdown files in `_posts/`. Use the publication date in both filenames (`YYYY-MM-DD-slug.md`) and in the two `date` fields. Replace the title, description, series and body in each language.

- Set `lang` to `en` or `de`. Give each post a unique `permalink` under `/blog/` or `/de/blog/`. Point each `translation` to the other permalink.
- All published posts appear in the blog for their language. Use `topic: engineering` for a practical post like Audio Conductor.
- Use `topic: research` for Research Notes. Add `project: hsa` for a note that should also appear on the HSA page. Give other projects their own identifier.

Before merging, test both language links and check the blog, notes and project lists. Keep private repository links and unpublished data out of public posts.

## Deutsch

Kopiere ein bestehendes Paar von Markdown-Dateien in `_posts/`. Verwende das Veröffentlichungsdatum in beiden Dateinamen (`JJJJ-MM-TT-slug.md`) und in beiden `date`-Feldern. Ersetze Titel, Beschreibung, Serie und Text in beiden Sprachen.

- Setze `lang` auf `en` oder `de`. Vergib pro Beitrag einen eindeutigen `permalink` unter `/blog/` oder `/de/blog/`. Setze `translation` jeweils auf den Permalink der anderen Sprachfassung.
- Alle veröffentlichten Beiträge erscheinen im Blog ihrer Sprache. Verwende für einen Praxisbericht wie Audio Conductor `topic: engineering`.
- Verwende für Forschungsnotizen `topic: research`. Mit `project: hsa` erscheint die Notiz auch auf der HSA-Seite. Vergib für andere Projekte eine eigene Kennung.

Prüfe vor dem Zusammenführen beide Sprachwechsel und die Listen auf Blog-, Notiz- und Projektseite. Lass private Repo-Links und unveröffentlichte Daten aus öffentlichen Beiträgen heraus.

## Graphics and language links / Grafiken und Sprachwechsel

- Set `cover` to an image path such as `/assets/spring.svg` and write a localised `cover_alt`. Use a 3:1 image with the subject centred for the cropped desktop thumbnail. Wrap scientific images in `<figure>` to enable zoom.
- Give corresponding headings the same stable ID in both languages, for example `{:#mechanism}` immediately below a Markdown heading. The language switch links to the visible section. Portfolio strings live in `_data/portfolio.json`.
- Trage unter `cover` den Bildpfad und unter `cover_alt` den übersetzten Alternativtext ein. Verwende ein Bild im Format 3:1 mit mittigem Motiv für den Desktop-Ausschnitt. Setze wissenschaftliche Abbildungen für die Zoomfunktion in `<figure>`.
- Vergib für zusammengehörige Überschriften in beiden Sprachen dieselbe ID, etwa `{:#mechanism}` direkt unter einer Markdown-Überschrift. So bleibt der sichtbare Abschnitt beim Sprachwechsel erhalten. Die Portfoliotexte stehen in `_data/portfolio.json`.
