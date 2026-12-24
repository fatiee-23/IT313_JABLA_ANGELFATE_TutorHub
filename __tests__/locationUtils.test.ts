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

describe('Check-in distance rule (200 meters)', () => {
  const canCheckIn = (distance: number) => distance <= 200;

  test('allows check-in when nearby at 100 meters', () => {
    expect(canCheckIn(100)).toBe(true);
  });

  test('blocks check-in when far at 300 meters', () => {
    expect(canCheckIn(300)).toBe(false);
  });

  test('allows check-in exactly at 200 meters', () => {
    expect(canCheckIn(200)).toBe(true);
  });
});
describe('Simulated GPS check-in scenarios', () => {
  const sessionLat = 8.5863;
  const sessionLng = 124.7698;

  test('nearby simulated GPS location is within 200 meters', () => {
    const distance = distanceM(
      sessionLat,
      sessionLng,
      sessionLat + 0.0005,
      sessionLng,
    );

    expect(distance).toBeLessThanOrEqual(200);
  });

  test('far simulated GPS location is beyond 200 meters', () => {
    const distance = distanceM(
      sessionLat,
      sessionLng,
      sessionLat + 0.003,
      sessionLng,
    );

    expect(distance).toBeGreaterThan(200);
  });
});