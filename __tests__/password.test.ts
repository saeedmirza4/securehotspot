/**
 * Unit tests for password generation utility
 */

import { generatePassword, validatePassword } from '../src/utils/password';

describe('password utility', () => {
  describe('generatePassword', () => {
    it('should generate a password of the specified length', () => {
      const password = generatePassword(12);
      expect(password).toHaveLength(12);
    });

    it('should generate a password with default length of 12', () => {
      const password = generatePassword();
      expect(password).toHaveLength(12);
    });

    it('should throw error for passwords shorter than 8 characters', () => {
      expect(() => generatePassword(7)).toThrow(
        'Password length must be at least 8 characters'
      );
    });

    it('should contain at least one lowercase letter', () => {
      const password = generatePassword(12);
      expect(password).toMatch(/[a-z]/);
    });

    it('should contain at least one uppercase letter', () => {
      const password = generatePassword(12);
      expect(password).toMatch(/[A-Z]/);
    });

    it('should contain at least one digit', () => {
      const password = generatePassword(12);
      expect(password).toMatch(/[0-9]/);
    });

    it('should contain at least one special character', () => {
      const password = generatePassword(12);
      expect(password).toMatch(/[!@#$%^&*]/);
    });

    it('should generate different passwords on subsequent calls', () => {
      const password1 = generatePassword(12);
      const password2 = generatePassword(12);
      expect(password1).not.toBe(password2);
    });

    it('should generate valid passwords for various lengths', () => {
      const lengths = [8, 10, 12, 16, 20, 32];
      lengths.forEach((length) => {
        const password = generatePassword(length);
        expect(password).toHaveLength(length);
        const validation = validatePassword(password);
        expect(validation.valid).toBe(true);
      });
    });
  });

  describe('validatePassword', () => {
    it('should validate a strong password', () => {
      const result = validatePassword('Abc123!@def');
      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should reject passwords shorter than 8 characters', () => {
      const result = validatePassword('Abc12!');
      expect(result.valid).toBe(false);
      expect(result.errors).toContain(
        'Password must be at least 8 characters long'
      );
    });

    it('should reject passwords without lowercase letters', () => {
      const result = validatePassword('ABC123!@');
      expect(result.valid).toBe(false);
      expect(result.errors).toContain(
        'Password must contain at least one lowercase letter'
      );
    });

    it('should reject passwords without uppercase letters', () => {
      const result = validatePassword('abc123!@');
      expect(result.valid).toBe(false);
      expect(result.errors).toContain(
        'Password must contain at least one uppercase letter'
      );
    });

    it('should reject passwords without digits', () => {
      const result = validatePassword('Abcdefg!@');
      expect(result.valid).toBe(false);
      expect(result.errors).toContain(
        'Password must contain at least one digit'
      );
    });

    it('should reject passwords without special characters', () => {
      const result = validatePassword('Abc12345');
      expect(result.valid).toBe(false);
      expect(result.errors).toContain(
        'Password must contain at least one special character'
      );
    });

    it('should return multiple errors for weak passwords', () => {
      const result = validatePassword('abc');
      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(1);
    });
  });
});
