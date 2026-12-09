import { describe, expect, it } from 'vitest';
import { categories, getSummary, isComplete } from './pencil-tests';
describe('Pencil testing journey', () => {
  it('includes all 21 tests before the final summary in the requested order', () => {
    expect(categories.map(category => category.title)).toEqual(['Visual Inspection', 'Dimensions', 'Weight', 'Material', 'Paint Quality', 'Graphite Quality', 'Sharpening', 'Writing Performance', 'Eraser Performance', 'Durability', 'Drop Test', 'Stress Test', 'Boundary Testing', 'Negative Testing', 'Packaging', 'Transportation', 'Environmental Testing', 'Safety', 'User Experience', 'Reliability', 'Exploratory Testing']);
  });
  it('requires every check to be evaluated but permits a failed test', () => {
    expect(isComplete(['pass', undefined, 'pass'], 3)).toBe(false);
    expect(isComplete(['pass', 'fail', 'pass'], 3)).toBe(true);
    expect(isComplete([], 3)).toBe(false);
  });
  it('counts pass and fail states independently', () => {
    expect(getSummary({ 0: ['pass', 'fail', 'pass'], 1: ['fail', undefined, 'pass'] })).toEqual({ passed: 3, failed: 2 });
  });
});
