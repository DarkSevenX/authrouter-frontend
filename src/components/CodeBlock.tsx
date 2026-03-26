'use client'

import { useState } from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'

const theme = {
  'code[class*="language-"]': {
    color: '#e2e8f0',
    background: 'none',
    fontFamily: '"JetBrains Mono", "Fira Code", monospace',
    fontSize: '0.82rem',
    lineHeight: '1.75',
  },
  'pre[class*="language-"]': {
    color: '#e2e8f0',
    background: 'none',
    margin: 0,
    padding: 0,
    overflow: 'auto',
  },
  keyword: { color: '#818cf8' },
  'class-name': { color: '#2dd4bf' },
  function: { color: '#2dd4bf' },
  string: { color: '#86efac' },
  comment: { color: '#334155', fontStyle: 'italic' },
  operator: { color: '#94a3b8' },
  punctuation: { color: '#64748b' },
  'template-string': { color: '#86efac' },
  'interpolation-punctuation': { color: '#818cf8' },
  number: { color: '#fb923c' },
  boolean: { color: '#fb923c' },
  property: { color: '#94a3b8' },
  'attr-name': { color: '#2dd4bf' },
  variable: { color: '#f1f5f9' },
  'imports': { color: '#2dd4bf' },
}

export default function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="group relative rounded-xl border border-white/8 bg-[#0c0c14] overflow-hidden">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
          <span className="ml-2 text-xs font-mono text-white/20">app.ts</span>
        </div>
        <button
          onClick={handleCopy}
          className="text-xs font-mono text-white/30 hover:text-teal-400 transition-colors"
        >
          {copied ? '✓ copied' : 'copy'}
        </button>
      </div>

      {/* Code */}
      <div className="p-6 overflow-x-auto">
        <SyntaxHighlighter
          language="typescript"
          style={theme as never}
          customStyle={{ background: 'transparent', margin: 0, padding: 0 }}
          wrapLongLines={false}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  )
}
