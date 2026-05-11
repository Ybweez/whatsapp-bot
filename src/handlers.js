const axios = require('axios');
const { WHATSAPP_API_URL, PHONE_NUMBER_ID, getWhatsAppHeaders } = require('./config');

/**
 * Send a text message via WhatsApp
 * @param {string} to - Recipient's phone number (including country code)
 * @param {string} messageText - Message text to send
 */
const sendMessage = async (to, messageText) => {
  try {
    const response = await axios.post(
      `${WHATSAPP_API_URL}/${PHONE_NUMBER_ID}/messages`,
      {
        messaging_product: 'whatsapp',
        to: to,
        type: 'text',
        text: { body: messageText }
      },
      { headers: getWhatsAppHeaders() }
    );

    console.log(`✓ Message sent successfully to ${to}`);
    return response.data;
  } catch (error) {
    console.error('Error sending message:', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Send a template message via WhatsApp
 * @param {string} to - Recipient's phone number
 * @param {string} templateName - Name of the template
 * @param {string} languageCode - Language code (e.g., 'en')
 * @param {array} parameters - Template parameters (optional)
 */
const sendTemplateMessage = async (to, templateName, languageCode = 'en', parameters = []) => {
  try {
    const response = await axios.post(
      `${WHATSAPP_API_URL}/${PHONE_NUMBER_ID}/messages`,
      {
        messaging_product: 'whatsapp',
        to: to,
        type: 'template',
        template: {
          name: templateName,
          language: {
            code: languageCode
          },
          ...(parameters.length > 0 && {
            parameters: {
              body: {
                parameters: parameters
              }
            }
          })
        }
      },
      { headers: getWhatsAppHeaders() }
    );

    console.log(`✓ Template message sent to ${to}`);
    return response.data;
  } catch (error) {
    console.error('Error sending template message:', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Handle incoming messages
 * @param {object} message - Message object from WhatsApp webhook
 * @param {string} from - Sender's phone number
 * @param {string} phoneNumberId - Phone number ID
 */
const handleMessage = async (message, from, phoneNumberId) => {
  try {
    // Check message type
    if (message.type === 'text') {
      const messageText = message.text.body;
      console.log(`Received text from ${from}: ${messageText}`);

      // Example: Echo the message back
      await sendMessage(from, `You said: "${messageText}"`);

      // Add your custom logic here
      // Example: Handle specific commands
      if (messageText.toLowerCase() === 'hi') {
        await sendMessage(from, 'Hello! 👋 How can I help you?');
      } else if (messageText.toLowerCase() === 'help') {
        await sendMessage(from, 'Available commands:\n- hi: Greet the bot\n- help: Show this message\n- time: Get current time');
      } else if (messageText.toLowerCase() === 'time') {
        const time = new Date().toLocaleTimeString();
        await sendMessage(from, `Current time: ${time}`);
      }
    } else if (message.type === 'image') {
      console.log(`Received image from ${from}`);
      await sendMessage(from, 'Thank you for sending an image!');
    } else if (message.type === 'document') {
      console.log(`Received document from ${from}`);
      await sendMessage(from, 'Thank you for sending a document!');
    } else if (message.type === 'audio') {
      console.log(`Received audio from ${from}`);
      await sendMessage(from, 'Thank you for sending audio!');
    } else if (message.type === 'video') {
      console.log(`Received video from ${from}`);
      await sendMessage(from, 'Thank you for sending a video!');
    } else {
      console.log(`Received ${message.type} from ${from}`);
      await sendMessage(from, `I received your ${message.type}!`);
    }
  } catch (error) {
    console.error('Error in handleMessage:', error);
  }
};

module.exports = {
  sendMessage,
  sendTemplateMessage,
  handleMessage
};