import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getActiveSocialLinks,
  getCategoryBySlug,
  getEnquiryProductOptions,
  getProductsByCategory,
} from './catalogHelpers';
import {COMPANY_PROFILE} from '../data/company';
import {type ProductModel} from '../data/catalog';

test('getCategoryBySlug returns matching verified category or undefined', () => {
  const dynamicCat = getCategoryBySlug('dynamic-balancing-machines');
  assert.ok(dynamicCat);
  assert.equal(dynamicCat.name, 'Dynamic Balancing Machines');
  assert.equal(getCategoryBySlug('non-existent'), undefined);
});

test('getProductsByCategory isolates products strictly by category', () => {
  const sampleProducts: ProductModel[] = [
    {
      id: 'prod-1',
      categoryId: 'dynamic-balancing-machines',
      name: 'Model A',
      description: 'Verified test model',
      photos: [],
      videos: [],
      specifications: [],
      features: [],
      applications: [],
    },
    {
      id: 'prod-2',
      categoryId: 'vertical-balancing-machines',
      name: 'Model B',
      description: 'Verified test model',
      photos: [],
      videos: [],
      specifications: [],
      features: [],
      applications: [],
    },
  ];

  const dynamicOnly = getProductsByCategory('dynamic-balancing-machines', sampleProducts);
  assert.equal(dynamicOnly.length, 1);
  assert.equal(dynamicOnly[0].id, 'prod-1');
});

test('getActiveSocialLinks includes only configured official URLs', () => {
  const active = getActiveSocialLinks(COMPANY_PROFILE.socialProfiles);
  assert.equal(active.length, 1);
  assert.equal(active[0].id, 'instagram');
  assert.equal(active[0].url, 'https://www.instagram.com/gmaastar/');
});

test('getEnquiryProductOptions lists all 4 verified categories plus General Manufacturing Enquiry', () => {
  const options = getEnquiryProductOptions();
  assert.equal(options.length, 5);
  assert.ok(options.includes('Dynamic Balancing Machines'));
  assert.ok(options.includes('Vertical Balancing Machines'));
  assert.ok(options.includes('Special-Purpose Balancing Machines'));
  assert.ok(options.includes('Touchscreen Encoder Technology Control Panels'));
  assert.ok(options.includes('General Manufacturing Enquiry'));
});
