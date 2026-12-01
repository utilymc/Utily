# Utily wiki (source)

Source of the Utily API documentation for wiki.dutobo.com/utily. The pages are written for BlockNote's Markdown import, in English (`en/`) and German (`de/`).

## Files

| Path | What |
| --- | --- |
| `en/*.md`, `de/*.md` | The wiki pages. Same file names in both languages. |
| `llms.txt` | Index for LLMs (llmstxt.org format) with links to every page. |
| `llms-full.txt`, `llms-full.de.txt` | All pages of one language in one file. |
| `viewer/` | Local preview with the real BlockNote editor. |

## Writing rules

The pages only use Markdown that BlockNote imports without losing structure:

- headings `#` to `###`
- paragraphs, **bold**, *italic*, `inline code`, links
- bullet lists and numbered lists, not nested
- tables (GitHub style)
- fenced code blocks with a language (`java`, `json`, `groovy`)

No HTML, no horizontal rules (`---`), no nested lists, no images. Links between pages are relative (`hud.md`).

## Preview

```
cd docs/wiki/viewer
npm install
npm run dev
```

Then open http://localhost:5178. The viewer parses every page with `tryParseMarkdownToBlocks`, shows it read-only in BlockNote and reports lines it could not convert ("Import OK" when there are none).
