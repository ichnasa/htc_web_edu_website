import React, { useState, useEffect, useRef, useCallback } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { githubLight } from '@uiw/codemirror-theme-github';
import { claudeDarkTheme } from '@/lib/editor-theme';
import { useTheme } from '@/lib/theme';
import {
  Play, Copy, Check, RotateCcw, Maximize2, Minimize2,
  ChevronUp, ChevronDown, Minus, Plus, Terminal, Eye,
  Zap, ZapOff, X
} from 'lucide-react';
import type { EditorBlock } from '@/data/lessons';
import { useI18n, UI } from '@/lib/i18n';

const langExtensions = {
  html: [html()],
  css: [css()],
  javascript: [javascript({ jsx: true })]
};

const badgeColors = {
  html: 'bg-[#e44d26]/10 text-[#e44d26]',
  css: 'bg-[#264de4]/10 text-[#264de4]',
  javascript: 'bg-[#c9a000]/10 text-[#997a00]'
};

const HEIGHTS = [240, 360, 500] as const;
const FONT_SIZES = [11, 13, 15] as const;

type ConsoleLine = { level: 'log' | 'warn' | 'error' | 'info'; text: string };

function buildSrcDoc(block: EditorBlock, code: string): string {
  const msgScript = `
    (function() {
      var _log = console.log, _warn = console.warn, _error = console.error, _info = console.info;
      function send(level, args) {
        window.parent.postMessage({ __wdl: true, level: level,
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

  if (block.language === 'html') {
    return code;
  } else if (block.language === 'css') {
    const template = block.previewTemplate || '<div class="preview">Preview</div>';
    return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body{font-family:'Segoe UI',sans-serif;padding:16px;margin:0;font-size:14px;}${code}</style></head><body>${template}</body></html>`;
  } else {
    const template = block.previewTemplate || '<div id="app"></div>';
    return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body{font-family:'Segoe UI',sans-serif;padding:16px;margin:0;font-size:14px;}</style></head><body>${template}<script>${msgScript}try{${code}}catch(e){window.parent.postMessage({__wdl:true,level:'error',text:'Uncaught '+e.message},\'*\');}<\/script></body></html>`;
  }
}

export function LiveEditor({ block }: { block: EditorBlock }) {
  const { lang } = useI18n();
  const { theme } = useTheme();
  const editorTheme = theme === 'slate' ? claudeDarkTheme : githubLight;
  const [code, setCode] = useState(block.initialCode);
  const [copied, setCopied] = useState(false);
  const [srcDoc, setSrcDoc] = useState('');
  const [pendingSrcDoc, setPendingSrcDoc] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [heightIdx, setHeightIdx] = useState(0);
  const [fontIdx, setFontIdx] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const [autoRun, setAutoRun] = useState(true);
  const [consoleLines, setConsoleLines] = useState<ConsoleLine[]>([]);
  const [activeTab, setActiveTab] = useState<'preview' | 'console'>('preview');
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const editorHeight = HEIGHTS[heightIdx];
  const fontSize = FONT_SIZES[fontIdx];

  const handleCopy = () => {
    const showCopied = () => { setCopied(true); setTimeout(() => setCopied(false), 2000); };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code).then(showCopied).catch(() => {
        const el = document.createElement('textarea');
        el.value = code;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        showCopied();
      });
    } else {
      const el = document.createElement('textarea');
      el.value = code;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      showCopied();
    }
  };

  const handleReset = () => {
    setCode(block.initialCode);
    setConsoleLines([]);
  };

  const runCode = useCallback((currentCode: string) => {
    setConsoleLines([]);
    setIsLoading(true);
    const doc = buildSrcDoc(block, currentCode);
    setPendingSrcDoc(doc);
    setTimeout(() => {
      setSrcDoc(doc);
      setIsLoading(false);
    }, 280);
  }, [block]);

  useEffect(() => {
    if (!autoRun) return;
    const timeout = setTimeout(() => runCode(code), 350);
    return () => clearTimeout(timeout);
  }, [code, autoRun, runCode]);

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (!e.data?.__wdl) return;
      const line: ConsoleLine = { level: e.data.level, text: e.data.text };
      setConsoleLines(prev => [...prev, line]);
      if (block.language === 'javascript' && activeTab === 'preview') {
        setActiveTab('console');
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, [block.language, activeTab]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        runCode(code);
      }
      if (e.key === 'Escape' && fullscreen) setFullscreen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [code, fullscreen, runCode]);

  const consoleBadge = consoleLines.filter(l => l.level === 'error').length;

  const editorPane = (
    <div className="relative overflow-hidden bg-[#f6f8fa] dark:bg-[#1c1a17]" style={{ height: editorHeight }}>
      <CodeMirror
        value={code}
        height={`${editorHeight}px`}
        theme={editorTheme}
        extensions={langExtensions[block.language]}
        onChange={(value) => setCode(value)}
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

  const previewPane = (
    <div className="flex flex-col" style={{ height: editorHeight }}>
      {block.language === 'javascript' && (
        <div className="flex border-b border-border bg-secondary/40 shrink-0">
          <button
            onClick={() => setActiveTab('preview')}
            data-testid={`tab-preview-${block.id}`}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors ${activeTab === 'preview' ? 'text-foreground border-b-2 border-primary' : 'text-muted-foreground'}`}
          >
            <Eye className="w-3 h-3" /> Preview
          </button>
          <button
            onClick={() => setActiveTab('console')}
            data-testid={`tab-console-${block.id}`}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors relative ${activeTab === 'console' ? 'text-foreground border-b-2 border-primary' : 'text-muted-foreground'}`}
          >
            <Terminal className="w-3 h-3" /> Console
            {consoleBadge > 0 && (
              <span className="ml-1 px-1 py-0 text-[10px] bg-destructive/15 text-destructive rounded font-bold">{consoleBadge}</span>
            )}
          </button>
          <div className="ml-auto flex items-center px-2">
            <button
              onClick={() => setConsoleLines([])}
              className="text-[10px] text-muted-foreground/60 hover:text-muted-foreground transition-colors"
              title="Clear console"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      <div className="relative flex-1 overflow-hidden bg-white">
        {isLoading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/70 pointer-events-none">
            <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
          </div>
        )}

        {(block.language !== 'javascript' || activeTab === 'preview') && (
          <>
            <div className="absolute top-2 right-2 z-10 pointer-events-none">
              <span className="text-[10px] font-semibold text-muted-foreground/40 uppercase tracking-widest">Preview</span>
            </div>
            <iframe
              ref={iframeRef}
              srcDoc={srcDoc}
              title="Live Preview"
              className="w-full h-full border-none"
              sandbox="allow-scripts"
            />
          </>
        )}

        {block.language === 'javascript' && activeTab === 'console' && (
          <div className="h-full overflow-y-auto font-mono text-xs p-3 space-y-1 bg-[#1e1e1e]" data-testid={`console-${block.id}`}>
            {consoleLines.length === 0 ? (
              <p className="text-[#6e7681] italic">No output yet. Use console.log() to see output here.</p>
            ) : (
              consoleLines.map((line, i) => (
                <div
                  key={i}
                  className={`flex gap-2 py-0.5 px-2 rounded text-[11px] leading-relaxed ${
                    line.level === 'error' ? 'bg-red-900/40 text-red-300' :
                    line.level === 'warn'  ? 'bg-yellow-900/30 text-yellow-300' :
                    line.level === 'info'  ? 'text-blue-300' :
                    'text-[#d4d4d4]'
                  }`}
                >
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

  const header = (isFullscreen = false) => (
    <div className="flex items-center justify-between px-3 py-2 border-b bg-secondary/40 flex-wrap gap-2">
      <div className="flex items-center gap-2">
        <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded ${badgeColors[block.language]}`}>
          {block.language}
        </span>
        {autoRun ? (
          <span className="hidden sm:flex items-center gap-1 text-[10px] font-medium text-emerald-600">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live
          </span>
        ) : (
          <span className="hidden sm:flex items-center gap-1 text-[10px] font-medium text-muted-foreground">
            Manual · <kbd className="font-mono bg-border/80 px-1 rounded">Ctrl+↵</kbd>
          </span>
        )}
      </div>

      <div className="flex items-center gap-0.5">
        <button
          onClick={() => setFontIdx(i => Math.max(0, i - 1))}
          disabled={fontIdx === 0}
          className="p-1.5 rounded text-muted-foreground hover:bg-secondary transition-colors disabled:opacity-30"
          title="Decrease font size"
          data-testid={`button-font-smaller-${block.id}`}
        >
          <Minus className="w-3 h-3" />
        </button>
        <span className="text-[10px] text-muted-foreground w-6 text-center select-none">{fontSize}</span>
        <button
          onClick={() => setFontIdx(i => Math.min(FONT_SIZES.length - 1, i + 1))}
          disabled={fontIdx === FONT_SIZES.length - 1}
          className="p-1.5 rounded text-muted-foreground hover:bg-secondary transition-colors disabled:opacity-30"
          title="Increase font size"
          data-testid={`button-font-larger-${block.id}`}
        >
          <Plus className="w-3 h-3" />
        </button>

        <div className="w-px h-4 bg-border mx-1" />

        <button
          onClick={() => setAutoRun(a => !a)}
          className={`p-1.5 rounded transition-colors ${autoRun ? 'text-emerald-600 hover:bg-emerald-50' : 'text-muted-foreground hover:bg-secondary'}`}
          title={autoRun ? 'Switch to manual run' : 'Switch to auto-run'}
          data-testid={`button-autorun-${block.id}`}
        >
          {autoRun ? <Zap className="w-3.5 h-3.5" /> : <ZapOff className="w-3.5 h-3.5" />}
        </button>

        {!autoRun && (
          <button
            onClick={() => runCode(code)}
            className="flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-all ml-1"
            title="Run (Ctrl+Enter)"
            data-testid={`button-run-${block.id}`}
          >
            <Play className="w-3 h-3" /> Run
          </button>
        )}

        <div className="w-px h-4 bg-border mx-1" />

        <button
          onClick={handleReset}
          className="p-1.5 rounded text-muted-foreground hover:bg-secondary transition-colors"
          title={UI.reset[lang]}
          data-testid={`button-reset-${block.id}`}
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={handleCopy}
          className={`flex items-center gap-1 px-2 py-1 rounded transition-colors text-xs ${copied ? 'text-emerald-600' : 'text-muted-foreground hover:bg-secondary'}`}
          title={UI.copy[lang]}
          data-testid={`button-copy-${block.id}`}
        >
          {copied
            ? <><Check className="w-3.5 h-3.5" /><span data-testid={`copy-success-${block.id}`} className="hidden sm:inline font-medium">Copied!</span></>
            : <><Copy className="w-3.5 h-3.5" /><span className="hidden sm:inline">Copy</span></>
          }
        </button>

        {!isFullscreen && (
          <>
            <div className="w-px h-4 bg-border mx-1" />
            <button
              onClick={() => setHeightIdx(i => (i + 1) % HEIGHTS.length)}
              className="p-1.5 rounded text-muted-foreground hover:bg-secondary transition-colors"
              title="Toggle height"
              data-testid={`button-height-${block.id}`}
            >
              {heightIdx < HEIGHTS.length - 1 ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => setFullscreen(true)}
              className="p-1.5 rounded text-muted-foreground hover:bg-secondary transition-colors"
              title="Fullscreen"
              data-testid={`button-fullscreen-${block.id}`}
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </>
        )}

        {isFullscreen && (
          <button
            onClick={() => setFullscreen(false)}
            className="p-1.5 rounded text-muted-foreground hover:bg-secondary transition-colors ml-1"
            title="Exit fullscreen (Esc)"
            data-testid={`button-exit-fullscreen-${block.id}`}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );

  const editorContent = (isFullscreen = false) => (
    <div
      className={`${isFullscreen ? 'flex flex-col h-full' : 'border rounded-xl shadow-sm bg-card my-8'}`}
      data-testid={`editor-${block.id}`}
    >
      {header(isFullscreen)}
      <div className={`grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border ${isFullscreen ? 'flex-1 overflow-hidden' : ''}`}>
        <div className={isFullscreen ? 'h-full overflow-auto bg-[#f6f8fa] dark:bg-[#1c1a17]' : ''}>
          {editorPane}
        </div>
        <div className={isFullscreen ? 'h-full overflow-hidden' : ''}>
          {previewPane}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {editorContent(false)}

      {fullscreen && (
        <div
          className="fixed inset-0 z-50 bg-background flex flex-col"
          data-testid={`editor-fullscreen-${block.id}`}
        >
          <div className="flex-1 overflow-hidden flex flex-col">
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border overflow-hidden">
              <div className="flex flex-col overflow-hidden">
                {header(true)}
                <div className="flex-1 overflow-auto bg-[#f6f8fa] dark:bg-[#1c1a17]">
                  <CodeMirror
                    value={code}
                    height="100%"
                    theme={editorTheme}
                    extensions={langExtensions[block.language]}
                    onChange={(value) => setCode(value)}
                    style={{ fontSize, height: '100%' }}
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
              </div>
              <div className="flex flex-col overflow-hidden">
                {block.language === 'javascript' && (
                  <div className="flex border-b border-border bg-secondary/40 shrink-0">
                    <button
                      onClick={() => setActiveTab('preview')}
                      className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors ${activeTab === 'preview' ? 'text-foreground border-b-2 border-primary' : 'text-muted-foreground'}`}
                    >
                      <Eye className="w-3 h-3" /> Preview
                    </button>
                    <button
                      onClick={() => setActiveTab('console')}
                      className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors relative ${activeTab === 'console' ? 'text-foreground border-b-2 border-primary' : 'text-muted-foreground'}`}
                    >
                      <Terminal className="w-3 h-3" /> Console
                      {consoleBadge > 0 && (
                        <span className="ml-1 px-1 py-0 text-[10px] bg-destructive/15 text-destructive rounded font-bold">{consoleBadge}</span>
                      )}
                    </button>
                    <div className="ml-auto flex items-center px-2">
                      <button onClick={() => setConsoleLines([])} className="text-[10px] text-muted-foreground/60 hover:text-muted-foreground transition-colors">Clear</button>
                    </div>
                  </div>
                )}
                <div className="relative flex-1 overflow-hidden bg-white">
                  {isLoading && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/70">
                      <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                    </div>
                  )}
                  {(block.language !== 'javascript' || activeTab === 'preview') && (
                    <iframe srcDoc={srcDoc} title="Live Preview" className="w-full h-full border-none" sandbox="allow-scripts" />
                  )}
                  {block.language === 'javascript' && activeTab === 'console' && (
                    <div className="h-full overflow-y-auto font-mono text-xs p-3 space-y-1 bg-[#1e1e1e]">
                      {consoleLines.length === 0 ? (
                        <p className="text-[#6e7681] italic">No output yet. Use console.log() to see output here.</p>
                      ) : (
                        consoleLines.map((line, i) => (
                          <div key={i} className={`flex gap-2 py-0.5 px-2 rounded text-[11px] leading-relaxed ${line.level === 'error' ? 'bg-red-900/40 text-red-300' : line.level === 'warn' ? 'bg-yellow-900/30 text-yellow-300' : line.level === 'info' ? 'text-blue-300' : 'text-[#d4d4d4]'}`}>
                            <span className="shrink-0 opacity-50 select-none">{line.level === 'error' ? '✖' : line.level === 'warn' ? '⚠' : line.level === 'info' ? 'ℹ' : '›'}</span>
                            <span className="whitespace-pre-wrap break-all">{line.text}</span>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
