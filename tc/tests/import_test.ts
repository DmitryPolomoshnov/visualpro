import { describe, it, expect } from 'vitest';
import * as lab2 from '../code/lab2.js';

describe('Import test', () => {
  it('should import functions', () => {
    console.log('Imported functions:', Object.keys(lab2));
    expect(lab2.createUser).toBeDefined();
    expect(lab2.createBook).toBeDefined();
    expect(lab2.calculateArea).toBeDefined();
    expect(lab2.getStatusColor).toBeDefined();
    expect(lab2.capitalizeFirstLetter).toBeDefined();
    expect(lab2.reverseString).toBeDefined();
    expect(lab2.removeVowels).toBeDefined();
    expect(lab2.getFirstElement).toBeDefined();
    expect(lab2.findById).toBeDefined();
  });
});