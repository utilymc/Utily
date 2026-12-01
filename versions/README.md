# Versions

One folder per Utily version. Utily reads `index.json` and the files below from this repository (and keeps them on
your computer, so they also show without internet).

```
versions/
  index.json            every version: published, prerelease, hash of its files, languages, banner
  1.0.0/
    en_us/
      desc.md           short notes: "# Title", an intro, then "## " sections (the popup and the changelog)
      det-desc.md       detailed description, area by area
      history.md        every change on the way to the release
    de_de/              the same in German (Minecraft's language codes); missing ones fall back to en_us
    banner.webp         release picture, 1200 x 448 (banner.png too)
```

`history.md` has one `## ` section per change, `date[ time] · title`, newest or oldest first (Utily sorts by date):

```markdown
## 2026-11-26 07:07 · Startup crash fixed
<!-- commit: b3ede68 · kind: fix -->

What changed and why.
```

The comment is hidden on GitHub; `kind` is one of `new`, `change`, `fix`, `api`, `docs`.
