import React, { useState, useEffect } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { githubLight } from '@uiw/codemirror-theme-github';
import { Play, Copy, Check, RotateCcw } from 'lucide-react';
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

export function LiveEditor({ block }: { block: EditorBlock }) {
  const { lang } = useI18n();
  const [code, setCode] = useState(block.initialCode);
  const [copied, setCopied] = useState(false);
  const [srcDoc, setSrcDoc] = useState('');

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => setCode(block.initialCode);

  useEffect(() => {
    let finalCode = '';
    if (block.language === 'html') {
      finalCode = code;
    } else if (block.language === 'css') {
      const template = block.previewTemplate || '<div class="preview">Preview</div>';
      finalCode = `<html><head><meta charset="UTF-8"><style>body{font-family:'Segoe UI',sans-serif;padding:16px;margin:0;font-size:14px;}${code}</style></head><body>${template}</body></html>`;
    } else if (block.language === 'javascript') {
      const template = block.previewTemplate || '<div id="app"></div>';
      const outputCapture = `
        (function() {
          const _origLog = console.log;
          const out = document.getElementById('output');
          console.log = function(...args) {
            _origLog.apply(console, args);
            if (out) { out.textContent += args.map(a => typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)).join(' ') + '\\n'; }
          };
        })();
      `;
      finalCode = `<html><head><meta charset="UTF-8"><style>body{font-family:'Segoe UI',sans-serif;padding:16px;margin:0;font-size:14px;}#output{background:#f7f6f3;padding:12px;border-radius:6px;font-family:monospace;font-size:13px;white-space:pre-wrap;margin-top:8px;min-height:40px;}</style></head><body>${template}<script>${outputCapture}try{${code}}catch(e){const o=document.getElementById('output');if(o)o.textContent='Error: '+e.message;}</script></body></html>`;
    }
    const timeout = setTimeout(() => setSrcDoc(finalCode), 300);
    return () => clearTimeout(timeout);
  }, [code, block]);

  return (
    <div className="my-8 border rounded-xl shadow-sm bg-card" data-testid={`editor-${block.id}`}>
      <div className="flex items-center justify-between px-4 py-2.5 border-b bg-secondary/40">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded ${badgeColors[block.language]}`}>
            {block.language}
          </span>
          <span className="text-xs font-medium text-muted-foreground flex items-center gap-1">
            <Play className="w-3 h-3" /> {UI.liveOutput[lang]}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleReset}
            className="p-1.5 rounded-md text-muted-foreground transition-colors text-xs flex items-center gap-1"
            title={UI.reset[lang]}
            data-testid={`button-reset-${block.id}`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{UI.reset[lang]}</span>
          </button>
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-md text-muted-foreground transition-colors text-xs flex items-center gap-1"
            title={UI.copy[lang]}
            data-testid={`button-copy-${block.id}`}
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{copied ? UI.copied[lang] : UI.copy[lang]}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x border-border">
        <div className="h-[280px] overflow-auto bg-[#f6f8fa]">
          <CodeMirror
            value={code}
            height="280px"
            theme={githubLight}
            extensions={langExtensions[block.language]}
            onChange={(value) => setCode(value)}
            className="text-[13px]"
            basicSetup={{ lineNumbers: true, highlightActiveLineGutter: true, foldGutter: false, dropCursor: false }}
          />
        </div>
        <div className="h-[280px] bg-white relative">
          <div className="absolute top-2 right-2 z-10 pointer-events-none">
            <span className="text-[10px] font-semibold text-muted-foreground/50 uppercase tracking-widest">Preview</span>
          </div>
          <iframe srcDoc={srcDoc} title="Live Preview" className="w-full h-full border-none" sandbox="allow-scripts" />
        </div>
      </div>
    </div>
  );
}
