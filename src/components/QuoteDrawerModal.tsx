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
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col border-l border-slate-200 bg-white text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-gradient-to-r from-[#F4F8FF] to-white px-6 py-4">
          <div>
            <p className="text-sm font-semibold text-blue-700">Style Inn Quotation</p>
            <h2
              id="quote-drawer-title"
              className="font-display text-xl font-extrabold text-slate-950"
            >
              Request Your Custom Quote
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <form onSubmit={handleSubmit} noValidate className="flex-1 overflow-y-auto p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-base font-bold text-slate-950">
                Services Requested{' '}
                <span className="font-mono text-sm font-normal text-blue-700 tabular-nums">
                  ({selectedServices.length})
                </span>
              </span>
              {selectedServices.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedServices([])}
                  className="text-sm font-medium text-slate-500 hover:text-blue-700"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="mt-3 flex max-h-48 flex-wrap gap-1.5 overflow-y-auto rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
              {SERVICES.map((service) => {
                const active = selectedServices.includes(service.title);
                return (
                  <button
                    key={service.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleToggle(service.title)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-left text-sm font-medium transition-colors ${
                      active
                        ? 'border-blue-700 bg-blue-700 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-900'
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                    <span>{service.title}</span>
                  </button>
                );
              })}
            </div>
            {errors.selectedServices && (
              <p role="alert" className="mt-2 flex items-center gap-1.5 text-sm text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{errors.selectedServices}</span>
              </p>
            )}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="drawer-name" className="block text-base font-bold text-slate-950">
                Your Name <span className="text-red-600">*</span>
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
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
              />
              {errors.name && (
                <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="drawer-business" className="block text-base font-bold text-slate-950">
                Business Name
              </label>
              <input
                id="drawer-business"
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Company or brand"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="drawer-details" className="block text-base font-bold text-slate-950">
              Project Details <span className="text-red-600">*</span>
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
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
            />
            {errors.details && (
              <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{errors.details}</span>
              </p>
            )}
          </div>

          <div className="mt-4">
            <label htmlFor="drawer-reference" className="block text-base font-bold text-slate-950">
              Reference URL or Sample Design
            </label>
            <input
              id="drawer-reference"
              type="text"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="https://example.com or sample notes"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send Quote Request on WhatsApp</span>
            </button>
          </div>

          {readyUrl && (
            <div
              role="status"
              className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
            >
              <p className="font-semibold text-emerald-950">Quote brief prepared for WhatsApp.</p>
              <a
                href={readyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                <span>Open WhatsApp ({CONTACT_INFO.phoneDisplay})</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
