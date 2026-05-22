import React, { useState, useRef, useEffect, useCallback } from 'react';
import Editor, { useMonaco } from '@monaco-editor/react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileCode, Search, Blocks, Settings, X, Sparkles, MessageSquare,
  Wand2, Bot, Loader2, ChevronUp, Send, Copy, Check, Code2, ArrowDownToLine
} from 'lucide-react';

type Role = 'user' | 'ai';
interface ChatMessage { id: string; role: Role; text: string; code?: string; timestamp: Date; }

const initialCode = `function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}`;

// ── Context-aware mock AI ─────────────────────────────────────────────────────
function buildMockResponse(input: string, editorCode: string): { text: string; code?: string } {
  const lower = input.toLowerCase();

  // Extract function name from editor code for context
  const fnMatch = editorCode.match(/function\s+(\w+)/);
  const currentFn = fnMatch ? fnMatch[1] : 'your function';

  if (lower.includes('fix') || lower.includes('bug') || lower.includes('error')) {
    const hasForLoop = editorCode.includes('for(') || editorCode.includes('for (');
    if (hasForLoop) {
      return {
        text: `I analyzed \`${currentFn}\` in your editor. The \`for\` loop on line 3 can be replaced with \`Array.reduce()\` — cleaner and more idiomatic:`,
        code: `function calculateTotal(items) {\n  return items.reduce((total, item) => total + item.price, 0);\n}`,
      };
    }
    return {
      text: `I reviewed \`${currentFn}\` in your editor and it looks clean. No critical bugs found! Consider adding input validation:`,
      code: `${editorCode.split('\n')[0].replace('{', '')}\n  if (!Array.isArray(items)) throw new TypeError('Expected array');\n  // ... rest of logic\n}`,
    };
  }

  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
    return { text: `Ready to code! 🚀 I can see \`${currentFn}\` in your editor. Want me to fix, refactor, or extend it?` };
  }

  if (lower.includes('explain') || lower.includes('what')) {
    const lines = editorCode.trim().split('\n').length;
    return {
      text: `Your editor has **${lines} lines** of JavaScript.\n\nThe function \`${currentFn}\` iterates over an \`items\` array and sums up each \`item.price\` into a running total — a classic **accumulator pattern**.\n\n**Complexity:** O(n) time, O(1) space.`,
    };
  }

  if (lower.includes('refactor') || lower.includes('optimize') || lower.includes('improve')) {
    return {
      text: `Here's a refactored version of \`${currentFn}\` using modern ES6+ syntax:`,
      code: `const calculateTotal = (items = []) =>\n  items.reduce((acc, { price = 0 }) => acc + price, 0);\n\nexport default calculateTotal;`,
    };
  }

  if (lower.includes('fetch') || lower.includes('api') || lower.includes('user')) {
    return {
      text: `Here's a robust async fetch utility with error handling:`,
      code: `async function fetchUsers(endpoint = '/api/users') {\n  try {\n    const res = await fetch(endpoint);\n    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n    return await res.json();\n  } catch (err) {\n    console.error('[fetchUsers] Failed:', err);\n    throw err;\n  }\n}`,
    };
  }

  if (lower.includes('sort') || lower.includes('array')) {
    return {
      text: `Here's a reusable sort utility that works with your data structures:`,
      code: `function sortBy(arr, key, order = 'asc') {\n  return [...arr].sort((a, b) => {\n    if (a[key] < b[key]) return order === 'asc' ? -1 : 1;\n    if (a[key] > b[key]) return order === 'asc' ? 1 : -1;\n    return 0;\n  });\n}\n\n// Example: sortBy(items, 'price', 'desc')`,
    };
  }

  // Fallback — always inject current editor context
  return {
    text: `Based on your current editor context (\`${currentFn}\`), here's a related helper:`,
    code: `// Extends ${currentFn}\nfunction ${currentFn}WithTax(items, taxRate = 0.1) {\n  const subtotal = calculateTotal(items);\n  return subtotal * (1 + taxRate);\n}`,
  };
}

// ── CodeBlock ─────────────────────────────────────────────────────────────────
function CodeBlock({ code, onInsert }: { code: string; onInsert: (c: string) => void }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <div className="mt-3 rounded-lg overflow-hidden border border-[#333] bg-[#0d0d0d]">
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#1a1a1a] border-b border-[#333]">
        <div className="flex items-center gap-1.5 text-[#666] text-xs">
          <Code2 className="w-3.5 h-3.5" /><span>javascript</span>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={handleCopy} className="flex items-center gap-1 px-2 py-0.5 rounded text-xs text-[#999] hover:text-white hover:bg-[#2a2a2a] transition-colors">
            {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button onClick={() => onInsert(code)} className="flex items-center gap-1 px-2 py-0.5 rounded text-xs text-[#A855F7] hover:text-white hover:bg-[#A855F7]/20 transition-colors">
            <ArrowDownToLine className="w-3 h-3" />Insert
          </button>
        </div>
      </div>
      <pre className="p-3 text-xs text-[#ccc] overflow-x-auto font-mono leading-relaxed whitespace-pre">{code}</pre>
    </div>
  );
}

// ── MessageBubble ─────────────────────────────────────────────────────────────
function MessageBubble({ msg, onInsert }: { msg: ChatMessage; onInsert: (c: string) => void }) {
  const isUser = msg.role === 'user';
  const renderText = (text: string) =>
    text.split('\n').map((line, i) => (
      <p key={i} className={i > 0 ? 'mt-1' : ''}>
        {line.split(/\*\*(.*?)\*\*/g).map((part, j) =>
          j % 2 === 1 ? <strong key={j} className="text-white font-semibold">{part}</strong> : part
        )}
      </p>
    ));
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}
      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} mb-4`}>
      {!isUser && (
        <div className="flex items-center gap-1.5 mb-1.5">
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#A855F7] to-[#3B82F6] flex items-center justify-center">
            <Bot className="w-3 h-3 text-white" />
          </div>
          <span className="text-[10px] text-[#666] uppercase tracking-wider">AI-Code Pro</span>
        </div>
      )}
      <div className={`max-w-[90%] rounded-xl px-3 py-2.5 text-sm leading-relaxed ${isUser ? 'bg-[#2a2a2a] text-[#ddd] rounded-br-sm' : 'bg-[#1a1128] border border-[#A855F7]/30 text-[#ccc] rounded-bl-sm'}`}>
        {renderText(msg.text)}
        {msg.code && <CodeBlock code={msg.code} onInsert={onInsert} />}
      </div>
      <span className="text-[10px] text-[#444] mt-1 px-1">
        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </span>
    </motion.div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export function EditorPage() {
  // ── SINGLE SOURCE OF TRUTH ──
  const [code, setCode] = useState(initialCode);
  const codeRef = useRef(initialCode); // always-fresh ref for closures

  const [isScanning, setIsScanning] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [floatingMenu, setFloatingMenu] = useState<{ x: number; y: number } | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([{
    id: '0', role: 'ai',
    text: "Hello! 👋 I'm **AI-Code Pro**.\n\nI can see what's in your editor in real-time. Try:\n- **\"fix\"** — scan & fix the current code\n- **\"explain\"** — explain the editor code\n- **\"refactor\"** — get a cleaner version\n- **\"fetch users\"** — generate a fetch utility",
    timestamp: new Date(),
  }]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(320);
  const [isResizing, setIsResizing] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(true);

  const monaco = useMonaco();
  const editorRef = useRef<any>(null);
  const decorationsRef = useRef<any[]>([]);
  const chatBottomRef = useRef<HTMLDivElement>(null);
  const resizeStartX = useRef(0);
  const resizeStartWidth = useRef(0);

  // Keep ref in sync with state
  const handleCodeChange = (val: string | undefined) => {
    const newCode = val ?? '';
    setCode(newCode);
    codeRef.current = newCode;
  };

  // Auto-scroll chat
  useEffect(() => { chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [chatMessages, isTyping]);

  // Resize sidebar
  const onMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault(); setIsResizing(true);
    resizeStartX.current = e.clientX; resizeStartWidth.current = sidebarWidth;
  }, [sidebarWidth]);

  useEffect(() => {
    if (!isResizing) return;
    const onMove = (e: MouseEvent) => {
      const newW = Math.max(240, Math.min(520, resizeStartWidth.current + (e.clientX - resizeStartX.current)));
      setSidebarWidth(newW);
    };
    const onUp = () => setIsResizing(false);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); };
  }, [isResizing]);

  const handleEditorDidMount = (editor: any) => {
    editorRef.current = editor;
    editor.onDidChangeCursorSelection((e: any) => {
      const sel = e.selection;
      const hasSelection = sel.startLineNumber !== sel.endLineNumber || sel.startColumn !== sel.endColumn;
      setFloatingMenu(hasSelection ? { x: 200, y: 120 } : null);
    });
  };

  // ── FUNCTIONAL INSERT: updates Monaco directly + state + terminal ──
  const insertCodeIntoEditor = useCallback((newCode: string) => {
    if (editorRef.current) {
      // Force Monaco to update its content via the model
      editorRef.current.setValue(newCode);
    }
    setCode(newCode);
    codeRef.current = newCode;
    // Clear error decorations
    if (editorRef.current && monaco) {
      decorationsRef.current = editorRef.current.deltaDecorations(decorationsRef.current, []);
    }
    // Terminal sync
    const ts = new Date().toLocaleTimeString();
    setTerminalLogs(prev => [...prev, `[SYSTEM]: Code successfully updated from AI Chat.`]);
    setTerminalOpen(true);
  }, [monaco]);

  const handleScanErrors = useCallback(() => {
    setIsScanning(true);
    setTerminalLogs(prev => [...prev, 'AI-Code Pro: Scanning for errors...']);
    if (editorRef.current && monaco) {
      decorationsRef.current = editorRef.current.deltaDecorations(decorationsRef.current, []);
    }
    setTimeout(() => {
      setIsScanning(false);
      setTerminalLogs(prev => [...prev, 'AI-Code Pro: Analysis Complete — 1 issue found on line 3.']);
      if (editorRef.current && monaco) {
        decorationsRef.current = editorRef.current.deltaDecorations(decorationsRef.current, [{
          range: new monaco.Range(3, 1, 3, 80),
          options: { isWholeLine: true, className: 'error-line-decoration' },
        }]);
      }
      const fixedCode = `function calculateTotal(items) {\n  return items.reduce((total, item) => total + item.price, 0);\n}`;
      const aiMsg: ChatMessage = {
        id: Date.now().toString(), role: 'ai',
        text: `🔍 Scan complete on \`${codeRef.current.match(/function\s+(\w+)/)?.[1] ?? 'your function'}\`!\n\n**Issue:** inefficient \`for\` loop on line 3. Here's the optimized fix:`,
        code: fixedCode, timestamp: new Date(),
      };
      setChatMessages(prev => [...prev, aiMsg]);
    }, 2000);
  }, [monaco]);

  const sendMessage = () => {
    const trimmed = chatInput.trim();
    if (!trimmed || isTyping) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: trimmed, timestamp: new Date() };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsTyping(true);
    if (trimmed.toLowerCase().includes('fix')) handleScanErrors();
    setTimeout(() => {
      // Use codeRef for always-current editor content
      const { text, code: aiCode } = buildMockResponse(trimmed, codeRef.current);
      setChatMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'ai', text, code: aiCode, timestamp: new Date() }]);
      setIsTyping(false);
    }, 900 + Math.random() * 500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  return (
    <div className="flex h-screen bg-[#0d0d0d] text-white overflow-hidden" style={{ userSelect: isResizing ? 'none' : 'auto' }}>

      {/* Activity Bar */}
      <div className="w-14 bg-[#0a0a0a] border-r border-[#222] flex flex-col items-center py-4 gap-6 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#A855F7] to-[#3B82F6] flex items-center justify-center cursor-pointer shadow-lg shadow-purple-500/20">
          <FileCode className="w-5 h-5 text-white" />
        </div>
        <Search className="w-6 h-6 text-[#555] hover:text-white cursor-pointer transition-colors" />
        <Blocks className="w-6 h-6 text-[#555] hover:text-white cursor-pointer transition-colors" />
        <MessageSquare className="w-6 h-6 text-[#A855F7] cursor-pointer" />
        <div className="flex-1" />
        <Settings className="w-6 h-6 text-[#555] hover:text-white cursor-pointer transition-colors mb-4" />
      </div>

      {/* AI Chat Sidebar */}
      <motion.div initial={{ x: -360 }} animate={{ x: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        style={{ width: sidebarWidth }} className="bg-[#111] border-r border-[#222] flex flex-col relative shrink-0">

        {/* Header */}
        <div className="px-4 py-3 border-b border-[#222] flex items-center justify-between bg-[#0d0d0d]">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#A855F7] to-[#3B82F6] flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-white">AI Assistant</span>
          </div>
          <button onClick={handleScanErrors} disabled={isScanning}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-gradient-to-r from-[#A855F7] to-[#3B82F6] text-white hover:opacity-90 transition-all disabled:opacity-50">
            {isScanning ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
            {isScanning ? 'Scanning...' : 'Scan'}
          </button>
        </div>

        {/* Scan progress bar */}
        <AnimatePresence>
          {isScanning && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
              className="px-4 py-2 bg-[#1a0f2a] border-b border-[#A855F7]/30">
              <div className="flex items-center justify-between text-xs text-[#A855F7] mb-1.5">
                <span>Analyzing editor code...</span><Loader2 className="w-3 h-3 animate-spin" />
              </div>
              <div className="h-1 bg-[#2a2a2a] rounded-full overflow-hidden">
                <motion.div initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 2, ease: 'linear' }}
                  className="h-full bg-gradient-to-r from-[#A855F7] to-[#3B82F6] rounded-full" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chat messages */}
        <div className="flex-1 overflow-y-auto px-3 py-4">
          {chatMessages.map(msg => <MessageBubble key={msg.id} msg={msg} onInsert={insertCodeIntoEditor} />)}
          <AnimatePresence>
            {isTyping && (
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="flex items-center gap-2 mb-3">
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#A855F7] to-[#3B82F6] flex items-center justify-center">
                  <Bot className="w-3 h-3 text-white" />
                </div>
                <div className="bg-[#1a1128] border border-[#A855F7]/30 rounded-xl rounded-bl-sm px-3 py-2 flex gap-1 items-center">
                  {[0, 1, 2].map(i => (
                    <motion.div key={i} className="w-1.5 h-1.5 rounded-full bg-[#A855F7]"
                      animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={chatBottomRef} />
        </div>

        {/* Chat Input */}
        <div className="px-3 py-3 border-t border-[#222] bg-[#0d0d0d]">
          <div className="flex items-end gap-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-2 focus-within:border-[#A855F7]/50 transition-colors">
            <textarea value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={handleKeyDown}
              placeholder="Ask AI to write code..." rows={1}
              className="flex-1 bg-transparent text-sm text-[#ddd] placeholder-[#555] resize-none focus:outline-none leading-relaxed max-h-28 overflow-y-auto" />
            <button onClick={sendMessage} disabled={!chatInput.trim() || isTyping}
              className="shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-[#A855F7] to-[#3B82F6] flex items-center justify-center hover:opacity-90 transition-all disabled:opacity-40">
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
          <p className="text-[10px] text-[#444] mt-1.5 text-center">Enter to send · Shift+Enter for new line</p>
        </div>

        {/* Resize handle */}
        <div onMouseDown={onMouseDown} className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-[#A855F7]/40 transition-colors z-20" />
      </motion.div>

      {/* Editor Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#0d0d0d] relative">
        {/* Tabs */}
        <div className="flex bg-[#0a0a0a] border-b border-[#222] shrink-0">
          <div className="flex items-center gap-2 px-4 py-2 bg-[#1e1e1e] border-t-2 border-[#A855F7] text-[#ddd] cursor-pointer min-w-[120px]">
            <FileCode className="w-4 h-4 text-[#3B82F6]" /><span className="text-sm">index.js</span>
            <X className="w-3.5 h-3.5 ml-auto text-[#555] hover:text-white" />
          </div>
          <div className="flex items-center gap-2 px-4 py-2 text-[#555] hover:bg-[#1a1a1a] cursor-pointer">
            <FileCode className="w-4 h-4" /><span className="text-sm">App.js</span>
          </div>
        </div>

        {/* Monaco Editor — controlled via value={code} + editorRef.setValue on insert */}
        <div className="flex-1 relative overflow-hidden">
          <Editor
            height="100%"
            defaultLanguage="javascript"
            theme="vs-dark"
            value={code}
            onChange={handleCodeChange}
            onMount={handleEditorDidMount}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
              padding: { top: 16 },
              scrollBeyondLastLine: false,
              smoothScrolling: true,
              cursorBlinking: 'smooth',
              cursorSmoothCaretAnimation: 'on',
              lineHeight: 22,
            }}
          />

          {/* Floating Toolbar */}
          <AnimatePresence>
            {floatingMenu && (
              <motion.div initial={{ opacity: 0, scale: 0.9, y: -4 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                style={{ position: 'absolute', top: floatingMenu.y, left: floatingMenu.x, zIndex: 50 }}
                className="bg-[#1e1e1e] border border-[#333] shadow-2xl shadow-black/50 rounded-lg p-1 flex gap-0.5">
                {[
                  { label: '✨ Fix Bug', color: 'text-[#A855F7]' },
                  { label: '📝 Refactor', color: 'text-[#3B82F6]' },
                  { label: '🔍 Explain', color: 'text-emerald-400' },
                ].map(({ label, color }) => (
                  <button key={label} className={`px-3 py-1.5 text-xs ${color} hover:bg-[#2a2a2a] rounded transition-colors`}>{label}</button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Terminal */}
        <AnimatePresence>
          {terminalOpen && (
            <motion.div initial={{ height: 0 }} animate={{ height: 160 }} exit={{ height: 0 }}
              className="border-t border-[#222] bg-[#111] flex flex-col overflow-hidden shrink-0">
              <div className="px-4 py-1.5 border-b border-[#222] flex items-center justify-between bg-[#0a0a0a] shrink-0">
                <div className="flex items-center gap-4">
                  <span className="text-xs uppercase tracking-wider text-white font-semibold border-b-2 border-[#3B82F6] pb-1.5 -mb-1.5">Terminal</span>
                  <span className="text-xs uppercase tracking-wider text-[#555] hover:text-[#ddd] cursor-pointer">Problems</span>
                  <span className="text-xs uppercase tracking-wider text-[#555] hover:text-[#ddd] cursor-pointer">Output</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronUp className="w-4 h-4 text-[#555] hover:text-white cursor-pointer" onClick={() => setTerminalOpen(false)} />
                  <X className="w-4 h-4 text-[#555] hover:text-white cursor-pointer" onClick={() => setTerminalOpen(false)} />
                </div>
              </div>
              <div className="flex-1 p-3 overflow-y-auto font-mono text-xs space-y-1">
                <div className="text-[#3B82F6]">AI-Code Pro Terminal v1.0.0</div>
                {terminalLogs.map((log, i) => (
                  <div key={i} className="flex gap-2">
                    <span className="text-[#555] shrink-0">{new Date().toLocaleTimeString()}</span>
                    <span className={log.startsWith('[SYSTEM]') ? 'text-green-400' : 'text-[#ccc]'}>{log}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!terminalOpen && (
          <div className="border-t border-[#222] px-4 py-1.5 bg-[#0a0a0a] shrink-0">
            <button onClick={() => setTerminalOpen(true)} className="text-xs text-[#555] hover:text-white flex items-center gap-1.5 transition-colors">
              <ChevronUp className="w-3.5 h-3.5 rotate-180" />Show Terminal
            </button>
          </div>
        )}
      </div>

      <style>{`
        .error-line-decoration {
          background-color: rgba(239,68,68,0.08) !important;
          border-bottom: 2px dashed #ef4444 !important;
        }
      `}</style>
    </div>
  );
}
