import { useState, type FormEvent } from 'react';
import { AlertCircle, ExternalLink, MessageCircle, Send, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/agencyData';
import { buildWhatsAppUrl, formatQuickAssistantMessage } from '../utils/quoteFormatter';

const QUICK_PROMPTS = [
  'Shopify / WordPress Website',
  'Custom ERP or CRM App',
  'Branding, Profile & Video',
];

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messageInput, setMessageInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [lastSent, setLastSent] = useState<{ text: string; url: string } | null>(null);

  const handleSend = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formatted = formatQuickAssistantMessage(messageInput);
    if (!formatted) {
      setError('Please enter your project details or reference before sending.');
      return;
    }

    setError(null);
    const url = buildWhatsAppUrl(formatted, CONTACT_INFO.whatsappNumber);
    setLastSent({ text: messageInput.trim(), url });
    setMessageInput('');

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end sm:right-6 sm:bottom-6">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Style Inn WhatsApp Assistant"
          className="mb-3 w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
        >
          {/* Popup Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-emerald-800 to-emerald-700 px-4 py-3.5 text-white">
            <div>
              <p className="font-display text-base font-bold text-white">Style Inn WhatsApp</p>
              <p className="font-mono text-xs text-emerald-100 tabular-nums">
                {CONTACT_INFO.phoneDisplay} · {CONTACT_INFO.domain}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp assistant"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 text-white transition-colors hover:bg-white/15"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Greeting + Conversation Area */}
          <div className="space-y-3 bg-[#F4F8F6] p-4">
            <div className="rounded-xl rounded-tl-sm border border-emerald-100 bg-white p-3.5 text-sm leading-relaxed text-slate-700 shadow-2xs">
              {CONTACT_INFO.whatsappGreeting}
            </div>

            {lastSent && (
              <div className="ml-6 rounded-xl rounded-tr-sm border border-emerald-200 bg-emerald-50 p-3 text-sm leading-relaxed text-emerald-950">
                <p>{lastSent.text}</p>
                <a
                  href={lastSent.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 font-semibold text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
                >
                  <span>Continue on WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}

            {/* Quick topic fills */}
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => {
                    setMessageInput((prev) =>
                      prev.trim() ? `${prev.trim()} — ${prompt}` : `Interested in ${prompt}. `
                    );
                    setError(null);
                  }}
                  className="rounded-lg border border-emerald-200 bg-white px-2.5 py-1.5 text-xs font-medium text-emerald-900 transition-colors hover:border-emerald-500 hover:bg-emerald-50"
                >
                  + {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} noValidate className="border-t border-slate-200 bg-white p-3.5">
            <label htmlFor="wa-widget-input" className="sr-only">
              Your project details and reference
            </label>
            <textarea
              id="wa-widget-input"
              rows={2}
              value={messageInput}
              onChange={(e) => {
                setMessageInput(e.target.value);
                setError(null);
              }}
              placeholder="Share project details & reference URL..."
              className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none"
            />

            {error && (
              <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </p>
            )}

            <button
              type="submit"
              className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send on WhatsApp</span>
            </button>
          </form>
        </div>
      )}

      {/* Clean Emerald WhatsApp Launcher */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={
          isOpen ? 'Minimize Style Inn WhatsApp assistant' : 'Open Style Inn WhatsApp assistant'
        }
        className="inline-flex h-12 items-center gap-2 rounded-full bg-emerald-700 px-5 text-[15px] font-semibold text-white shadow-lg shadow-emerald-950/20 transition-transform duration-150 hover:scale-[1.03] hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        {isOpen ? (
          <X className="h-5 w-5 text-white" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-5 w-5 text-white" aria-hidden="true" />
        )}
        <span className="hidden whitespace-nowrap sm:inline">WhatsApp Us</span>
      </button>
    </div>
  );
}
