import { describe, it, expect } from 'vitest';
import { getStatusColor } from '../code/lab2.js';
import type { Status } from '../code/lab2';

describe('getStatusColor', () => {
  it('should return green for active status', () => {
    expect(getStatusColor('active')).toBe('green');
  });

  it('should return gray for inactive status', () => {
    expect(getStatusColor('inactive')).toBe('gray');
  });

  it('should return blue for new status', () => {
    expect(getStatusColor('new')).toBe('blue');
  });

  it('should handle all status types', () => {
    const statuses: Status[] = ['active', 'inactive', 'new'];
    const expectedColors = ['green', 'gray', 'blue'];
    
    statuses.forEach((status, index) => {
      expect(getStatusColor(status)).toBe(expectedColors[index]);
    });
  });

  it('should return string type', () => {
    const result = getStatusColor('active');
    expect(typeof result).toBe('string');
  });

  it('should not accept invalid status types (compile-time check)', () => {
    // @ts-expect-error
    const invalidCall = () => getStatusColor('blocked');
    expect(true).toBe(true);
  });
});