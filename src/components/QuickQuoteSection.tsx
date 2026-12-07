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
    <section
      id="quote"
      className="border-b border-slate-200 bg-gradient-to-b from-[#EDF3FC] to-[#F4F7FB] py-20 text-slate-900 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-700">Quick Quotation Builder</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Get a clear, no-obligation quotation on WhatsApp.
          </h2>
          <p className="mt-3 text-[17px] leading-relaxed text-slate-600">
            Select the services you need, add a short note and any reference link you like, and send
            your formatted brief straight to our team on WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Form Column */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-blue-200/70 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            {/* Step 1: Select Services */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-base font-bold text-slate-950">
                  1. Select Services{' '}
                  <span className="font-mono text-sm font-normal text-blue-700 tabular-nums">
                    ({selectedServices.length} selected)
                  </span>
                </label>
                {selectedServices.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedServices([])}
                    className="text-sm font-medium text-slate-500 transition-colors hover:text-blue-700"
                  >
                    Clear selection
                  </button>
                )}
              </div>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {QUICK_SELECT_SERVICES.map((serviceTitle) => {
                  const isActive = selectedServices.includes(serviceTitle);
                  return (
                    <button
                      key={serviceTitle}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleToggleService(serviceTitle)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-left text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                        isActive
                          ? 'border-blue-700 bg-blue-700 text-white shadow-2xs'
                          : 'border-slate-300 bg-slate-50 text-slate-700 hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-900'
                      }`}
                    >
                      {isActive && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                      <span>{serviceTitle}</span>
                    </button>
                  );
                })}
              </div>

              {errors.selectedServices && (
                <p
                  role="alert"
                  className="mt-2.5 flex items-center gap-1.5 text-sm font-medium text-red-700"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errors.selectedServices}</span>
                </p>
              )}
            </div>

            {/* Step 2: Name & Business */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="quote-name" className="block text-base font-bold text-slate-950">
                  2. Your Name <span className="text-red-600">*</span>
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
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                />
                {errors.name && (
                  <p
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-700"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="quote-business" className="block text-base font-bold text-slate-950">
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
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                />
              </div>
            </div>

            {/* Step 3: Project Details */}
            <div className="mt-5">
              <label htmlFor="quote-details" className="block text-base font-bold text-slate-950">
                3. Project Details <span className="text-red-600">*</span>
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
                placeholder="Tell us what you need built, key features, approximate product count, or target launch date..."
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
              />
              {errors.details && (
                <p
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-700"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errors.details}</span>
                </p>
              )}
            </div>

            {/* Step 4: Reference URL or Sample */}
            <div className="mt-5">
              <label htmlFor="quote-reference" className="block text-base font-bold text-slate-950">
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
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
              />
            </div>

            {/* Submit Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-emerald-700 px-6 py-3.5 text-[15px] font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Get Quotation on WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-3.5 text-[15px] font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            {submittedUrl && (
              <div
                role="status"
                className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-base text-emerald-950"
              >
                <p className="font-semibold text-emerald-950">
                  Your quotation brief is formatted and ready for WhatsApp.
                </p>
                <p className="mt-1 text-sm text-emerald-800">
                  If WhatsApp did not open automatically, click the direct link below:
                </p>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
                >
                  <span>Open WhatsApp Chat ({CONTACT_INFO.phoneDisplay})</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </form>

          {/* Sticky Live WhatsApp Message Preview Column */}
          <aside className="flex flex-col rounded-2xl border border-blue-200/70 bg-white p-6 shadow-xs sm:p-7 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-sm font-semibold text-blue-700">Live WhatsApp Preview</p>
                  <p className="mt-0.5 font-mono text-sm text-slate-500 tabular-nums">
                    To: Style Inn ({CONTACT_INFO.phoneDisplay})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-800"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Text</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="mt-4 max-h-80 overflow-y-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 font-mono text-sm leading-relaxed text-slate-800">
                {liveMessage}
              </pre>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-200 pt-5">
              <div>
                <p className="text-sm text-slate-500">Selected Scope</p>
                <p className="mt-0.5 font-mono text-base font-semibold text-blue-800 tabular-nums">
                  {selectedServices.length} {selectedServices.length === 1 ? 'service' : 'services'}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Response Time</p>
                <p className="mt-0.5 font-mono text-base font-semibold text-amber-700 tabular-nums">
                  Within 24 Hours
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-200 pt-5 text-[15px] leading-relaxed text-slate-600">
              <p className="font-semibold text-slate-950">Direct human review</p>
              <p className="mt-1">
                Every inquiry sent to {CONTACT_INFO.phoneDisplay} or {CONTACT_INFO.email} is
                reviewed by our project lead—no automated scripts or generic templates.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
