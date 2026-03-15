import { describe, it, expect } from 'vitest';
import { getFirstElement } from '../code/lab2.js';

describe('getFirstElement', () => {
  it('should return first element of number array', () => {
    expect(getFirstElement([10, 20, 30])).toBe(10);
    expect(getFirstElement([5])).toBe(5);
  });

  it('should return first element of string array', () => {
    expect(getFirstElement(['яблоко', 'банан', 'апельсин'])).toBe('яблоко');
    expect(getFirstElement(['hello'])).toBe('hello');
  });

  it('should return first element of boolean array', () => {
    expect(getFirstElement([true, false, true])).toBe(true);
    expect(getFirstElement([false])).toBe(false);
  });

  it('should return first element of object array', () => {
    const objArray = [{ name: 'Анна' }, { name: 'Мария' }, { name: 'Елена' }];
    expect(getFirstElement(objArray)).toEqual({ name: 'Анна' });
  });

  it('should return first element of mixed type array', () => {
    const mixed = [100, 'текст', false, { value: 42 }];
    expect(getFirstElement(mixed)).toBe(100);
  });

  it('should return undefined for empty array', () => {
    expect(getFirstElement([])).toBeUndefined();
  });

  it('should work with arrays from examples', () => {
    const numberArray = [10, 20, 30, 40, 50];
    const stringArray = ["яблоко", "банан", "апельсин", "груша"];
    const booleanArray = [true, false, true, false];
    const objectArray = [{ name: "Анна" }, { name: "Мария" }, { name: "Елена" }];
    const mixedArray = [100, "текст", false, { value: 42 }];

    expect(getFirstElement(numberArray)).toBe(10);
    expect(getFirstElement(stringArray)).toBe("яблоко");
    expect(getFirstElement(booleanArray)).toBe(true);
    expect(getFirstElement(objectArray)).toEqual({ name: "Анна" });
    expect(getFirstElement(mixedArray)).toBe(100);
  });

  it('should preserve type information', () => {
    const numArray: number[] = [10, 20, 30];
    const first = getFirstElement(numArray);
    expect(typeof first).toBe('number');
    
    const strArray: string[] = ['яблоко', 'банан'];
    const firstStr = getFirstElement(strArray);
    expect(typeof firstStr).toBe('string');
  });
});