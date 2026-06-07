import { describe, test, expect } from 'vitest';
import { sum } from './calculator';
import { subtract } from './calculator';
import { multiply } from './calculator';
import { divide } from './calculator';

describe('calculator', () => {
    test('sum should return the result of adding two numbers', () => {
        // Given
        const number1 = 2;
        const number2 = 3;

        // When
        const result = sum(number1, number2);

        // Then
        expect(result).toBe(5);
    });
});

describe ('calculator', () => {
    test ('subtract should return the result of substracting two numbers', () => {
        const number1 = 5;
        const number2 = 3;

        const result = subtract(number1, number2);

        expect(result).toBe(2);
    });
});

describe ('calculator', () => {
    test ('multoply should return the result of multipliying two numbers', () => {

        const number1 = 6;
        const number2 = 7;

        const result = multiply(number1, number2)

        expect(result).toBe(42);
    });
});

describe ('calculator', () => {
    test ('divide should return the result of dividing two numbers', () => {
        const number1 = 42;
        const number2 = 7;

        const result = divide(number1, number2);

        expect(result).toBe(6);

    });
});