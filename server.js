require('dotenv').config();
const express = require('express');
const axios = require('axios');
const { handleMessage } = require('./src/handlers');
const { verifyWebhookToken } = require('./src/config');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

/**
 * GET /webhook
 * Webhook verification endpoint for WhatsApp
 */
app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode && token) {
    if (verifyWebhookToken(token)) {
      console.log('Webhook verified successfully');
      res.status(200).send(challenge);
    } else {
      console.error('Invalid webhook token');
      res.sendStatus(403);
    }
  } else {
    res.sendStatus(400);
  }
});

/**
 * POST /webhook
 * Webhook endpoint to receive incoming WhatsApp messages
 */
app.post('/webhook', async (req, res) => {
  const body = req.body;

  if (body.object) {
    if (
      body.entry &&
      body.entry[0].changes &&
      body.entry[0].changes[0].value.messages &&
      body.entry[0].changes[0].value.messages[0]
    ) {
      const phoneNumberId = body.entry[0].changes[0].value.metadata.phone_number_id;
      const from = body.entry[0].changes[0].value.messages[0].from; // Sender's phone number
      const message = body.entry[0].changes[0].value.messages[0]; // Full message object

      console.log(`\nIncoming message from ${from}:`, message);

      try {
        // Handle the incoming message
        await handleMessage(message, from, phoneNumberId);
      } catch (error) {
        console.error('Error handling message:', error);
      }
    } else if (
      body.entry &&
      body.entry[0].changes &&
      body.entry[0].changes[0].value.statuses
    ) {
      // Handle message status updates (delivered, read, etc.)
      const status = body.entry[0].changes[0].value.statuses[0];
      console.log(`Message status update: ${status.status}`);
    }

    res.sendStatus(200);
  } else {
    res.sendStatus(404);
  }
});

/**
 * GET /
 * Health check endpoint
 */
app.get('/', (req, res) => {
  res.send('WhatsApp Bot is running!');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Webhook URL: ${process.env.WEBHOOK_URL || 'Not configured'}`);
});