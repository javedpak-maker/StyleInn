import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/agencyData';
import { toggleSelectedService } from '../utils/catalogFilters';
import {
  buildWhatsAppUrl,
  formatWhatsAppQuoteMessage,
  validateQuoteForm,
  type QuoteValidationErrors,
} from '../utils/quoteFormatter';

const QUICK_SELECT_SERVICES = SERVICES.map((service) => service.title);

export function QuickQuoteSection() {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Shopify Store Design & Setup',
  ]);
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [details, setDetails] = useState('');
  const [reference, setReference] = useState('');
  const [errors, setErrors] = useState<QuoteValidationErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const liveMessage = formatWhatsAppQuoteMessage({
    selectedServices,
    name: name || '[Your Name]',
    businessName,
    details: details || '[Brief project scope, timeline, or goals]',
    reference,
  });

  const handleToggleService = (serviceTitle: string) => {
    setSelectedServices((prev) => toggleSelectedService(prev, serviceTitle));
    setErrors((prev) => ({ ...prev, selectedServices: undefined }));
    setSubmittedUrl(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateQuoteForm({
      selectedServices,
      name,
      businessName,
      details,
      reference,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmittedUrl(null);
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
    setSubmittedUrl(url);

    // Safe external link dispatch without window.open
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(liveMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSelectedServices([]);
    setName('');
    setBusinessName('');
    setDetails('');
    setReference('');
    setErrors({});
    setSubmittedUrl(null);
  };

  return (
    <section id="quote" className="border-b border-white/[0.08] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#F59E0B]">Quick Quotation Builder</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Configure your brief and receive a custom WhatsApp quotation.
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Select one or more services, add your project notes and any reference design you like,
            and send a clean pre-formatted inquiry straight to our producers on WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Form Column */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-white/[0.09] bg-[#111827]/75 p-6 sm:p-8 lg:col-span-7"
          >
            {/* Step 1: Select Services */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-sm font-semibold text-white">
                  1. Select Services{' '}
                  <span className="font-mono text-xs font-normal text-slate-400 tabular-nums">
                    ({selectedServices.length} selected)
                  </span>
                </label>
                {selectedServices.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedServices([])}
                    className="text-xs font-medium text-slate-400 transition-colors hover:text-white"
                  >
                    Clear selection
                  </button>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {QUICK_SELECT_SERVICES.map((serviceTitle) => {
                  const isActive = selectedServices.includes(serviceTitle);
                  return (
                    <button
                      key={serviceTitle}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleToggleService(serviceTitle)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-left text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1] ${
                        isActive
                          ? 'border-[#6366F1] bg-[#6366F1] text-white'
                          : 'border-white/12 bg-[#0B0F19]/70 text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {isActive && <Check className="h-3 w-3 shrink-0" aria-hidden="true" />}
                      <span>{serviceTitle}</span>
                    </button>
                  );
                })}
              </div>

              {errors.selectedServices && (
                <p
                  role="alert"
                  className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-amber-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.selectedServices}</span>
                </p>
              )}
            </div>

            {/* Step 2: Name & Business */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="quote-name" className="block text-sm font-semibold text-white">
                  2. Your Name <span className="text-[#F59E0B]">*</span>
                </label>
                <input
                  id="quote-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setErrors((prev) => ({ ...prev, name: undefined }));
                    setSubmittedUrl(null);
                  }}
                  placeholder="e.g. Bilal Ahmed"
                  className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B0F19] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#6366F1] focus:outline-none"
                />
                {errors.name && (
                  <p
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-amber-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="quote-business" className="block text-sm font-semibold text-white">
                  Business Name
                </label>
                <input
                  id="quote-business"
                  name="businessName"
                  type="text"
                  value={businessName}
                  onChange={(e) => {
                    setBusinessName(e.target.value);
                    setSubmittedUrl(null);
                  }}
                  placeholder="e.g. Meridian Retail Ltd"
                  className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B0F19] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#6366F1] focus:outline-none"
                />
              </div>
            </div>

            {/* Step 3: Project Details */}
            <div className="mt-5">
              <label htmlFor="quote-details" className="block text-sm font-semibold text-white">
                3. Project Details <span className="text-[#F59E0B]">*</span>
              </label>
              <textarea
                id="quote-details"
                name="details"
                required
                rows={4}
                value={details}
                onChange={(e) => {
                  setDetails(e.target.value);
                  setErrors((prev) => ({ ...prev, details: undefined }));
                  setSubmittedUrl(null);
                }}
                placeholder="Describe what you need built, key features, approximate product count, or target launch date..."
                className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B0F19] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#6366F1] focus:outline-none"
              />
              {errors.details && (
                <p
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-amber-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.details}</span>
                </p>
              )}
            </div>

            {/* Step 4: Reference URL or Sample */}
            <div className="mt-5">
              <label htmlFor="quote-reference" className="block text-sm font-semibold text-white">
                4. Reference URL or Sample Design
              </label>
              <input
                id="quote-reference"
                name="reference"
                type="text"
                value={reference}
                onChange={(e) => {
                  setReference(e.target.value);
                  setSubmittedUrl(null);
                }}
                placeholder="Paste a website link or describe a visual style you admire"
                className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B0F19] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#6366F1] focus:outline-none"
              />
            </div>

            {/* Submit Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#5558E6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Get Quotation on WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            {submittedUrl && (
              <div
                role="status"
                className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-100"
              >
                <p className="font-semibold text-white">
                  Your quotation brief is formatted and ready for WhatsApp.
                </p>
                <p className="mt-1 text-xs text-emerald-200/90">
                  If WhatsApp did not open automatically, click the direct link below:
                </p>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                >
                  <span>Open WhatsApp Chat ({CONTACT_INFO.phoneDisplay})</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </form>

          {/* Live WhatsApp Message Preview Column */}
          <aside className="flex flex-col rounded-2xl border border-white/[0.09] bg-[#111827]/65 p-6 sm:p-7 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div>
                  <p className="text-xs font-medium text-[#F59E0B]">Live WhatsApp Preview</p>
                  <p className="mt-0.5 font-mono text-xs text-slate-400 tabular-nums">
                    To: Style Inn ({CONTACT_INFO.phoneDisplay})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Text</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="mt-4 max-h-80 overflow-y-auto whitespace-pre-wrap rounded-xl border border-white/[0.07] bg-[#0B0F19] p-4 font-mono text-xs leading-relaxed text-slate-200">
                {liveMessage}
              </pre>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-5">
              <div>
                <p className="text-xs text-slate-400">Selected Scope</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                  {selectedServices.length} {selectedServices.length === 1 ? 'service' : 'services'}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Quote Turnaround</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-[#F59E0B] tabular-nums">
                  Under 24 Hours
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-white/[0.08] pt-5 text-xs leading-relaxed text-slate-400">
              <p className="font-medium text-slate-200">Fast turnaround guarantee</p>
              <p className="mt-1">
                Every inquiry sent to {CONTACT_INFO.phoneDisplay} or {CONTACT_INFO.email} is
                reviewed directly by a senior producer—no automated bots or generic price sheets.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
