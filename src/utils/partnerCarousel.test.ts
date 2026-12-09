import test from 'node:test';
import assert from 'node:assert/strict';
import {INDUSTRY_PARTNERS} from '../data/partners';
import {
  computeScrollTimeScale,
  computeTrackRepeatCount,
  resolveCardStridePx,
} from './partnerCarousel';

test('resolveCardStridePx returns responsive strides for mobile, tablet, and desktop', () => {
  assert.deepEqual(resolveCardStridePx(390), {cardWidthPx: 268, gapPx: 14});
  assert.deepEqual(resolveCardStridePx(768), {cardWidthPx: 296, gapPx: 16});
  assert.deepEqual(resolveCardStridePx(1440), {cardWidthPx: 320, gapPx: 16});
});

test('computeTrackRepeatCount guarantees each marquee half exceeds viewport width', () => {
  const desktopRepeats = computeTrackRepeatCount(3, 320, 16, 1600);
  assert.equal(desktopRepeats, 2);
  assert.ok(desktopRepeats * 3 * (320 + 16) >= 1600);

  const mobileRepeats = computeTrackRepeatCount(3, 268, 14, 1600);
  assert.equal(mobileRepeats, 2);
  assert.ok(mobileRepeats * 3 * (268 + 14) >= 1600);
});

test('computeScrollTimeScale smoothly scales velocity and clamps safely within bounds', () => {
  assert.equal(computeScrollTimeScale(0), 1);
  assert.equal(computeScrollTimeScale(450), 1.5);
  assert.equal(computeScrollTimeScale(-900), 2);
  assert.equal(computeScrollTimeScale(5000), 2.6);
  assert.equal(computeScrollTimeScale(Number.NaN), 1);
});

test('INDUSTRY_PARTNERS contains the three verified partners with exact names, locations, and Google Maps links', () => {
  assert.deepEqual(
    INDUSTRY_PARTNERS.map(({name, location, mapsUrl}) => ({name, location, mapsUrl})),
    [
      {
        name: 'Pelican Rotoflex Pvt. Ltd.',
        location: 'Rajkot, Gujarat',
        mapsUrl: 'https://maps.app.goo.gl/mNg4rBMvy7FQ5JBn6',
      },
      {
        name: 'Gayatri Rub Tech',
        location: 'Ahmedabad, Gujarat',
        mapsUrl: 'https://maps.app.goo.gl/tizfvP8235e9R4Uc9',
      },
      {
        name: 'Jaydeep Machinery Pvt. Ltd.',
        location: 'Junagadh, Gujarat',
        mapsUrl: 'https://maps.app.goo.gl/GzQUt4rSvWq5sZEb8',
      },
    ],
  );
});
