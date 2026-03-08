import React, { useState, useEffect, useCallback, useRef } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { html as htmlLang } from '@codemirror/lang-html';
import { css as cssLang } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { githubLight } from '@uiw/codemirror-theme-github';
import {
  Save, RotateCcw, Maximize2, X, Terminal, Eye,
  Check, Minus, Plus, Clock, Code2
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

type Category = 'HTML' | 'CSS' | 'JavaScript';
type EditorTab = 'html' | 'css' | 'js';
type ConsoleLine = { level: 'log' | 'warn' | 'error' | 'info'; text: string };

const STORAGE_KEY = (cat: Category) => `webdevlearn_project_work_${cat}`;

const STARTERS: Record<Category, { html: string; css: string; js: string; defaultTab: EditorTab }> = {
  HTML: {
    defaultTab: 'html',
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My HTML Project</title>
  <style>
    /* Add your styles here */
    body {
      font-family: sans-serif;
      margin: 0;
      padding: 24px;
      color: #222;
    }
  </style>
</head>
<body>

  <!-- Start building your project here -->
  <h1>My Project</h1>
  <p>Replace this with your content.</p>

  <script>
    // Add JavaScript here if needed
  </script>
</body>
</html>`,
    css: `/* Extra styles — or put everything in the <style> tag in your HTML */`,
    js: `// Extra scripts — or put everything in the <script> tag in your HTML`,
  },

  CSS: {
    defaultTab: 'css',
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My CSS Project</title>
</head>
<body>

  <!-- Build your HTML structure here -->
  <div class="container">
    <h1>My Project</h1>
    <p>Add more HTML here to match your project requirements.</p>
  </div>

</body>
</html>`,
    css: `/* Write your CSS styles here */

body {
  font-family: sans-serif;
  margin: 0;
  padding: 24px;
  background: #f9f9f9;
  color: #222;
}

.container {
  max-width: 800px;
  margin: 0 auto;
}`,
    js: `// Add interactivity here if needed`,
  },

  JavaScript: {
    defaultTab: 'js',
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My JavaScript Project</title>
</head>
<body>

  <!-- Build your HTML structure here -->
  <div id="app">
    <h1>My Project</h1>
    <!-- Add HTML elements your JS will use -->
  </div>

</body>
</html>`,
    css: `/* Style your project here */

body {
  font-family: sans-serif;
  margin: 0;
  padding: 24px;
  color: #222;
}

#app {
  max-width: 700px;
  margin: 0 auto;
}`,
    js: `// Write your JavaScript here

// Example: get a reference to the app div
const app = document.getElementById('app');

// Start coding your project below
`,
  },
};

function buildPreview(html: string, css: string, js: string): string {
  const msgScript = `
    (function() {
      var _log = console.log, _warn = console.warn, _error = console.error, _info = console.info;
      function send(level, args) {
        window.parent.postMessage({ __wdl_fp: true, level: level,
          text: args.map(function(a){ return typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a); }).join(' ')
        }, '*');
      }
      console.log   = function() { _log.apply(console, arguments);   send('log',   [].slice.call(arguments)); };
      console.warn  = function() { _warn.apply(console, arguments);  send('warn',  [].slice.call(arguments)); };
      console.error = function() { _error.apply(console, arguments); send('error', [].slice.call(arguments)); };
      console.info  = function() { _info.apply(console, arguments);  send('info',  [].slice.call(arguments)); };
      window.addEventListener('error', function(e) {
        send('error', ['Uncaught ' + e.message + (e.lineno ? ' (line ' + e.lineno + ')' : '')]);
      });
    })();
  `;

  // Inject CSS and JS into the HTML document
  let doc = html;
  const cssBlock = css.trim() ? `<style>${css}</style>` : '';
  const jsBlock = js.trim() ? `<script>${msgScript}try{${js}}catch(e){window.parent.postMessage({__wdl_fp:true,level:'error',text:'Uncaught '+e.message},'*');}<\/script>` : `<script>${msgScript}<\/script>`;

  if (/<\/head>/i.test(doc)) {
    doc = doc.replace(/<\/head>/i, `${cssBlock}\n</head>`);
  } else {
    doc = cssBlock + doc;
  }
  if (/<\/body>/i.test(doc)) {
    doc = doc.replace(/<\/body>/i, `${jsBlock}\n</body>`);
  } else {
    doc = doc + jsBlock;
  }
  return doc;
}

interface SavedWork { html: string; css: string; js: string; savedAt: number }

function loadWork(category: Category): SavedWork | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY(category));
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function saveWork(category: Category, html: string, css: string, js: string): number {
  const savedAt = Date.now();
  localStorage.setItem(STORAGE_KEY(category), JSON.stringify({ html, css, js, savedAt }));
  return savedAt;
}

const TAB_LABELS: Record<EditorTab, { label: string; ext: string; color: string }> = {
  html: { label: 'HTML', ext: '.html', color: '#e44d26' },
  css:  { label: 'CSS',  ext: '.css',  color: '#264de4' },
  js:   { label: 'JS',   ext: '.js',   color: '#c9a000' },
};

const FONT_SIZES = [11, 13, 15] as const;

interface Props {
  category: Category;
  accentColor: string;
}

export function FinalProjectEditor({ category, accentColor }: Props) {
  const { lang } = useI18n();
  const starter = STARTERS[category];

  const [html, setHtml] = useState(starter.html);
  const [css, setCss]   = useState(starter.css);
  const [js, setJs]     = useState(starter.js);
  const [editorTab, setEditorTab] = useState<EditorTab>(starter.defaultTab);
  const [previewTab, setPreviewTab] = useState<'preview' | 'console'>('preview');
  const [srcDoc, setSrcDoc] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [consoleLines, setConsoleLines] = useState<ConsoleLine[]>([]);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [justSaved, setJustSaved] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [fontIdx, setFontIdx] = useState(1);
  const [hasUnsaved, setHasUnsaved] = useState(false);
  const fontSize = FONT_SIZES[fontIdx];

  // Load saved work on mount
  useEffect(() => {
    const saved = loadWork(category);
    if (saved) {
      setHtml(saved.html);
      setCss(saved.css);
      setJs(saved.js);
      setSavedAt(saved.savedAt);
    }
  }, [category]);

  // Listen for console messages from iframe
  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (!e.data?.__wdl_fp) return;
      setConsoleLines(prev => [...prev, { level: e.data.level, text: e.data.text }]);
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  // Auto-update preview with debounce
  useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => {
      setConsoleLines([]);
      setSrcDoc(buildPreview(html, css, js));
      setIsLoading(false);
    }, 400);
    return () => clearTimeout(t);
  }, [html, css, js]);

  // Track unsaved changes
  useEffect(() => { setHasUnsaved(true); }, [html, css, js]);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      }
      if (e.key === 'Escape' && fullscreen) setFullscreen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [fullscreen, html, css, js]);

  const handleSave = useCallback(() => {
    const ts = saveWork(category, html, css, js);
    setSavedAt(ts);
    setHasUnsaved(false);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2200);
  }, [category, html, css, js]);

  const handleReset = () => {
    if (!window.confirm(lang === 'id'
      ? 'Reset semua kode ke template awal? Perubahan yang belum disimpan akan hilang.'
      : 'Reset all code to the starter template? Unsaved changes will be lost.')) return;
    setHtml(starter.html);
    setCss(starter.css);
    setJs(starter.js);
    setHasUnsaved(false);
  };

  const formatSaved = (ts: number) => {
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const errorCount = consoleLines.filter(l => l.level === 'error').length;

  const currentCode = editorTab === 'html' ? html : editorTab === 'css' ? css : js;
  const setCurrentCode = editorTab === 'html' ? setHtml : editorTab === 'css' ? setCss : setJs;
  const currentExtension = editorTab === 'html' ? [htmlLang()] : editorTab === 'css' ? [cssLang()] : [javascript({ jsx: true })];

  const toolbar = (isFs = false) => (
    <div className="flex items-center justify-between px-3 py-2 bg-secondary/50 border-b border-border flex-wrap gap-2">
      {/* File tabs */}
      <div className="flex items-center gap-0.5">
        {(['html', 'css', 'js'] as EditorTab[]).map(tab => {
          const meta = TAB_LABELS[tab];
          const active = editorTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setEditorTab(tab)}
              data-testid={`tab-editor-${tab}`}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                active ? 'text-white shadow-sm' : 'text-muted-foreground hover:bg-secondary'
              }`}
              style={active ? { backgroundColor: meta.color } : {}}
            >
              <Code2 className="w-3 h-3" />
              {meta.label}
            </button>
          );
        })}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-0.5">
        <button onClick={() => setFontIdx(i => Math.max(0, i - 1))} disabled={fontIdx === 0}
          className="p-1.5 rounded text-muted-foreground hover:bg-secondary transition-colors disabled:opacity-30"
          title="Decrease font size">
          <Minus className="w-3 h-3" />
        </button>
        <span className="text-[10px] text-muted-foreground w-6 text-center select-none">{fontSize}</span>
        <button onClick={() => setFontIdx(i => Math.min(FONT_SIZES.length - 1, i + 1))} disabled={fontIdx === FONT_SIZES.length - 1}
          className="p-1.5 rounded text-muted-foreground hover:bg-secondary transition-colors disabled:opacity-30"
          title="Increase font size">
          <Plus className="w-3 h-3" />
        </button>

        <div className="w-px h-4 bg-border mx-1" />

        <button onClick={handleReset}
          className="p-1.5 rounded text-muted-foreground hover:bg-secondary transition-colors"
          title={lang === 'id' ? 'Reset ke template' : 'Reset to starter'}
          data-testid="button-fp-reset">
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        {!isFs && (
          <button onClick={() => setFullscreen(true)}
            className="p-1.5 rounded text-muted-foreground hover:bg-secondary transition-colors"
            title={lang === 'id' ? 'Layar penuh' : 'Fullscreen'}
            data-testid="button-fp-fullscreen">
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        )}

        {isFs && (
          <button onClick={() => setFullscreen(false)}
            className="p-1.5 rounded text-muted-foreground hover:bg-secondary transition-colors"
            title="Exit fullscreen (Esc)"
            data-testid="button-fp-exit-fullscreen">
            <X className="w-4 h-4" />
          </button>
        )}

        <div className="w-px h-4 bg-border mx-1" />

        <button
          onClick={handleSave}
          data-testid="button-fp-save"
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
            justSaved
              ? 'bg-emerald-100 text-emerald-700'
              : hasUnsaved
              ? 'text-white shadow-sm hover:opacity-90'
              : 'bg-secondary text-muted-foreground'
          }`}
          style={!justSaved && hasUnsaved ? { backgroundColor: accentColor } : {}}
          title={lang === 'id' ? 'Simpan (Ctrl+S)' : 'Save (Ctrl+S)'}
        >
          {justSaved
            ? <><Check className="w-3.5 h-3.5" /><span data-testid="fp-save-success">{lang === 'id' ? 'Tersimpan!' : 'Saved!'}</span></>
            : <><Save className="w-3.5 h-3.5" /><span>{lang === 'id' ? 'Simpan' : 'Save'}</span></>
          }
        </button>
      </div>
    </div>
  );

  const editorPane = (height: string) => (
    <div className="flex-1 overflow-auto bg-[#f6f8fa]" style={{ minHeight: 0 }}>
      <CodeMirror
        key={editorTab}
        value={currentCode}
        height={height}
        theme={githubLight}
        extensions={currentExtension}
        onChange={(v) => setCurrentCode(v)}
        style={{ fontSize }}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLineGutter: true,
          foldGutter: false,
          dropCursor: false,
          autocompletion: true,
          bracketMatching: true,
          closeBrackets: true,
        }}
      />
    </div>
  );

  const previewPane = (height: string) => (
    <div className="flex flex-col" style={{ height }}>
      {/* Preview / Console tabs */}
      <div className="flex items-center border-b border-border bg-secondary/40 shrink-0">
        <button
          onClick={() => setPreviewTab('preview')}
          data-testid="tab-fp-preview"
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors ${previewTab === 'preview' ? 'text-foreground border-b-2 border-primary' : 'text-muted-foreground'}`}
        >
          <Eye className="w-3 h-3" />
          {lang === 'id' ? 'Pratinjau' : 'Preview'}
        </button>
        <button
          onClick={() => setPreviewTab('console')}
          data-testid="tab-fp-console"
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors relative ${previewTab === 'console' ? 'text-foreground border-b-2 border-primary' : 'text-muted-foreground'}`}
        >
          <Terminal className="w-3 h-3" />
          Console
          {errorCount > 0 && (
            <span className="ml-1 px-1 text-[10px] bg-destructive/15 text-destructive rounded font-bold">{errorCount}</span>
          )}
        </button>
        {savedAt && (
          <div className="ml-auto px-3 flex items-center gap-1 text-[10px] text-muted-foreground/60">
            <Clock className="w-3 h-3" />
            {lang === 'id' ? 'Disimpan' : 'Saved'} {formatSaved(savedAt)}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative flex-1 overflow-hidden bg-white">
        {isLoading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 pointer-events-none">
            <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
          </div>
        )}
        {previewTab === 'preview' && (
          <iframe
            srcDoc={srcDoc}
            title="Project Preview"
            className="w-full h-full border-none"
            sandbox="allow-scripts"
            data-testid="fp-preview-iframe"
          />
        )}
        {previewTab === 'console' && (
          <div
            className="h-full overflow-y-auto font-mono text-xs p-3 space-y-1 bg-[#1e1e1e]"
            data-testid="fp-console"
          >
            {consoleLines.length === 0 ? (
              <p className="text-[#6e7681] italic">
                {lang === 'id'
                  ? 'Belum ada output. Gunakan console.log() untuk melihat output di sini.'
                  : 'No output yet. Use console.log() to see output here.'}
              </p>
            ) : (
              consoleLines.map((line, i) => (
                <div key={i} className={`flex gap-2 py-0.5 px-2 rounded text-[11px] leading-relaxed ${
                  line.level === 'error' ? 'bg-red-900/40 text-red-300' :
                  line.level === 'warn'  ? 'bg-yellow-900/30 text-yellow-300' :
                  line.level === 'info'  ? 'text-blue-300' : 'text-[#d4d4d4]'
                }`}>
                  <span className="shrink-0 opacity-50 select-none">
                    {line.level === 'error' ? '✖' : line.level === 'warn' ? '⚠' : line.level === 'info' ? 'ℹ' : '›'}
                  </span>
                  <span className="whitespace-pre-wrap break-all">{line.text}</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Inline editor */}
      <div className="rounded-xl border border-border shadow-sm overflow-hidden bg-card" data-testid="fp-editor">
        {toolbar(false)}
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border">
          <div className="h-[380px] overflow-hidden flex flex-col">
            {editorPane('380px')}
          </div>
          <div className="h-[380px] overflow-hidden">
            {previewPane('380px')}
          </div>
        </div>
      </div>

      {/* Fullscreen overlay */}
      {fullscreen && (
        <div
          className="fixed inset-0 z-50 bg-background flex flex-col"
          data-testid="fp-editor-fullscreen"
        >
          {toolbar(true)}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border overflow-hidden">
            <div className="flex flex-col overflow-hidden">
              {editorPane('100%')}
            </div>
            <div className="flex flex-col overflow-hidden">
              {previewPane('100%')}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
