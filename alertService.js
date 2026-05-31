/**
 * Phase 3: Implementation — QR Code Service
 * MVC Layer: Service
 * Generates QR codes containing verification URLs for approved exit passes
 */

const QRCode = require('qrcode');

const QRService = {

  /**
   * Generate a QR code as a base64 data URL
   * The QR encodes a guard-verification URL with the unique token
   * 
   * @param {string} token - Unique token from the exit request
   * @param {number} requestId - The exit request ID
   * @returns {Promise<string>} - Base64 data URL of the QR image
   */
  async generate(token, requestId) {
    const verifyUrl = `http://localhost:3000/guard/verify/${token}`;

    const qrOptions = {
      errorCorrectionLevel: 'H',
      type: 'image/png',
      quality: 0.92,
      margin: 2,
      color: {
        dark: '#1a1a2e',  // Dark navy for QR modules
        light: '#ffffff'  // White background
      },
      width: 300
    };

    try {
      const qrDataUrl = await QRCode.toDataURL(verifyUrl, qrOptions);
      return qrDataUrl;
    } catch (error) {
      console.error('QR generation failed:', error);
      throw new Error('Failed to generate QR code');
    }
  },

  /**
   * Generate QR code as SVG string (for embedded display)
   */
  async generateSVG(token) {
    const verifyUrl = `http://localhost:3000/guard/verify/${token}`;
    try {
      const svg = await QRCode.toString(verifyUrl, { type: 'svg', width: 200 });
      return svg;
    } catch (error) {
      throw new Error('Failed to generate QR SVG');
    }
  }
};

module.exports = QRService;
