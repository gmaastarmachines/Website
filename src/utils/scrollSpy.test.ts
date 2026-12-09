import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NAV_SECTIONS,
  computeSectionScrollTarget,
  resolveActiveNavSection,
  type SectionGeometry,
} from './scrollSpy';

const SAMPLE_SECTIONS: SectionGeometry[] = [
  {id: 'about', top: 820, height: 640},
  {id: 'products', top: 1460, height: 1100},
  {id: 'control-panels', top: 2560, height: 760},
  {id: 'why-choose-us', top: 3320, height: 520},
  {id: 'contact', top: 3840, height: 1150},
];

const VIEWPORT_HEIGHT = 900;
const DOCUMENT_HEIGHT = 5300;
const HEADER_OFFSET = 64;

test('NAV_SECTIONS defines all 5 desktop navigation items in order', () => {
  assert.deepEqual(
    NAV_SECTIONS.map((s) => s.id),
    ['about', 'products', 'control-panels', 'why-choose-us', 'contact'],
  );
  assert.deepEqual(
    NAV_SECTIONS.map((s) => s.label),
    ['About', 'Products', 'Control Panels', 'Why Choose Us', 'Contact'],
  );
});

test('resolveActiveNavSection returns null at hero top and highlights each section scrolling down and up', () => {
  // At very top (Hero visible above About)
  assert.equal(
    resolveActiveNavSection(SAMPLE_SECTIONS, 0, VIEWPORT_HEIGHT, DOCUMENT_HEIGHT, HEADER_OFFSET),
    null,
  );

  // Scrolling down through all 5 sections
  assert.equal(
    resolveActiveNavSection(SAMPLE_SECTIONS, 700, VIEWPORT_HEIGHT, DOCUMENT_HEIGHT, HEADER_OFFSET),
    'about',
  );
  assert.equal(
    resolveActiveNavSection(SAMPLE_SECTIONS, 1400, VIEWPORT_HEIGHT, DOCUMENT_HEIGHT, HEADER_OFFSET),
    'products',
  );
  assert.equal(
    resolveActiveNavSection(SAMPLE_SECTIONS, 2500, VIEWPORT_HEIGHT, DOCUMENT_HEIGHT, HEADER_OFFSET),
    'control-panels',
  );
  assert.equal(
    resolveActiveNavSection(SAMPLE_SECTIONS, 3260, VIEWPORT_HEIGHT, DOCUMENT_HEIGHT, HEADER_OFFSET),
    'why-choose-us',
  );
  assert.equal(
    resolveActiveNavSection(SAMPLE_SECTIONS, 3780, VIEWPORT_HEIGHT, DOCUMENT_HEIGHT, HEADER_OFFSET),
    'contact',
  );

  // Scrolling back up through sections
  assert.equal(
    resolveActiveNavSection(SAMPLE_SECTIONS, 3200, VIEWPORT_HEIGHT, DOCUMENT_HEIGHT, HEADER_OFFSET),
    'why-choose-us',
  );
  assert.equal(
    resolveActiveNavSection(SAMPLE_SECTIONS, 2400, VIEWPORT_HEIGHT, DOCUMENT_HEIGHT, HEADER_OFFSET),
    'control-panels',
  );
  assert.equal(
    resolveActiveNavSection(SAMPLE_SECTIONS, 1300, VIEWPORT_HEIGHT, DOCUMENT_HEIGHT, HEADER_OFFSET),
    'products',
  );
  assert.equal(
    resolveActiveNavSection(SAMPLE_SECTIONS, 650, VIEWPORT_HEIGHT, DOCUMENT_HEIGHT, HEADER_OFFSET),
    'about',
  );
  assert.equal(
    resolveActiveNavSection(SAMPLE_SECTIONS, 100, VIEWPORT_HEIGHT, DOCUMENT_HEIGHT, HEADER_OFFSET),
    null,
  );
});

test('resolveActiveNavSection activates last section near page bottom', () => {
  assert.equal(
    resolveActiveNavSection(SAMPLE_SECTIONS, 4390, VIEWPORT_HEIGHT, DOCUMENT_HEIGHT, HEADER_OFFSET),
    'contact',
  );
});

test('computeSectionScrollTarget accounts for sticky header height and clamps at 0', () => {
  assert.equal(computeSectionScrollTarget(820, 64), 752);
  assert.equal(computeSectionScrollTarget(40, 64), 0);
  assert.equal(computeSectionScrollTarget(1460, 64, 0), 1396);
});
