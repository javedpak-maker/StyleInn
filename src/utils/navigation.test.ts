import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildHomeHash,
  buildServicesHash,
  parseRouteFromHash,
} from './navigation';

test('parseRouteFromHash defaults empty and top hashes to home', () => {
  assert.deepEqual(parseRouteFromHash(''), {
    page: 'home',
    serviceTab: 'All',
    sectionId: null,
  });
  assert.deepEqual(parseRouteFromHash('#top'), {
    page: 'home',
    serviceTab: 'All',
    sectionId: null,
  });
});

test('parseRouteFromHash resolves dedicated services page and tab slugs', () => {
  assert.deepEqual(parseRouteFromHash('#/services'), {
    page: 'services',
    serviceTab: 'All',
    sectionId: null,
  });
  assert.deepEqual(parseRouteFromHash('#/services?tab=software-apps'), {
    page: 'services',
    serviceTab: 'Software & Web Apps',
    sectionId: null,
  });
  assert.deepEqual(parseRouteFromHash('#/services?tab=creative-media'), {
    page: 'services',
    serviceTab: 'Creative & Media',
    sectionId: null,
  });
});

test('parseRouteFromHash resolves home section anchors', () => {
  assert.deepEqual(parseRouteFromHash('#process'), {
    page: 'home',
    serviceTab: 'All',
    sectionId: 'process',
  });
  assert.deepEqual(parseRouteFromHash('#contact'), {
    page: 'home',
    serviceTab: 'All',
    sectionId: 'contact',
  });
});

test('buildServicesHash and buildHomeHash generate clean hashes', () => {
  assert.equal(buildServicesHash('All'), '#/services');
  assert.equal(buildServicesHash('Web & E-Commerce'), '#/services?tab=web-ecommerce');
  assert.equal(buildHomeHash('portfolio'), '#portfolio');
  assert.equal(buildHomeHash(), '#top');
});
