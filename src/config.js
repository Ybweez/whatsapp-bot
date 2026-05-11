/**
 * Configuration file for WhatsApp Bot
 * Store and manage API credentials and constants
 */

const WHATSAPP_API_URL = 'https://graph.instagram.com/v18.0';
const WHATSAPP_API_TOKEN = process.env.WHATSAPP_API_TOKEN;
const PHONE_NUMBER_ID = process.env.PHONE_NUMBER_ID;
const WEBHOOK_VERIFY_TOKEN = process.env.WEBHOOK_VERIFY_TOKEN;

/**
 * Verify webhook token
 * @param {string} token - Token to verify
 * @returns {boolean} - True if token is valid
 */
const verifyWebhookToken = (token) => {
  return token === WEBHOOK_VERIFY_TOKEN;
};

/**
 * Get WhatsApp API headers
 * @returns {object} - Headers for API requests
 */
const getWhatsAppHeaders = () => {
  return {
    'Authorization': `Bearer ${WHATSAPP_API_TOKEN}`,
    'Content-Type': 'application/json'
  };
};

/**
 * Validate configuration
 * Checks if all required environment variables are set
 */
const validateConfig = () => {
  const required = ['WHATSAPP_API_TOKEN', 'PHONE_NUMBER_ID', 'WEBHOOK_VERIFY_TOKEN'];
  const missing = required.filter(key => !process.env[key]);

  if (missing.length > 0) {
    console.warn(`⚠️  Missing environment variables: ${missing.join(', ')}`);
    console.warn('Please set these in your .env file');
  }
};

module.exports = {
  WHATSAPP_API_URL,
  WHATSAPP_API_TOKEN,
  PHONE_NUMBER_ID,
  WEBHOOK_VERIFY_TOKEN,
  verifyWebhookToken,
  getWhatsAppHeaders,
  validateConfig
};