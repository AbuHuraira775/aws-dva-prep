import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Highlight, themes } from 'prism-react-renderer';
import { selectTheme, useUiStore } from '@/stores/uiStore';

interface CodeBlockProps {
  code: string;
  language: string;
  label?: string;
}

export function CodeBlock({ code, language, label }: CodeBlockProps) {
  const themeMode = useUiStore(selectTheme);
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-[#0b0b0e]">
      <div className="flex items-center justify-between border-b border-border px-4 py-2 text-xs text-text-muted">
        <span>{label ?? language}</span>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-surface-hover hover:text-text"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-success" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <Highlight
        theme={themeMode === 'dark' ? themes.nightOwl : themes.nightOwlLight}
        code={code.trim()}
        language={language === 'typescript' ? 'tsx' : language}
      >
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre className={`${className} overflow-x-auto p-4 text-sm`} style={style}>
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  );
}
