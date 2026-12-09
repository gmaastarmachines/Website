import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WHY_CHOOSE_FEATURES,
  WHY_CHOOSE_SECTION_COPY,
  resolveWhyChooseCardShape,
  resolveWhyChooseGridColumns,
} from './whyChoose';

test('WHY_CHOOSE_SECTION_COPY matches required eyebrow, heading, and subtitle', () => {
  assert.equal(WHY_CHOOSE_SECTION_COPY.eyebrow, 'WHY GMAASTAR');
  assert.equal(WHY_CHOOSE_SECTION_COPY.heading, 'Why Choose Gmaastar?');
  assert.equal(
    WHY_CHOOSE_SECTION_COPY.subtitle,
    'Engineering, technology and industrial solutions for balancing applications.',
  );
});

test('WHY_CHOOSE_FEATURES defines all six company-focused numbered cards', () => {
  assert.equal(WHY_CHOOSE_FEATURES.length, 6);
  assert.deepEqual(
    WHY_CHOOSE_FEATURES.map(({index, title}) => ({index, title})),
    [
      {index: '01', title: 'Engineering & Manufacturing Approach'},
      {index: '02', title: 'Technology & Innovation'},
      {index: '03', title: 'Industrial Applications'},
      {index: '04', title: 'Company Vision & Mission'},
      {index: '05', title: 'Manufacturing Capabilities'},
      {index: '06', title: 'Customer Requirements'},
    ],
  );
  for (const card of WHY_CHOOSE_FEATURES) {
    assert.ok(card.description.length > 20);
  }
});

test('resolveWhyChooseGridColumns maps viewports to 3, 2, and 1 columns', () => {
  assert.equal(resolveWhyChooseGridColumns(1440), 3);
  assert.equal(resolveWhyChooseGridColumns(1024), 3);
  assert.equal(resolveWhyChooseGridColumns(768), 2);
  assert.equal(resolveWhyChooseGridColumns(390), 1);
});

test('resolveWhyChooseCardShape alternates opposite corner shapes cleanly across desktop, tablet, and mobile', () => {
  // Desktop 3-column: Row 1 (01-03) cut-top, Row 2 (04-06) cut-bottom
  assert.deepEqual(
    [0, 1, 2, 3, 4, 5].map((i) => resolveWhyChooseCardShape(i, 3)),
    ['cut-top', 'cut-top', 'cut-top', 'cut-bottom', 'cut-bottom', 'cut-bottom'],
  );

  // Tablet 2-column: Row 1 (01-02) cut-top, Row 2 (03-04) cut-bottom, Row 3 (05-06) cut-top
  assert.deepEqual(
    [0, 1, 2, 3, 4, 5].map((i) => resolveWhyChooseCardShape(i, 2)),
    ['cut-top', 'cut-top', 'cut-bottom', 'cut-bottom', 'cut-top', 'cut-top'],
  );

  // Mobile 1-column: Alternating card by card
  assert.deepEqual(
    [0, 1, 2, 3, 4, 5].map((i) => resolveWhyChooseCardShape(i, 1)),
    ['cut-top', 'cut-bottom', 'cut-top', 'cut-bottom', 'cut-top', 'cut-bottom'],
  );
});
