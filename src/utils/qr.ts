/**
 * QR code generation utilities for WiFi sharing
 * Generates standard WiFi QR string format
 */

export type WifiEncryption = 'WPA' | 'WPA2' | 'WEP' | 'nopass';

/**
 * Generate a WiFi QR string in standard format
 * Format: WIFI:S:<SSID>;T:<encryption>;P:<password>;;
 * 
 * @param ssid - Network SSID
 * @param password - Network password
 * @param encryption - Encryption type (default: WPA)
 * @returns Formatted WiFi QR string
 */
export const makeWifiQrString = (
  ssid: string,
  password: string,
  encryption: WifiEncryption = 'WPA'
): string => {
  // Escape special characters in SSID and password
  const escapedSsid = escapeQrString(ssid);
  const escapedPassword = escapeQrString(password);

  if (encryption === 'nopass') {
    return `WIFI:S:${escapedSsid};T:${encryption};;`;
  }

  return `WIFI:S:${escapedSsid};T:${encryption};P:${escapedPassword};;`;
};

/**
 * Escape special characters for QR WiFi format
 * Special characters that need escaping: \ ; , " :
 */
const escapeQrString = (str: string): string => {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/"/g, '\\"')
    .replace(/:/g, '\\:');
};

/**
 * Validate WiFi credentials
 */
export const validateWifiCredentials = (
  ssid: string,
  password: string
): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!ssid || ssid.trim().length === 0) {
    errors.push('SSID cannot be empty');
  }

  if (ssid.length > 32) {
    errors.push('SSID must be 32 characters or less');
  }

  if (!password || password.length < 8) {
    errors.push('Password must be at least 8 characters');
  }

  if (password.length > 63) {
    errors.push('Password must be 63 characters or less');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Parse a WiFi QR string back into components
 * Useful for testing and validation
 */
export const parseWifiQrString = (
  qrString: string
): { ssid: string; encryption: string; password?: string } | null => {
  const regex = /WIFI:S:(.+?);T:(.+?);(?:P:(.+?))?;;/;
  const match = qrString.match(regex);

  if (!match) {
    return null;
  }

  return {
    ssid: unescapeQrString(match[1]),
    encryption: match[2],
    password: match[3] ? unescapeQrString(match[3]) : undefined,
  };
};

/**
 * Unescape QR string
 */
const unescapeQrString = (str: string): string => {
  return str
    .replace(/\\:/g, ':')
    .replace(/\\"/g, '"')
    .replace(/\\,/g, ',')
    .replace(/\\;/g, ';')
    .replace(/\\\\/g, '\\');
};
