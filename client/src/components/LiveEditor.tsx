import React, { useState, useEffect } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { githubLight } from '@uiw/codemirror-theme-github';
import { Play, Copy, Check } from 'lucide-react';
import type { EditorBlock } from '@/data/lessons';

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
  const [code, setCode] = useState(block.initialCode);
  const [copied, setCopied] = useState(false);
  const [srcDoc, setSrcDoc] = useState('');

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    // Generate the iframe content based on language and optional template
    let finalCode = '';
    
    if (block.language === 'html') {
      finalCode = code;
    } else if (block.language === 'css') {
      const template = block.previewTemplate || '<div class="preview">Preview</div>';
      finalCode = `
        <html>
          <head><style>${code}</style></head>
          <body>${template}</body>
        </html>
      `;
    } else if (block.language === 'javascript') {
      const template = block.previewTemplate || '<div id="app"></div>';
      finalCode = `
        <html>
          <body>
            ${template}
            <script>${code}</script>
          </body>
        </html>
      `;
    }
    
    // Add a slight delay to debounce rapid typing
    const timeout = setTimeout(() => {
      setSrcDoc(finalCode);
    }, 300);
    
    return () => clearTimeout(timeout);
  }, [code, block]);

  return (
    <div className="my-8 border rounded-xl overflow-hidden shadow-lg shadow-black/5 bg-card">
      <div className="flex items-center justify-between px-4 py-3 border-b bg-secondary/50">
        <div className="flex items-center gap-3">
          <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${badgeColors[block.language]}`}>
            {block.language}
          </span>
          <span className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
            <Play className="w-3.5 h-3.5" /> Interactive Editor
          </span>
        </div>
        <button 
          onClick={handleCopy}
          className="p-1.5 rounded-md hover:bg-secondary text-muted-foreground transition-colors"
          title="Copy code"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x border-border">
        {/* Editor Pane */}
        <div className="h-[300px] overflow-auto bg-[#f6f8fa] notion-scroll">
          <CodeMirror
            value={code}
            height="100%"
            theme={githubLight}
            extensions={langExtensions[block.language]}
            onChange={(value) => setCode(value)}
            className="text-[13px] h-full"
            basicSetup={{
              lineNumbers: true,
              highlightActiveLineGutter: true,
              foldGutter: true,
              dropCursor: false,
            }}
          />
        </div>
        
        {/* Preview Pane */}
        <div className="h-[300px] bg-white relative">
          <div className="absolute top-0 right-0 p-2 z-10 pointer-events-none">
            <span className="text-[10px] font-semibold text-muted-foreground/50 uppercase tracking-widest bg-white/80 px-2 py-1 rounded shadow-sm">Preview</span>
          </div>
          <iframe
            srcDoc={srcDoc}
            title="Live Preview"
            className="w-full h-full border-none"
            sandbox="allow-scripts"
          />
        </div>
      </div>
    </div>
  );
}
