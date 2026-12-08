import { useState } from 'react';
import Link from 'next/link';
import { Bot, Send, X, Sparkles, ArrowUpRight, Search } from 'lucide-react';
import StatusBadge from './StatusBadge';

const QUICK_PROMPTS = [
  'AST-1001',
  'Available laptops',
  'Open maintenance',
  'Expiring warranties',
];

export default function AssetChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Hi! I am the Progience ITAM Assistant. Ask me for any Asset ID, serial number, employee name, available stock, or maintenance status.',
      assets: [],
    },
  ]);

  const runQuery = async (rawQuery) => {
    const query = rawQuery.trim();
    if (!query || loading) return;

    const userMsg = { id: Date.now(), sender: 'user', text: query };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const lower = query.toLowerCase();
      let replyText = '';
      let matchedAssets = [];

      if (lower.includes('expiring') || lower.includes('warranty')) {
        const stats = await fetch('/api/stats').then((r) => r.json());
        const list = stats.expiringSoon || [];
        replyText = list.length
          ? `Found ${list.length} upcoming warranty expiration(s):`
          : 'No upcoming warranty expirations found.';
        matchedAssets = list.map((w) => ({
          id: w.id,
          name: w.name,
          status: 'Expiring Soon',
          assignedName: w.assignedTo,
          serial: `Expires ${w.date}`,
        }));
      } else if (lower.includes('maintenance') || lower.includes('ticket') || lower.includes('repair')) {
        const tickets = await fetch('/api/maintenance').then((r) => r.json());
        const openTickets = (Array.isArray(tickets) ? tickets : []).filter((t) => t.status !== 'Resolved');
        replyText = openTickets.length
          ? `There are ${openTickets.length} active maintenance ticket(s):`
          : 'All maintenance tickets are resolved.';
        matchedAssets = openTickets.slice(0, 4).map((t) => ({
          id: t.assetId,
          name: `${t.assetName} — ${t.issue}`,
          status: t.status,
          assignedName: `Tech: ${t.technician}`,
          serial: t.id,
        }));
      } else if (lower.includes('available')) {
        const list = await fetch('/api/assets?status=Available').then((r) => r.json());
        const filtered = lower.includes('laptop')
          ? list.filter((a) => a.category.toLowerCase() === 'laptop')
          : list;
        replyText = filtered.length
          ? `Found ${filtered.length} available asset(s) ready for assignment:`
          : 'No matching available assets found.';
        matchedAssets = filtered.slice(0, 4);
      } else {
        const list = await fetch(`/api/assets?q=${encodeURIComponent(query)}`).then((r) => r.json());
        const arr = Array.isArray(list) ? list : [];
        if (arr.length > 0) {
          replyText = `Found ${arr.length} matching asset(s) for "${query}":`;
          matchedAssets = arr.slice(0, 4);
        } else {
          replyText = `No assets matched "${query}". Try an Asset ID (e.g. AST-1001), brand (Dell, Apple), employee name, or "available laptops".`;
        }
      }

      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: 'bot', text: replyText, assets: matchedAssets },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: 'Unable to reach the ITAM API right now. Please make sure the backend is running.',
          assets: [],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runQuery(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[340px] sm:w-[380px] h-[470px] bg-white rounded-2xl border border-orange-200 shadow-2xl shadow-orange-200/50 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="px-4 py-3.5 bg-gradient-to-r from-yellow-400 to-orange-500 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold leading-tight">Progience ITAM Assistant</div>
                <div className="text-[11px] text-orange-50">Search assets, serials &amp; status</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg hover:bg-white/20 transition-colors"
              aria-label="Close chatbot"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-3 py-2 bg-orange-50/60 border-b border-orange-100 flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => runQuery(q)}
                className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white border border-orange-200 text-orange-700 hover:bg-orange-100/70 transition-colors inline-flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" />
                {q}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-gray-50/60">
            {messages.map((m) => (
              <div key={m.id} className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-br-sm font-medium'
                      : 'bg-white border border-gray-200 text-gray-800 rounded-bl-sm shadow-xs'
                  }`}
                >
                  {m.text}
                </div>

                {m.assets && m.assets.length > 0 && (
                  <div className="w-full mt-2 space-y-1.5">
                    {m.assets.map((a, idx) => (
                      <Link
                        key={`${a.id}-${idx}`}
                        href={`/assets/${a.id}`}
                        onClick={() => setOpen(false)}
                        className="block p-2.5 rounded-xl bg-white border border-gray-200 hover:border-orange-300 hover:bg-orange-50/30 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-gray-900 truncate">{a.name}</div>
                            <div className="text-[11px] text-gray-500 font-mono-code truncate">
                              {a.id} · {a.serial}
                            </div>
                            <div className="text-[11px] text-gray-500 truncate">
                              {a.assignedName || 'Unassigned'}
                              {a.location ? ` · ${a.location}` : ''}
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-1 shrink-0">
                            <StatusBadge value={a.status} />
                            <ArrowUpRight className="w-3.5 h-3.5 text-orange-500" />
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="text-xs text-gray-400 px-2">Searching ITAM records...</div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-2.5 bg-white border-t border-gray-200 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about asset ID, serial, user..."
                className="pg-input pl-8 py-2 text-xs"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="pg-btn-primary p-2 rounded-xl shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Moving Floating Chatbot Launcher */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        title="Open ITAM Assistant"
        aria-label="Open ITAM Assistant"
        className="pg-float-a relative w-14 h-14 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white shadow-xl shadow-orange-300/60 flex items-center justify-center transition-transform hover:scale-105"
      >
        <span className="absolute inset-0 rounded-full bg-orange-400/40 animate-ping pointer-events-none" />
        {open ? <X className="w-6 h-6 relative z-10" /> : <Bot className="w-6 h-6 relative z-10" />}
      </button>
    </div>
  );
}
