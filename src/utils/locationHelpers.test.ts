import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildGoogleMapsDirectionsUrl,
  formatDistanceMeters,
  formatDurationMillis,
  isQuotaExceededError,
} from './locationHelpers.ts';

test('buildGoogleMapsDirectionsUrl builds encoded destination and optional placeId/origin', () => {
  const url = buildGoogleMapsDirectionsUrl(
    'Karmstolsvägen 2, Enskede, Stockholm',
    'ChIJ123',
    'Stockholm Central',
    'TRANSIT'
  );
  assert.ok(url.startsWith('https://www.google.com/maps/dir/?'));
  const parsed = new URL(url);
  assert.equal(parsed.searchParams.get('api'), '1');
  assert.equal(parsed.searchParams.get('destination'), 'Karmstolsvägen 2, Enskede, Stockholm');
  assert.equal(parsed.searchParams.get('destination_place_id'), 'ChIJ123');
  assert.equal(parsed.searchParams.get('origin'), 'Stockholm Central');
  assert.equal(parsed.searchParams.get('travelmode'), 'transit');
});

test('formatDistanceMeters formats meters and kilometers in Swedish style', () => {
  assert.equal(formatDistanceMeters(450), '450 m');
  assert.equal(formatDistanceMeters(6420), '6,4 km');
  assert.equal(formatDistanceMeters(undefined), '');
});

test('formatDurationMillis formats minutes and hours cleanly', () => {
  assert.equal(formatDurationMillis(14 * 60_000), '14 min');
  assert.equal(formatDurationMillis(75 * 60_000), '1 tim 15 min');
  assert.equal(formatDurationMillis(null), '');
});

test('isQuotaExceededError detects GMP quota failures without false positives', () => {
  assert.equal(isQuotaExceededError(new Error('RESOURCE_EXHAUSTED: quota exceeded')), true);
  assert.equal(isQuotaExceededError('OVER_QUERY_LIMIT'), true);
  assert.equal(isQuotaExceededError('OverQuotaMapError'), true);
  assert.equal(isQuotaExceededError(new Error('ZERO_RESULTS')), false);
  assert.equal(isQuotaExceededError(new Error('Network error')), false);
});
