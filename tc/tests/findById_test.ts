import { describe, it, expect } from 'vitest';
import { findById } from '../code/lab2.js';
import type { HasId, Product, Department } from '../code/lab2';

describe('findById', () => {
  const products: Product[] = [
    { id: 101, name: "Смартфон", price: 45000, inStock: true },
    { id: 102, name: "Планшет", price: 32000, inStock: true },
    { id: 103, name: "Наушники", price: 5500, inStock: false },
    { id: 104, name: "Чехол", price: 1200, inStock: true }
  ];

  const departments: Department[] = [
    { id: 201, name: "Разработка", floor: 4, employees: 25 },
    { id: 202, name: "Маркетинг", floor: 3, employees: 12 },
    { id: 203, name: "Продажи", floor: 2, employees: 18 }
  ];

  it('should find product by existing id', () => {
    const result = findById(products, 102);
    expect(result).toEqual({ id: 102, name: "Планшет", price: 32000, inStock: true });
  });

  it('should find department by existing id', () => {
    const result = findById(departments, 202);
    expect(result).toEqual({ id: 202, name: "Маркетинг", floor: 3, employees: 12 });
  });

  it('should return undefined for non-existent id', () => {
    const result = findById(products, 999);
    expect(result).toBeUndefined();
  });

  it('should handle empty array', () => {
    const result = findById([], 1);
    expect(result).toBeUndefined();
  });

  it('should find item at beginning of array', () => {
    const result = findById(products, 101);
    expect(result?.id).toBe(101);
    expect(result?.name).toBe("Смартфон");
  });

  it('should find item at end of array', () => {
    const result = findById(products, 104);
    expect(result?.id).toBe(104);
    expect(result?.name).toBe("Чехол");
  });

  it('should work with custom objects implementing HasId', () => {
    const customItems = [
      { id: 1, data: 'test1' },
      { id: 2, data: 'test2' }
    ];
    
    const result = findById(customItems, 2);
    expect(result).toEqual({ id: 2, data: 'test2' });
  });

  it('should match examples from lab1', () => {
    const foundProduct = findById(products, 103);
    const foundDepartment = findById(departments, 202);
    const notFoundItem = findById(products, 999);

    expect(foundProduct).toEqual({ id: 103, name: "Наушники", price: 5500, inStock: false });
    expect(foundDepartment).toEqual({ id: 202, name: "Маркетинг", floor: 3, employees: 12 });
    expect(notFoundItem).toBeUndefined();
  });
});