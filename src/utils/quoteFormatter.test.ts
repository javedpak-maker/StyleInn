import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  formatQuickAssistantMessage,
  formatWhatsAppQuoteMessage,
  validateQuoteForm,
} from './quoteFormatter';
import {
  filterPortfolioByCategory,
  filterServicesByTab,
  toggleSelectedService,
} from './catalogFilters';
import { CONTACT_INFO, SERVICES } from '../data/agencyData';

test('validateQuoteForm catches missing name, services, and short details', () => {
  const invalid = validateQuoteForm({
    selectedServices: [],
    name: '   ',
    businessName: '',
    details: 'short',
    reference: '',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.selectedServices);
  assert.ok(invalid.errors.details);

  const valid = validateQuoteForm({
    selectedServices: ['Shopify Store Design & Setup'],
    name: 'Zainab Tariq',
    businessName: 'Noor Attire',
    details: 'Need a custom Shopify store with 80 products and Meta CAPI tracking.',
    reference: 'https://example.com/store',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('formatWhatsAppQuoteMessage includes all provided fields cleanly', () => {
  const msg = formatWhatsAppQuoteMessage({
    selectedServices: ['Custom ERP Systems', 'Accounts & Billing Applications'],
    name: 'Kamran Malik',
    businessName: 'Apex Traders',
    details: 'Multi-warehouse inventory and GST invoicing portal.',
    reference: 'https://reference.example.co.uk',
  });

  assert.match(msg, /Name: Kamran Malik/);
  assert.match(msg, /Business: Apex Traders/);
  assert.match(msg, /Services: Custom ERP Systems, Accounts & Billing Applications/);
  assert.match(msg, /Multi-warehouse inventory and GST invoicing portal\./);
  assert.match(msg, /Reference \/ Sample: https:\/\/reference\.example\.co\.uk/);
  assert.match(msg, /styleinn\.co\.uk/);
});

test('buildWhatsAppUrl encodes text against Style Inn WhatsApp number', () => {
  const url = buildWhatsAppUrl('Hello Style Inn & Team');
  assert.equal(
    url,
    `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent('Hello Style Inn & Team')}`
  );

  const emptyUrl = buildWhatsAppUrl('   ');
  assert.equal(emptyUrl, `https://wa.me/${CONTACT_INFO.whatsappNumber}`);
});

test('formatQuickAssistantMessage formats non-empty message and rejects blank input', () => {
  assert.equal(formatQuickAssistantMessage('   '), '');
  const formatted = formatQuickAssistantMessage('Need a Shopify store redesign');
  assert.match(formatted, /Assalam-o-Alaikum Style Inn/);
  assert.match(formatted, /Need a Shopify store redesign/);
});

test('filterServicesByTab returns exact counts for all 5 requested tabs', () => {
  assert.equal(SERVICES.length, 19);
  assert.equal(filterServicesByTab('All').length, 19);
  assert.equal(filterServicesByTab('Web & E-Commerce').length, 4);
  assert.equal(filterServicesByTab('Software & Web Apps').length, 5);
  assert.equal(filterServicesByTab('Creative & Media').length, 7);
  assert.equal(filterServicesByTab('Growth & Language').length, 3);
});

test('filterPortfolioByCategory and toggleSelectedService work deterministically', () => {
  const allProjects = filterPortfolioByCategory('All');
  assert.equal(allProjects.length, 6);

  const ecomProjects = filterPortfolioByCategory('E-Commerce');
  assert.equal(ecomProjects.length, 1);
  assert.equal(ecomProjects[0].category, 'E-Commerce');

  const added = toggleSelectedService([], 'Custom ERP Systems');
  assert.deepEqual(added, ['Custom ERP Systems']);
  const removed = toggleSelectedService(added, 'Custom ERP Systems');
  assert.deepEqual(removed, []);
});
