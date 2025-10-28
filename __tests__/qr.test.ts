/**
 * Unit tests for QR utility
 */

import {
  makeWifiQrString,
  parseWifiQrString,
  validateWifiCredentials,
} from '../src/utils/qr';

describe('qr utility', () => {
  describe('makeWifiQrString', () => {
    it('should generate correct WiFi QR string with WPA encryption', () => {
      const qrString = makeWifiQrString('MyNetwork', 'Password123!');
      expect(qrString).toBe('WIFI:S:MyNetwork;T:WPA;P:Password123!;;');
    });

    it('should generate correct WiFi QR string with WPA2 encryption', () => {
      const qrString = makeWifiQrString('MyNetwork', 'Password123!', 'WPA2');
      expect(qrString).toBe('WIFI:S:MyNetwork;T:WPA2;P:Password123!;;');
    });

    it('should generate correct WiFi QR string for open network', () => {
      const qrString = makeWifiQrString('OpenNetwork', '', 'nopass');
      expect(qrString).toBe('WIFI:S:OpenNetwork;T:nopass;;');
    });

    it('should escape special characters in SSID', () => {
      const qrString = makeWifiQrString('My;Network', 'Password123!');
      expect(qrString).toBe('WIFI:S:My\\;Network;T:WPA;P:Password123!;;');
    });

    it('should escape special characters in password', () => {
      const qrString = makeWifiQrString('MyNetwork', 'Pass;word:123!');
      expect(qrString).toBe('WIFI:S:MyNetwork;T:WPA;P:Pass\\;word\\:123!;;');
    });

    it('should escape backslashes', () => {
      const qrString = makeWifiQrString('MyNetwork', 'Pass\\word');
      expect(qrString).toBe('WIFI:S:MyNetwork;T:WPA;P:Pass\\\\word;;');
    });

    it('should handle complex SSIDs with multiple special characters', () => {
      const qrString = makeWifiQrString('Test;Net:work,2', 'Pass123!');
      expect(qrString).toBe(
        'WIFI:S:Test\\;Net\\:work\\,2;T:WPA;P:Pass123!;;'
      );
    });
  });

  describe('parseWifiQrString', () => {
    it('should parse a valid WiFi QR string', () => {
      const result = parseWifiQrString('WIFI:S:MyNetwork;T:WPA;P:Password123!;;');
      expect(result).toEqual({
        ssid: 'MyNetwork',
        encryption: 'WPA',
        password: 'Password123!',
      });
    });

    it('should parse WiFi QR string without password', () => {
      const result = parseWifiQrString('WIFI:S:OpenNetwork;T:nopass;;');
      expect(result).toEqual({
        ssid: 'OpenNetwork',
        encryption: 'nopass',
        password: undefined,
      });
    });

    it('should unescape special characters', () => {
      const result = parseWifiQrString(
        'WIFI:S:My\\;Network;T:WPA;P:Pass\\;word\\:123!;;'
      );
      expect(result).toEqual({
        ssid: 'My;Network',
        encryption: 'WPA',
        password: 'Pass;word:123!',
      });
    });

    it('should return null for invalid QR string', () => {
      const result = parseWifiQrString('INVALID:FORMAT');
      expect(result).toBeNull();
    });

    it('should handle escaped backslashes', () => {
      const result = parseWifiQrString('WIFI:S:MyNetwork;T:WPA;P:Pass\\\\word;;');
      expect(result).toEqual({
        ssid: 'MyNetwork',
        encryption: 'WPA',
        password: 'Pass\\word',
      });
    });
  });

  describe('validateWifiCredentials', () => {
    it('should validate correct credentials', () => {
      const result = validateWifiCredentials('MyNetwork', 'Password123!');
      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should reject empty SSID', () => {
      const result = validateWifiCredentials('', 'Password123!');
      expect(result.valid).toBe(false);
      expect(result.errors).toContain('SSID cannot be empty');
    });

    it('should reject SSID longer than 32 characters', () => {
      const longSsid = 'a'.repeat(33);
      const result = validateWifiCredentials(longSsid, 'Password123!');
      expect(result.valid).toBe(false);
      expect(result.errors).toContain('SSID must be 32 characters or less');
    });

    it('should reject password shorter than 8 characters', () => {
      const result = validateWifiCredentials('MyNetwork', 'Pass1!');
      expect(result.valid).toBe(false);
      expect(result.errors).toContain('Password must be at least 8 characters');
    });

    it('should reject password longer than 63 characters', () => {
      const longPassword = 'a'.repeat(64);
      const result = validateWifiCredentials('MyNetwork', longPassword);
      expect(result.valid).toBe(false);
      expect(result.errors).toContain('Password must be 63 characters or less');
    });

    it('should accept SSID exactly 32 characters', () => {
      const ssid = 'a'.repeat(32);
      const result = validateWifiCredentials(ssid, 'Password123!');
      expect(result.valid).toBe(true);
    });

    it('should accept password exactly 63 characters', () => {
      const password = 'a'.repeat(63);
      const result = validateWifiCredentials('MyNetwork', password);
      expect(result.valid).toBe(true);
    });
  });

  describe('roundtrip QR string generation and parsing', () => {
    it('should correctly roundtrip a QR string', () => {
      const ssid = 'TestNetwork';
      const password = 'SecurePass123!';
      const qrString = makeWifiQrString(ssid, password, 'WPA');
      const parsed = parseWifiQrString(qrString);

      expect(parsed).not.toBeNull();
      expect(parsed!.ssid).toBe(ssid);
      expect(parsed!.password).toBe(password);
      expect(parsed!.encryption).toBe('WPA');
    });

    it('should correctly roundtrip with special characters', () => {
      const ssid = 'Test;Net:work,2';
      const password = 'Pass;word\\123!';
      const qrString = makeWifiQrString(ssid, password, 'WPA2');
      const parsed = parseWifiQrString(qrString);

      expect(parsed).not.toBeNull();
      expect(parsed!.ssid).toBe(ssid);
      expect(parsed!.password).toBe(password);
      expect(parsed!.encryption).toBe('WPA2');
    });
  });
});
