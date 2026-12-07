import { CONTACT_INFO } from '../data/agencyData';

export interface QuoteFormInput {
  selectedServices: string[];
  name: string;
  businessName: string;
  details: string;
  reference: string;
}

export interface QuoteValidationErrors {
  selectedServices?: string;
  name?: string;
  details?: string;
}

export interface QuoteValidationResult {
  isValid: boolean;
  errors: QuoteValidationErrors;
}

export function validateQuoteForm(input: QuoteFormInput): QuoteValidationResult {
  const errors: QuoteValidationErrors = {};

  if (!input.name.trim()) {
    errors.name = 'Please enter your name so we know who to address.';
  }

  if (input.selectedServices.length === 0) {
    errors.selectedServices = 'Select at least one service for your quotation.';
  }

  if (!input.details.trim() || input.details.trim().length < 10) {
    errors.details = 'Please share a brief description of your project (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatWhatsAppQuoteMessage(input: QuoteFormInput): string {
  const lines: string[] = [
    'Assalam-o-Alaikum Style Inn Team,',
    '',
    'I would like to request a custom quotation:',
    '',
    `Name: ${input.name.trim()}`,
  ];

  if (input.businessName.trim()) {
    lines.push(`Business: ${input.businessName.trim()}`);
  }

  if (input.selectedServices.length > 0) {
    lines.push(`Services: ${input.selectedServices.join(', ')}`);
  }

  lines.push('', 'Project Details:', input.details.trim());

  if (input.reference.trim()) {
    lines.push('', `Reference / Sample: ${input.reference.trim()}`);
  }

  lines.push('', 'Sent via styleinn.co.uk');
  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string, phoneNumber: string = CONTACT_INFO.whatsappNumber): string {
  const cleanPhone = phoneNumber.replace(/[^\d]/g, '');
  const trimmed = message.trim();
  if (!trimmed) {
    return `https://wa.me/${cleanPhone}`;
  }
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(trimmed)}`;
}

export function formatQuickAssistantMessage(userText: string): string {
  const cleanText = userText.trim();
  if (!cleanText) {
    return '';
  }
  return [
    'Assalam-o-Alaikum Style Inn,',
    '',
    cleanText,
    '',
    '(Sent via Style Inn Quick Assistant)',
  ].join('\n');
}
