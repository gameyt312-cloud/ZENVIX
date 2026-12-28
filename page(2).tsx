"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

type Mode = "aether" | "forge" | "lumina" | "savor" | "resonance" | "orbit";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface ChatSession {
  id: string;
  title: string;
  mode: Mode;
  messages: Message[];
  updatedAt: number;
}

const MODES: {
  id: Mode;
  label: string;
  short: string;
  icon: string;
  placeholder: string;
  suggestions: string[];
  description: string;
}[] = [
  {
    id: "aether",
    label: "Aether",
    short: "Chat",
    icon: "◈",
    placeholder: "Ask anything. Think out loud. Get clear answers...",
    suggestions: [
      "What can ZENVIX do?",
      "Help me think through a decision",
      "Explain a complex topic simply",
      "Give me honest advice",
    ],
    description: "Intelligent conversation & reasoning",
  },
  {
    id: "forge",
    label: "Forge",
    short: "Code",
    icon: "⚒",
    placeholder: "Describe code, paste an error, or request a full component...",
    suggestions: [
      "Python class with inheritance",
      "React TypeScript component",
      "Next.js API route",
      "SQL join example",
      "Build a todo CLI in Python",
      "Help me debug this error",
    ],
    description: "Code engineering & debugging",
  },
  {
    id: "lumina",
    label: "Lumina",
    short: "Image",
    icon: "✧",
    placeholder: "Describe the image you want to create...",
    suggestions: [
      "Cyberpunk city in the rain",
      "Minimalist brand logo",
      "Anime character portrait",
      "Epic fantasy landscape",
    ],
    description: "Visual prompt studio",
  },
  {
    id: "savor",
    label: "Savor",
    short: "Cook",
    icon: "◉",
    placeholder: "Ingredients, cuisine, time, or dietary needs...",
    suggestions: [
      "20-minute creamy pasta",
      "Juicy pan chicken",
      "Vegan chickpea curry",
      "Perfect soft scrambled eggs",
    ],
    description: "Culinary recipes & technique",
  },
  {
    id: "resonance",
    label: "Resonance",
    short: "Music",
    icon: "♫",
    placeholder: "Mood, genre, theme, or write a song about…",
    suggestions: [
      "Write a melancholic indie song",
      "Upbeat pop chorus",
      "Rap verse about growth",
      "Romantic ballad lyrics",
    ],
    description: "Lyrics & musical ideas",
  },
  {
    id: "orbit",
    label: "Orbit",
    short: "Ideas",
    icon: "◎",
    placeholder: "Business, writing, strategy, study, or planning...",
    suggestions: [
      "Side hustle ideas for 2026",
      "LinkedIn post framework",
      "30-day productivity system",
      "Study plan for a hard subject",
    ],
    description: "Strategy, writing & productivity",
  },
];

function generateId() {
  return Math.random().toString(36).slice(2, 11);
}

function simpleMarkdown(text: string) {
  let html = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (_m, _lang, code) => {
    return `<pre class="bg-black/50 rounded-xl p-4 my-3 overflow-x-auto text-[13px] leading-relaxed border border-slate-700/50"><code>${code.trim()}</code></pre>`;
  });

  html = html.replace(
    /`([^`]+)`/g,
    '<code class="bg-black/40 px-1.5 py-0.5 rounded text-cyan-300 text-[13px]">$1</code>'
  );

  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong class='text-white'>$1</strong>");
  html = html.replace(/\n/g, "<br/>");

  return html;
}

export default function Dashboard() {
  const [mode, setMode] = useState<Mode>("aether");
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const currentMode = MODES.find((m) => m.id === mode)!;

  useEffect(() => {
    try {
      const saved = localStorage.getItem("zenvix-sessions-v2");
      if (saved) setSessions(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    if (sessions.length > 0) {
      localStorage.setItem("zenvix-sessions-v2", JSON.stringify(sessions));
    }
  }, [sessions]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  function createNewChat(selectedMode: Mode = mode) {
    const id = generateId();
    const newSession: ChatSession = {
      id,
      title: "New session",
      mode: selectedMode,
      messages: [],
      updatedAt: Date.now(),
    };
    setSessions((prev) => [newSession, ...prev]);
    setCurrentId(id);
    setMessages([]);
    setMode(selectedMode);
    setInput("");
  }

  function loadSession(session: ChatSession) {
    setCurrentId(session.id);
    setMessages(session.messages);
    setMode(session.mode);
  }

  function updateCurrentSession(newMessages: Message[], title?: string) {
    if (!currentId) return;
    setSessions((prev) =>
      prev.map((s) =>
        s.id === currentId
          ? {
              ...s,
              messages: newMessages,
              title: title || s.title,
              updatedAt: Date.now(),
              mode,
            }
          : s
      )
    );
  }

  async function sendMessage(text?: string) {
    const userText = (text || input).trim();
    if (!userText || loading) return;

    let sessionId = currentId;
    if (!sessionId) {
      sessionId = generateId();
      const newSession: ChatSession = {
        id: sessionId,
        title: userText.slice(0, 42) + (userText.length > 42 ? "…" : ""),
        mode,
        messages: [],
        updatedAt: Date.now(),
      };
      setSessions((prev) => [newSession, ...prev]);
      setCurrentId(sessionId);
    }

    const userMsg: Message = { id: generateId(), role: "user", content: userText };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    if (messages.length === 0) {
      updateCurrentSession(
        newMessages,
        userText.slice(0, 42) + (userText.length > 42 ? "…" : "")
      );
    }

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, message: userText }),
      });
      const data = await res.json();
      const assistantMsg: Message = {
        id: generateId(),
        role: "assistant",
        content: data.reply || "Something went wrong. Please try again.",
      };
      const finalMessages = [...newMessages, assistantMsg];
      setMessages(finalMessages);
      updateCurrentSession(finalMessages);
    } catch {
      const errorMsg: Message = {
        id: generateId(),
        role: "assistant",
        content: "Connection error. Please try again.",
      };
      const finalMessages = [...newMessages, errorMsg];
      setMessages(finalMessages);
      updateCurrentSession(finalMessages);
    } finally {
      setLoading(false);
    }
  }

  async function regenerateLast() {
    if (messages.length < 2 || loading) return;
    const lastUser = [...messages].reverse().find((m) => m.role === "user");
    if (!lastUser) return;

    const withoutLast = messages.slice(0, -1);
    setMessages(withoutLast);
    setLoading(true);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, message: lastUser.content }),
      });
      const data = await res.json();
      const assistantMsg: Message = {
        id: generateId(),
        role: "assistant",
        content: data.reply || "Something went wrong.",
      };
      const finalMessages = [...withoutLast, assistantMsg];
      setMessages(finalMessages);
      updateCurrentSession(finalMessages);
    } catch {
      setMessages(withoutLast);
    } finally {
      setLoading(false);
    }
  }

  function copyText(text: string, id: string) {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  }

  function deleteSession(id: string) {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    if (currentId === id) {
      setCurrentId(null);
      setMessages([]);
    }
  }

  function clearAll() {
    if (confirm("Delete all sessions?")) {
      setSessions([]);
      setCurrentId(null);
      setMessages([]);
      localStorage.removeItem("zenvix-sessions-v2");
    }
  }

  return (
    <div className="h-screen flex bg-[#070b14] text-slate-100 overflow-hidden">
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } transition-all duration-300 border-r border-slate-800/80 flex flex-col bg-[#070b14] shrink-0 overflow-hidden`}
      >
        <div className="p-3">
          <button
            onClick={() => createNewChat()}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition text-sm font-medium tracking-wide"
          >
            + New Session
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-2 space-y-0.5">
          {sessions.length === 0 && (
            <p className="text-xs text-slate-600 text-center mt-8 px-4 leading-relaxed">
              Your sessions will appear here
            </p>
          )}
          {sessions.map((s) => {
            const m = MODES.find((x) => x.id === s.mode);
            return (
              <div
                key={s.id}
                className={`group flex items-center gap-2 rounded-lg px-2.5 py-2 cursor-pointer text-sm ${
                  currentId === s.id
                    ? "bg-slate-800/90 text-white"
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                }`}
                onClick={() => loadSession(s)}
              >
                <span className="text-base opacity-80">{m?.icon || "◈"}</span>
                <span className="truncate flex-1 text-[13px]">{s.title}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteSession(s.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400 text-xs px-1"
                >
                  ✕
                </button>
              </div>
            );
          })}
        </div>

        <div className="p-3 border-t border-slate-800/80 space-y-1">
          <button
            onClick={clearAll}
            className="w-full text-left text-xs text-slate-500 hover:text-slate-300 px-2 py-1.5 rounded"
          >
            Clear history
          </button>
          <Link
            href="/"
            className="block text-xs text-slate-500 hover:text-slate-300 px-2 py-1.5 rounded"
          >
            ← Home
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-between px-3 py-2 border-b border-slate-800/80 shrink-0 gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 shrink-0"
            >
              ☰
            </button>
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 flex items-center justify-center font-bold text-white text-xs shrink-0">
                Z
              </div>
              <div className="hidden sm:block min-w-0">
                <div className="font-semibold text-sm leading-none">ZENVIX</div>
                <div className="text-[10px] text-slate-500 truncate">
                  {currentMode.label} · {currentMode.description}
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-1 overflow-x-auto max-w-[55vw] sm:max-w-none">
            {MODES.map((m) => (
              <button
                key={m.id}
                onClick={() => {
                  setMode(m.id);
                  if (messages.length > 0) createNewChat(m.id);
                }}
                title={m.description}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition ${
                  mode === m.id
                    ? "bg-indigo-600/25 text-indigo-300 border border-indigo-500/40"
                    : "text-slate-400 hover:bg-slate-800/80 border border-transparent"
                }`}
              >
                <span className="text-sm">{m.icon}</span>
                <span className="hidden md:inline">{m.label}</span>
                <span className="md:hidden">{m.short}</span>
              </button>
            ))}
          </div>

          <div className="w-6 shrink-0" />
        </header>

        <div className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center px-4 text-center">
              <div className="text-4xl mb-3 opacity-90">{currentMode.icon}</div>
              <h2 className="text-xl font-semibold tracking-tight mb-1">
                {currentMode.label}
              </h2>
              <p className="text-slate-500 text-sm mb-2 max-w-md">
                {currentMode.description}
              </p>
              <p className="text-slate-600 text-xs mb-8">
                Professional modules · Local history · Self-contained engine
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-lg w-full">
                {currentMode.suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage(s)}
                    className="text-left px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 hover:bg-slate-800/80 transition text-sm text-slate-300"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className="max-w-[92%] sm:max-w-[80%] group relative">
                    <div
                      className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-900/90 text-slate-200 border border-slate-800"
                      }`}
                    >
                      {msg.role === "assistant" ? (
                        <div
                          dangerouslySetInnerHTML={{
                            __html: simpleMarkdown(msg.content),
                          }}
                        />
                      ) : (
                        <div className="whitespace-pre-wrap">{msg.content}</div>
                      )}
                    </div>

                    {msg.role === "assistant" && (
                      <div className="flex gap-2 mt-1.5 opacity-0 group-hover:opacity-100 transition">
                        <button
                          onClick={() => copyText(msg.content, msg.id)}
                          className="text-[11px] text-slate-500 hover:text-slate-300 px-2 py-1 rounded hover:bg-slate-800"
                        >
                          {copiedId === msg.id ? "Copied" : "Copy"}
                        </button>
                        {messages[messages.length - 1]?.id === msg.id && (
                          <button
                            onClick={regenerateLast}
                            className="text-[11px] text-slate-500 hover:text-slate-300 px-2 py-1 rounded hover:bg-slate-800"
                          >
                            Regenerate
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-slate-400 flex items-center gap-2">
                    <span className="inline-block w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse" />
                    Processing…
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        <div className="border-t border-slate-800/80 p-3 sm:p-4">
          <div className="max-w-3xl mx-auto">
            <div className="flex gap-2 items-end">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder={currentMode.placeholder}
                rows={1}
                className="flex-1 resize-none bg-slate-900/80 border border-slate-700/80 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500/70 placeholder:text-slate-500 max-h-32"
                style={{ minHeight: "48px" }}
              />
              <button
                onClick={() => sendMessage()}
                disabled={loading || !input.trim()}
                className="h-12 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed transition font-medium shrink-0"
              >
                Send
              </button>
            </div>
            <p className="text-center text-[11px] text-slate-600 mt-2 tracking-wide">
              ZENVIX · {currentMode.label} module · Local sessions · Self-contained engine
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
