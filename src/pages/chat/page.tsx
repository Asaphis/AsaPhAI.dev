import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Bot,
  User,
  Send,
  Paperclip,
  Camera,
  Plus,
  ChevronRight,
  ChevronDown,
  FileText,
  FolderOpen,
  Terminal as TerminalIcon,
  Eye,
  Code2,
  Trash2,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  Mic,
  MicOff,
  GitCommit,
  Zap,
  Brain,
  Smartphone,
  Monitor,
  Tablet,
  Search,
  Sparkles,
  ChevronLeft,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { cn } from "@/lib/utils.ts";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────
type MessageRole = "user" | "assistant";
type MessageType = "text" | "code";
type Feedback = "up" | "down" | null;
type PanelTab = "editor" | "terminal" | "preview" | "git";
type DeviceSize = "mobile" | "tablet" | "desktop";

type Message = {
  id: string;
  role: MessageRole;
  type: MessageType;
  content: string;
  language?: string;
  timestamp: Date;
  reasoning?: string;
  feedback?: Feedback;
};

type FileNode = {
  name: string;
  type: "file" | "folder";
  children?: FileNode[];
};

// ─── AI Models ────────────────────────────────────────────────────────────────
const AI_MODELS = [
  { id: "ollama-1.5b", label: "Ollama 1.5B", badge: "Fast", color: "text-green-400" },
  { id: "ollama-3b",   label: "Ollama 3B",   badge: "Balanced", color: "text-blue-400" },
  { id: "ollama-7b",   label: "Ollama 7B",   badge: "Smart", color: "text-purple-400" },
  { id: "ollama-vision", label: "Ollama Vision", badge: "Vision", color: "text-amber-400" },
];

// ─── Proactive suggestions ────────────────────────────────────────────────────
const PROACTIVE_SUGGESTIONS = [
  "Add TypeScript strict mode to your config",
  "Refactor this component to use custom hooks",
  "Add error boundaries for better UX",
  "Consider memoizing this expensive computation",
  "Your API handler is missing error handling",
];

// ─── Mock data ────────────────────────────────────────────────────────────────
const INITIAL_MESSAGES: Message[] = [
  {
    id: "1",
    role: "assistant",
    type: "text",
    content:
      "Hello! I'm AsaPhAI. I can help you write, debug, and build projects. What would you like to create today?",
    timestamp: new Date(),
  },
];

const MOCK_FILES: FileNode[] = [
  {
    name: "src",
    type: "folder",
    children: [
      { name: "index.tsx", type: "file" },
      { name: "App.tsx", type: "file" },
      { name: "utils.ts", type: "file" },
      {
        name: "components",
        type: "folder",
        children: [
          { name: "Header.tsx", type: "file" },
          { name: "Footer.tsx", type: "file" },
        ],
      },
    ],
  },
  { name: "package.json", type: "file" },
  { name: "tsconfig.json", type: "file" },
  { name: ".env.example", type: "file" },
];

const STARTER_CODE = `// Welcome to AsaPhAI Code Editor
// TODO: Connect Monaco Editor to your AI API

import React from 'react'

export default function App() {
  return (
    <div className="app">
      <h1>Hello, AsaPhAI!</h1>
      <p>Start chatting with AI to generate code here.</p>
    </div>
  )
}
`;

const TERMINAL_LINES = [
  { text: "AsaPhAI Terminal v1.0.0", color: "text-primary" },
  { text: "$ npm install", color: "text-foreground" },
  { text: "added 237 packages in 3.2s", color: "text-muted-foreground" },
  { text: "$ npm run dev", color: "text-foreground" },
  { text: "  VITE v5.0.0  ready in 234ms", color: "text-green-400" },
  { text: "  ➜  Local:   http://localhost:5173", color: "text-blue-400" },
  { text: "$ _", color: "text-primary" },
];

const MOCK_COMMITS = [
  { hash: "a1b2c3d", message: "feat: add user authentication flow", author: "AI", time: "2m ago" },
  { hash: "e4f5g6h", message: "fix: resolve null pointer in dashboard", author: "AI", time: "15m ago" },
  { hash: "i7j8k9l", message: "refactor: extract reusable Card component", author: "AI", time: "1h ago" },
];

const PROMPT_TEMPLATES = [
  { label: "Explain Code", prompt: "Explain what this code does step by step:" },
  { label: "Write Tests", prompt: "Write comprehensive unit tests for:" },
  { label: "Review Code", prompt: "Review this code for bugs, performance issues, and best practices:" },
  { label: "Generate Docs", prompt: "Generate JSDoc documentation for:" },
  { label: "Refactor", prompt: "Refactor this code to be more readable and maintainable:" },
  { label: "Fix Bug", prompt: "Find and fix the bug in this code:" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function FileTreeNode({ node, depth = 0 }: { node: FileNode; depth?: number }) {
  const [open, setOpen] = useState(depth === 0);

  if (node.type === "folder") {
    return (
      <div>
        <button
          className="flex items-center gap-1 w-full text-left px-2 py-0.5 hover:bg-secondary/50 rounded text-xs text-muted-foreground cursor-pointer"
          style={{ paddingLeft: `${8 + depth * 12}px` }}
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <ChevronDown className="h-3 w-3 flex-shrink-0" />
          ) : (
            <ChevronRight className="h-3 w-3 flex-shrink-0" />
          )}
          <FolderOpen className="h-3 w-3 text-yellow-400 flex-shrink-0" />
          {node.name}
        </button>
        {open &&
          node.children?.map((child) => (
            <FileTreeNode key={child.name} node={child} depth={depth + 1} />
          ))}
      </div>
    );
  }

  return (
    <button
      className="flex items-center gap-1 w-full text-left px-2 py-0.5 hover:bg-secondary/50 rounded text-xs text-muted-foreground hover:text-foreground cursor-pointer"
      style={{ paddingLeft: `${8 + depth * 12}px` }}
    >
      <FileText className="h-3 w-3 flex-shrink-0 text-blue-400" />
      {node.name}
    </button>
  );
}

function CodeBlock({ code, language = "tsx" }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    void navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-lg border border-border overflow-hidden text-xs mt-2">
      <div className="flex items-center justify-between px-3 py-1.5 bg-secondary/50 border-b border-border">
        <span className="text-muted-foreground font-mono">{language}</span>
        <button onClick={handleCopy} className="cursor-pointer text-muted-foreground hover:text-foreground">
          {copied ? <Check className="h-3.5 w-3.5 text-green-400" /> : <Copy className="h-3.5 w-3.5" />}
        </button>
      </div>
      <pre className="p-3 overflow-x-auto font-mono bg-background leading-relaxed text-foreground">
        <code>{code}</code>
      </pre>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activePanel, setActivePanel] = useState<PanelTab>("editor");
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [rightPanelVisible, setRightPanelVisible] = useState(true);
  const [selectedModel, setSelectedModel] = useState("ollama-3b");
  const [showModelPicker, setShowModelPicker] = useState(false);
  const [showThinkingMode, setShowThinkingMode] = useState(false);
  const [showPromptTemplates, setShowPromptTemplates] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [devicePreview, setDevicePreview] = useState<DeviceSize>("desktop");
  const [showProactive, setShowProactive] = useState(true);
  const [codeSearch, setCodeSearch] = useState("");
  const [commitMsg, setCommitMsg] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const currentModel = AI_MODELS.find((m) => m.id === selectedModel) ?? AI_MODELS[1];

  const sendMessage = (overrideInput?: string) => {
    const text = overrideInput ?? input;
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      type: "text",
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    setShowPromptTemplates(false);

    // TODO: Replace with real AI API call — POST /api/chat/message
    setTimeout(() => {
      const isCode =
        text.toLowerCase().includes("code") ||
        text.toLowerCase().includes("create") ||
        text.toLowerCase().includes("write") ||
        text.toLowerCase().includes("build");

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        type: isCode ? "code" : "text",
        content: isCode
          ? `// Here's the code you requested\n\nexport default function Component() {\n  return (\n    <div className="p-4">\n      <h1>Generated Component</h1>\n      <p>Your code will appear here when connected to AI.</p>\n    </div>\n  )\n}`
          : "I understand! Once you connect me to your AI backend, I'll be able to give you real responses. For now this is a UI placeholder — all the hooks are ready for your API integration.",
        language: "tsx",
        timestamp: new Date(),
        reasoning: showThinkingMode
          ? "Step 1: Analyzed the request. Step 2: Identified the key requirements. Step 3: Formulated the best response approach."
          : undefined,
      };
      setIsTyping(false);
      setMessages((prev) => [...prev, aiMsg]);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleFeedback = (msgId: string, fb: Feedback) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === msgId ? { ...m, feedback: m.feedback === fb ? null : fb } : m))
    );
    toast.success(fb === "up" ? "Thanks for the positive feedback!" : "Feedback noted — we'll improve.");
  };

  const handleVoiceInput = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      toast.error("Voice input is not supported in this browser.");
      return;
    }
    // TODO: Wire up SpeechRecognition API to capture voice and fill input
    setIsListening((v) => !v);
    toast.info(isListening ? "Stopped listening." : "Listening… (connect SpeechRecognition API)");
  };

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const clearChat = () => {
    setMessages(INITIAL_MESSAGES);
    // TODO: Clear chat history in your API — DELETE /api/chat/history
  };

  const handleAutoCommit = () => {
    const msg = commitMsg.trim() || "feat: AI-generated changes";
    // TODO: POST /api/git/commit with { message: msg }
    toast.success(`Committed: "${msg}"`);
    setCommitMsg("");
  };

  const PANEL_TABS: { id: PanelTab; icon: React.ReactNode; label: string }[] = [
    { id: "editor",   icon: <Code2 className="h-3.5 w-3.5" />,        label: "Editor" },
    { id: "terminal", icon: <TerminalIcon className="h-3.5 w-3.5" />, label: "Terminal" },
    { id: "preview",  icon: <Eye className="h-3.5 w-3.5" />,          label: "Preview" },
    { id: "git",      icon: <GitCommit className="h-3.5 w-3.5" />,    label: "Git" },
  ];

  const DEVICE_SIZES: { id: DeviceSize; icon: React.ReactNode; label: string; width: string }[] = [
    { id: "mobile",  icon: <Smartphone className="h-3.5 w-3.5" />,  label: "Mobile",  width: "375px" },
    { id: "tablet",  icon: <Tablet className="h-3.5 w-3.5" />,      label: "Tablet",  width: "768px" },
    { id: "desktop", icon: <Monitor className="h-3.5 w-3.5" />,     label: "Desktop", width: "100%" },
  ];

  return (
    <div className="flex h-full bg-background overflow-hidden">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        multiple
        onChange={(e) => {
          console.log("Files selected:", e.target.files);
        }}
      />

      {/* File Browser */}
      <AnimatePresence>
        {sidebarVisible && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 200, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="hidden lg:flex flex-col border-r border-border bg-sidebar overflow-hidden flex-shrink-0"
          >
            <div className="px-3 py-2 border-b border-border text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Files
            </div>
            <div className="px-2 py-2 border-b border-border">
              <div className="flex items-center gap-1.5 rounded-md border border-border bg-background px-2 py-1">
                <Search className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search code…"
                  value={codeSearch}
                  onChange={(e) => setCodeSearch(e.target.value)}
                  className="flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && codeSearch.trim()) {
                      toast.info(`Semantic search: "${codeSearch}" (connect backend)`);
                    }
                  }}
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto py-1">
              {MOCK_FILES.map((node) => (
                <FileTreeNode key={node.name} node={node} />
              ))}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Chat */}
      <div className="flex flex-col flex-1 min-w-0 border-r border-border">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-3 h-10 border-b border-border bg-card/30 flex-shrink-0 gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSidebarVisible(!sidebarVisible)}
              className="hidden lg:flex items-center cursor-pointer text-muted-foreground hover:text-foreground"
            >
              {sidebarVisible ? <ChevronLeft className="h-4 w-4" /> : <FolderOpen className="h-4 w-4" />}
            </button>
            <span className="text-sm font-medium">AI Chat</span>
          </div>

          <div className="flex items-center gap-1 flex-wrap">
            <div className="relative">
              <button
                onClick={() => setShowModelPicker((v) => !v)}
                className={cn(
                  "flex items-center gap-1 px-2 h-7 rounded-md text-xs font-medium border border-border bg-card hover:border-primary/50 cursor-pointer transition-colors",
                  currentModel.color
                )}
              >
                <Layers className="h-3 w-3" />
                {currentModel.label}
                <ChevronDown className="h-3 w-3 text-muted-foreground" />
              </button>
              <AnimatePresence>
                {showModelPicker && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="absolute top-full mt-1 left-0 z-50 w-52 rounded-lg border border-border bg-popover shadow-xl overflow-hidden"
                  >
                    {AI_MODELS.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => { setSelectedModel(m.id); setShowModelPicker(false); }}
                        className={cn(
                          "w-full flex items-center justify-between px-3 py-2 text-xs hover:bg-secondary transition-colors cursor-pointer",
                          selectedModel === m.id && "bg-primary/10"
                        )}
                      >
                        <span className={m.color}>{m.label}</span>
                        <Badge variant="secondary" className="text-[10px] px-1.5 py-0">{m.badge}</Badge>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => { setShowThinkingMode((v) => !v); toast.info(showThinkingMode ? "Thinking mode off" : "Thinking mode on — AI will show reasoning"); }}
              className={cn(
                "flex items-center gap-1 px-2 h-7 rounded-md text-xs font-medium border cursor-pointer transition-colors",
                showThinkingMode
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-card text-muted-foreground hover:border-primary/50"
              )}
              title="Chain-of-Thought reasoning"
            >
              <Brain className="h-3 w-3" />
              Think
            </button>

            <button
              onClick={() => setShowProactive((v) => !v)}
              className={cn(
                "hidden sm:flex items-center gap-1 px-2 h-7 rounded-md text-xs font-medium border cursor-pointer transition-colors",
                showProactive
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-card text-muted-foreground hover:border-primary/50"
              )}
              title="Proactive suggestions"
            >
              <Sparkles className="h-3 w-3" />
            </button>

            <Button variant="ghost" size="sm" className="h-7 px-2 text-xs cursor-pointer text-muted-foreground" onClick={clearChat}>
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
            <button
              onClick={() => setRightPanelVisible(!rightPanelVisible)}
              className="hidden lg:flex cursor-pointer text-muted-foreground hover:text-foreground"
            >
              <Code2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {showProactive && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="flex items-center gap-2 px-4 py-2 bg-primary/5 border-b border-border">
                <Zap className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                <span className="text-xs text-muted-foreground flex-1 truncate">
                  <span className="text-primary font-medium">Suggestion: </span>
                  {PROACTIVE_SUGGESTIONS[Math.floor(Math.random() * PROACTIVE_SUGGESTIONS.length)]}
                </span>
                <button
                  className="text-xs text-primary cursor-pointer hover:underline flex-shrink-0"
                  onClick={() => { setInput("Tell me more about: " + PROACTIVE_SUGGESTIONS[0]); }}
                >
                  Ask AI
                </button>
                <button
                  className="text-muted-foreground hover:text-foreground cursor-pointer flex-shrink-0"
                  onClick={() => setShowProactive(false)}
                >
                  <ChevronDown className="h-3 w-3" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn("flex gap-3", msg.role === "user" ? "justify-end" : "justify-start")}
            >
              {msg.role === "assistant" && (
                <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Bot className="h-4 w-4 text-primary-foreground" />
                </div>
              )}
              <div className={cn("max-w-[85%]", msg.role === "user" ? "items-end" : "items-start")}>
                {msg.reasoning && (
                  <details className="mb-1">
                    <summary className="text-xs text-muted-foreground cursor-pointer flex items-center gap-1 mb-1">
                      <Brain className="h-3 w-3" /> Show reasoning
                    </summary>
                    <div className="text-xs text-muted-foreground bg-secondary/40 rounded-lg px-3 py-2 mb-1 border border-border">
                      {msg.reasoning}
                    </div>
                  </details>
                )}
                {msg.type === "text" ? (
                  <div
                    className={cn(
                      "rounded-2xl px-4 py-2.5 text-sm",
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground rounded-br-sm"
                        : "bg-card border border-border rounded-bl-sm"
                    )}
                  >
                    {msg.content}
                  </div>
                ) : (
                  <div className="bg-card border border-border rounded-2xl rounded-bl-sm p-3">
                    <p className="text-sm text-muted-foreground mb-1">Here's the code:</p>
                    <CodeBlock code={msg.content} language={msg.language} />
                  </div>
                )}
                <div className="flex items-center gap-2 mt-1 px-1">
                  <span className="text-xs text-muted-foreground">
                    {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                  {msg.role === "assistant" && (
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleFeedback(msg.id, "up")}
                        className={cn("cursor-pointer transition-colors", msg.feedback === "up" ? "text-green-400" : "text-muted-foreground hover:text-green-400")}
                        title="Good response"
                      >
                        <ThumbsUp className="h-3 w-3" />
                      </button>
                      <button
                        onClick={() => handleFeedback(msg.id, "down")}
                        className={cn("cursor-pointer transition-colors", msg.feedback === "down" ? "text-destructive" : "text-muted-foreground hover:text-destructive")}
                        title="Poor response"
                      >
                        <ThumbsDown className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
              {msg.role === "user" && (
                <div className="h-7 w-7 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                  <User className="h-4 w-4 text-muted-foreground" />
                </div>
              )}
            </motion.div>
          ))}

          {isTyping && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3 items-center">
              <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <Bot className="h-4 w-4 text-primary-foreground" />
              </div>
              <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="h-2 w-2 rounded-full bg-primary"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <AnimatePresence>
          {showPromptTemplates && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-border"
            >
              <div className="p-2 flex flex-wrap gap-1.5">
                {PROMPT_TEMPLATES.map((t) => (
                  <button
                    key={t.label}
                    onClick={() => { setInput(t.prompt + " "); setShowPromptTemplates(false); }}
                    className="text-xs px-2.5 py-1 rounded-full border border-border bg-card hover:border-primary/50 hover:text-primary transition-colors cursor-pointer"
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="p-3 border-t border-border flex-shrink-0">
          <div className="flex items-end gap-2 rounded-xl border border-border bg-card px-3 py-2">
            <div className="flex gap-1 pb-0.5">
              <button onClick={handleFileUpload} className="cursor-pointer text-muted-foreground hover:text-foreground transition-colors" title="Upload file">
                <Paperclip className="h-4 w-4" />
              </button>
              <button className="cursor-pointer text-muted-foreground hover:text-foreground transition-colors" title="Take photo" onClick={() => toast.info("Camera: connect device camera API")}>
                <Camera className="h-4 w-4" />
              </button>
              <button className="cursor-pointer text-muted-foreground hover:text-foreground transition-colors" title="New conversation" onClick={clearChat}>
                <Plus className="h-4 w-4" />
              </button>
              <button
                className={cn("cursor-pointer transition-colors", isListening ? "text-primary animate-pulse" : "text-muted-foreground hover:text-foreground")}
                title="Voice input"
                onClick={handleVoiceInput}
              >
                {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </button>
              <button
                className={cn("cursor-pointer transition-colors", showPromptTemplates ? "text-primary" : "text-muted-foreground hover:text-foreground")}
                title="Prompt templates"
                onClick={() => setShowPromptTemplates((v) => !v)}
              >
                <Sparkles className="h-4 w-4" />
              </button>
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask AI to build something… (Enter to send, Shift+Enter for new line)"
              rows={1}
              className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground resize-none focus:outline-none max-h-32 overflow-y-auto"
              style={{ minHeight: "24px" }}
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim()}
              className={cn(
                "cursor-pointer rounded-lg p-1.5 transition-colors flex-shrink-0",
                input.trim() ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
              )}
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
          <p className="text-xs text-muted-foreground text-center mt-1.5">
            UI only — connect your AI backend to enable real responses
          </p>
        </div>
      </div>

      {/* Right Panel */}
      <AnimatePresence>
        {rightPanelVisible && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "45%", opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="hidden lg:flex flex-col overflow-hidden flex-shrink-0"
          >
            <div className="flex items-center border-b border-border bg-card/30 h-10 px-2 gap-0.5 flex-shrink-0">
              {PANEL_TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActivePanel(tab.id)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 h-7 rounded-md text-xs font-medium transition-colors cursor-pointer",
                    activePanel === tab.id ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-hidden">
              {activePanel === "editor" && (
                <div className="h-full flex flex-col">
                  <div className="flex items-center gap-2 px-3 py-1.5 border-b border-border bg-secondary/30 text-xs">
                    <FileText className="h-3 w-3 text-blue-400" />
                    <span className="text-muted-foreground">App.tsx</span>
                  </div>
                  <div className="flex-1 overflow-auto bg-background p-4 font-mono text-xs leading-relaxed">
                    <pre className="text-foreground whitespace-pre-wrap">{STARTER_CODE}</pre>
                  </div>
                  <div className="px-3 py-1.5 border-t border-border bg-card/30 flex items-center justify-between text-xs text-muted-foreground">
                    <span>TypeScript React</span>
                    <span>UTF-8</span>
                  </div>
                </div>
              )}

              {activePanel === "terminal" && (
                <div className="h-full bg-background p-4 font-mono text-xs overflow-auto">
                  {TERMINAL_LINES.map((line, i) => (
                    <div key={i} className={`${line.color} leading-6`}>{line.text}</div>
                  ))}
                  <div className="mt-2 flex items-center gap-1">
                    <span className="text-primary">$</span>
                    <input
                      type="text"
                      className="flex-1 bg-transparent text-foreground focus:outline-none text-xs"
                      placeholder="Type a command… (UI only)"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          toast.info("Terminal: connect backend command execution API");
                          e.currentTarget.value = "";
                        }
                      }}
                    />
                  </div>
                </div>
              )}

              {activePanel === "preview" && (
                <div className="h-full flex flex-col bg-background">
                  <div className="flex items-center gap-1 px-3 py-1.5 border-b border-border bg-secondary/20">
                    {DEVICE_SIZES.map((d) => (
                      <button
                        key={d.id}
                        onClick={() => setDevicePreview(d.id)}
                        className={cn(
                          "flex items-center gap-1.5 px-2 py-1 rounded text-xs transition-colors cursor-pointer",
                          devicePreview === d.id ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
                        )}
                        title={d.label}
                      >
                        {d.icon}
                        <span className="hidden sm:inline">{d.label}</span>
                      </button>
                    ))}
                    <span className="ml-auto text-xs text-muted-foreground font-mono">
                      {DEVICE_SIZES.find((d) => d.id === devicePreview)?.width}
                    </span>
                  </div>
                  <div className="flex-1 flex items-center justify-center p-4">
                    <div
                      className="border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center gap-3 transition-all duration-300 h-full"
                      style={{
                        width: devicePreview === "mobile" ? "375px" : devicePreview === "tablet" ? "min(768px, 100%)" : "100%",
                        maxWidth: "100%",
                      }}
                    >
                      <Eye className="h-8 w-8 text-muted-foreground/30" />
                      <p className="text-sm text-muted-foreground text-center px-8">
                        Live preview — {DEVICE_SIZES.find((d) => d.id === devicePreview)?.label} view
                      </p>
                      <p className="text-xs text-muted-foreground/60 text-center px-8">Connect your preview server to render here</p>
                    </div>
                  </div>
                </div>
              )}

              {activePanel === "git" && (
                <div className="h-full flex flex-col bg-background overflow-auto">
                  <div className="p-3 border-b border-border">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Auto Commit</p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={commitMsg}
                        onChange={(e) => setCommitMsg(e.target.value)}
                        placeholder="AI will suggest a message…"
                        className="flex-1 rounded-md border border-input bg-input px-2 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                      />
                      <Button size="sm" className="text-xs cursor-pointer h-7 px-2" onClick={handleAutoCommit}>Commit</Button>
                    </div>
                  </div>
                  <div className="flex-1 p-3 space-y-2">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">History</p>
                    {MOCK_COMMITS.map((c) => (
                      <div key={c.hash} className="rounded-lg border border-border p-3 space-y-1">
                        <div className="flex items-center justify-between">
                          <code className="text-xs text-primary font-mono">{c.hash}</code>
                          <span className="text-xs text-muted-foreground">{c.time}</span>
                        </div>
                        <p className="text-xs text-foreground">{c.message}</p>
                        <p className="text-xs text-muted-foreground">by {c.author}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
