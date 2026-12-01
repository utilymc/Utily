import { useEffect, useMemo, useState } from "react";
import { MantineProvider } from "@mantine/core";
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";

// Every page of both languages, as raw Markdown (exactly the files the wiki imports).
const files = import.meta.glob("../../{en,de}/*.md", { query: "?raw", import: "default", eager: true });

const ORDER = ["index.md", "getting-started.md", "hud.md", "menu-pages.md", "templates.md", "mod-settings.md", "addons.md", "reference.md", "faq.md"];

function pagesOf(lang) {
  const out = [];
  for (const [path, text] of Object.entries(files)) {
    const m = path.match(/\/(en|de)\/([^/]+\.md)$/);
    if (!m || m[1] !== lang) continue;
    const title = (text.match(/^#\s+(.+)$/m) || [, m[2]])[1].trim();
    out.push({ name: m[2], title, text });
  }
  out.sort((a, b) => {
    const ia = ORDER.indexOf(a.name), ib = ORDER.indexOf(b.name);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.name.localeCompare(b.name);
  });
  return out;
}

/** "#/de/hud.md" -> { lang: "de", page: "hud.md" } */
function readHash() {
  const m = window.location.hash.match(/^#\/(en|de)\/([^#?]+\.md)$/);
  return m ? { lang: m[1], page: m[2] } : { lang: "en", page: "index.md" };
}

/** Counts block types and finds Markdown that BlockNote kept as plain text (a sign the import lost structure). */
function check(blocks) {
  const counts = {};
  const suspicious = [];
  const walk = (list) => {
    for (const b of list) {
      counts[b.type] = (counts[b.type] || 0) + 1;
      if (b.type === "paragraph" && Array.isArray(b.content)) {
        const t = b.content.map((c) => c.text || "").join("");
        if (/^\s*(#{1,6}\s|```|\|.*\||[-*+]\s|\d+\.\s|>\s)/.test(t)) suspicious.push(t.slice(0, 80));
      }
      if (b.children?.length) walk(b.children);
    }
  };
  walk(blocks);
  return { counts, suspicious };
}

export default function App() {
  const [route, setRoute] = useState(readHash);
  const [report, setReport] = useState(null);
  const [showRaw, setShowRaw] = useState(false);
  const editor = useCreateBlockNote();

  useEffect(() => {
    const on = () => setRoute(readHash());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  const pages = useMemo(() => pagesOf(route.lang), [route.lang]);
  const page = pages.find((p) => p.name === route.page) || pages[0];

  // The same import the wiki does: Markdown -> BlockNote blocks.
  useEffect(() => {
    if (!page) return;
    const blocks = editor.tryParseMarkdownToBlocks(page.text);
    editor.replaceBlocks(editor.document, blocks);
    setReport(check(blocks));
    window.scrollTo(0, 0);
  }, [editor, page]);

  // Relative links between pages stay inside the viewer.
  const onClick = (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    const m = href.match(/^(?:\.\/)?([\w-]+\.md)(#.*)?$/);
    if (m) {
      e.preventDefault();
      e.stopPropagation();
      window.location.hash = `#/${route.lang}/${m[1]}`;
    }
  };

  const go = (lang, name) => (window.location.hash = `#/${lang}/${name}`);

  return (
    <MantineProvider>
      <div className="layout">
        <aside>
          <div className="brand">Utily wiki</div>
          <div className="langs">
            {["en", "de"].map((l) => (
              <button key={l} className={l === route.lang ? "on" : ""} onClick={() => go(l, page ? page.name : "index.md")}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <nav>
            {pages.map((p) => (
              <a key={p.name} href={`#/${route.lang}/${p.name}`} className={p === page ? "on" : ""}>
                {p.title}
              </a>
            ))}
          </nav>
          <div className="note">
            Preview with the real BlockNote editor (read-only). Pages are parsed with <code>tryParseMarkdownToBlocks</code>, the same way the wiki imports Markdown.
          </div>
        </aside>
        <main onClickCapture={onClick}>
          <div className="bar">
            <span className="file">{route.lang}/{page?.name}</span>
            {report && (
              <span className={report.suspicious.length ? "warn" : "ok"}>
                {report.suspicious.length ? `${report.suspicious.length} lines not converted` : "Import OK"}
              </span>
            )}
            <label>
              <input type="checkbox" checked={showRaw} onChange={(e) => setShowRaw(e.target.checked)} /> Markdown
            </label>
          </div>
          {report && (
            <div className="types">
              {Object.entries(report.counts).map(([k, v]) => (
                <span key={k}>
                  {k} {v}
                </span>
              ))}
            </div>
          )}
          {report?.suspicious.length > 0 && (
            <ul className="suspicious">
              {report.suspicious.map((s, i) => (
                <li key={i}>
                  <code>{s}</code>
                </li>
              ))}
            </ul>
          )}
          {showRaw && <pre className="raw">{page?.text}</pre>}
          <BlockNoteView editor={editor} editable={false} theme="light" />
        </main>
      </div>
    </MantineProvider>
  );
}
