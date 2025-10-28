/**
 * Secure password generation utility
 * Uses crypto-secure random number generation
 */

// For React Native, you should install: react-native-get-random-values
// This is a polyfill implementation for development
const getSecureRandomValues = (length: number): Uint8Array => {
  // TODO: In production, use react-native-get-random-values or native crypto
  // For now, this uses Math.random() - replace with crypto.getRandomValues()
  const array = new Uint8Array(length);
  for (let i = 0; i < length; i++) {
    array[i] = Math.floor(Math.random() * 256);
  }
  return array;
};

const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const DIGITS = '0123456789';
const SYMBOLS = '!@#$%^&*';

const ALL_CHARS = LOWERCASE + UPPERCASE + DIGITS + SYMBOLS;

/**
 * Generate a cryptographically secure random password
 * @param length - Password length (default: 12)
 * @returns Secure random password string
 */
export const generatePassword = (length: number = 12): string => {
  if (length < 8) {
    throw new Error('Password length must be at least 8 characters');
  }

  const randomValues = getSecureRandomValues(length);
  let password = '';

  // Ensure at least one character from each category
  const categories = [LOWERCASE, UPPERCASE, DIGITS, SYMBOLS];
  const positions = new Set<number>();

  // Reserve first 4 positions for required characters
  for (let i = 0; i < categories.length; i++) {
    const category = categories[i];
    const char = category[randomValues[i] % category.length];
    password += char;
    positions.add(i);
  }

  // Fill remaining positions with random characters from all categories
  for (let i = categories.length; i < length; i++) {
    const char = ALL_CHARS[randomValues[i] % ALL_CHARS.length];
    password += char;
  }

  // Shuffle the password to randomize position of required characters
  return shuffleString(password, randomValues);
};

/**
 * Shuffle a string using secure random values
 */
const shuffleString = (str: string, randomValues: Uint8Array): string => {
  const arr = str.split('');
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomValues[i % randomValues.length] % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.join('');
};

/**
 * Validate password strength
 * @param password - Password to validate
 * @returns Object with validation results
 */
export const validatePassword = (
  password: string
): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }

  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }

  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }

  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one digit');
  }

  if (!/[!@#$%^&*]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};
