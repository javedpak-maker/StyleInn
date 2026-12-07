import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, Check, ExternalLink, MessageCircle, X } from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/agencyData';
import { toggleSelectedService } from '../utils/catalogFilters';
import {
  buildWhatsAppUrl,
  formatWhatsAppQuoteMessage,
  validateQuoteForm,
  type QuoteValidationErrors,
} from '../utils/quoteFormatter';

interface QuoteDrawerModalProps {
  isOpen: boolean;
  initialServices: string[];
  onClose: () => void;
}

export function QuoteDrawerModal({ isOpen, initialServices, onClose }: QuoteDrawerModalProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>(initialServices);
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [details, setDetails] = useState('');
  const [reference, setReference] = useState('');
  const [errors, setErrors] = useState<QuoteValidationErrors>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSelectedServices(initialServices);
      setErrors({});
      setReadyUrl(null);
    }
  }, [isOpen, initialServices]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleToggle = (title: string) => {
    setSelectedServices((prev) => toggleSelectedService(prev, title));
    setErrors((prev) => ({ ...prev, selectedServices: undefined }));
    setReadyUrl(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateQuoteForm({
      selectedServices,
      name,
      businessName,
      details,
      reference,
    });

    if (!result.isValid) {
      setErrors(result.errors);
      setReadyUrl(null);
      return;
    }

    setErrors({});
    const formatted = formatWhatsAppQuoteMessage({
      selectedServices,
      name,
      businessName,
      details,
      reference,
    });
    const url = buildWhatsAppUrl(formatted, CONTACT_INFO.whatsappNumber);
    setReadyUrl(url);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#060911]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col border-l border-white/15 bg-[#0F1626] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <p className="text-xs font-medium text-[#F59E0B]">Style Inn Quotation</p>
            <h2 id="quote-drawer-title" className="font-display text-xl font-bold text-white">
              Request Your Custom Quote
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <form onSubmit={handleSubmit} noValidate className="flex-1 overflow-y-auto p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-white">
                Services Requested{' '}
                <span className="font-mono text-xs font-normal text-slate-400 tabular-nums">
                  ({selectedServices.length})
                </span>
              </span>
              {selectedServices.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedServices([])}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="mt-3 flex max-h-44 flex-wrap gap-1.5 overflow-y-auto rounded-xl border border-white/10 bg-[#0B0F19]/80 p-3">
              {SERVICES.map((service) => {
                const active = selectedServices.includes(service.title);
                return (
                  <button
                    key={service.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleToggle(service.title)}
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-left text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#6366F1] bg-[#6366F1] text-white'
                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {active && <Check className="h-3 w-3 shrink-0" aria-hidden="true" />}
                    <span>{service.title}</span>
                  </button>
                );
              })}
            </div>
            {errors.selectedServices && (
              <p role="alert" className="mt-2 flex items-center gap-1.5 text-xs text-amber-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.selectedServices}</span>
              </p>
            )}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="drawer-name" className="block text-sm font-semibold text-white">
                Your Name <span className="text-[#F59E0B]">*</span>
              </label>
              <input
                id="drawer-name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Full name"
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0F19] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#6366F1] focus:outline-none"
              />
              {errors.name && (
                <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="drawer-business" className="block text-sm font-semibold text-white">
                Business Name
              </label>
              <input
                id="drawer-business"
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Company or brand"
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0F19] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#6366F1] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="drawer-details" className="block text-sm font-semibold text-white">
              Project Details <span className="text-[#F59E0B]">*</span>
            </label>
            <textarea
              id="drawer-details"
              rows={3}
              required
              value={details}
              onChange={(e) => {
                setDetails(e.target.value);
                setErrors((prev) => ({ ...prev, details: undefined }));
              }}
              placeholder="Share your goals, deliverables, or preferred launch window..."
              className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0F19] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#6366F1] focus:outline-none"
            />
            {errors.details && (
              <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.details}</span>
              </p>
            )}
          </div>

          <div className="mt-4">
            <label htmlFor="drawer-reference" className="block text-sm font-semibold text-white">
              Reference URL or Sample Design
            </label>
            <input
              id="drawer-reference"
              type="text"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="https://example.com or sample notes"
              className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0F19] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#6366F1] focus:outline-none"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#6366F1] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5558E6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send Quote Request on WhatsApp</span>
            </button>
          </div>

          {readyUrl && (
            <div
              role="status"
              className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-100"
            >
              <p className="font-semibold text-white">Quote brief prepared for WhatsApp.</p>
              <a
                href={readyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
              >
                <span>Open WhatsApp ({CONTACT_INFO.phoneDisplay})</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
