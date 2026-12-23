import { distanceM } from '../src/utils/locationUtils';

describe('distanceM', () => {
  test('returns 0 for the same coordinates', () => {
    expect(distanceM(8.5863, 124.7698, 8.5863, 124.7698)).toBe(0);
  });

  test('returns a positive distance for different coordinates', () => {
    expect(distanceM(8.5863, 124.7698, 8.5873, 124.7698)).toBeGreaterThan(0);
  });

  test('returns approximately 111 meters for 0.001 degree latitude', () => {
    expect(distanceM(0, 0, 0.001, 0)).toBeCloseTo(111.2, 0);
  });

  test('returns the same distance when coordinates are reversed', () => {
    const forward = distanceM(8.5863, 124.7698, 8.5873, 124.7698);
    const reverse = distanceM(8.5873, 124.7698, 8.5863, 124.7698);

    expect(reverse).toBeCloseTo(forward, 5);
  });
});


describe('distanceM additional checks', () => {
  test('returns a positive distance for nearby coordinates', () => {
    expect(distanceM(8.5863, 124.7698, 8.5864, 124.7698)).toBeGreaterThan(0);
  });

  test('returns the same distance for identical coordinates twice', () => {
    const first = distanceM(8.5863, 124.7698, 8.5863, 124.7698);
    const second = distanceM(8.5863, 124.7698, 8.5863, 124.7698);

    expect(first).toBe(second);
  });

  test('returns a larger distance for a farther latitude point', () => {
    const near = distanceM(8.5863, 124.7698, 8.5864, 124.7698);
    const far = distanceM(8.5863, 124.7698, 8.5873, 124.7698);

    expect(far).toBeGreaterThan(near);
  });

  test('returns a positive distance when longitude changes', () => {
    expect(distanceM(8.5863, 124.7698, 8.5863, 124.7708)).toBeGreaterThan(0);
  });
});
