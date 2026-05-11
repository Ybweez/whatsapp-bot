# WhatsApp Bot

A WhatsApp bot built with Node.js using the Official WhatsApp Business API.

## Features

- ✅ Receive and respond to messages
- ✅ Handle multiple message types (text, images, documents, audio, video)
- ✅ Send template messages
- ✅ Command-based responses
- ✅ Easy webhook integration
- ✅ Scalable architecture

## Prerequisites

Before you start, you need:

1. **Meta Developer Account**
   - Sign up at [developers.facebook.com](https://developers.facebook.com)
   - Create a new app and select "WhatsApp"

2. **WhatsApp Business Account**
   - Set up a WhatsApp Business Account
   - Verify your phone number

3. **Node.js & npm**
   - Node.js 14+ installed
   - npm or yarn

4. **Public Server/Domain**
   - Required for webhook (use ngrok for local testing)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/Ybweez/whatsapp-bot.git
cd whatsapp-bot
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Get Your API Credentials

1. Go to [Meta Developer Console](https://developers.facebook.com/docs/whatsapp/cloud-api/get-started)
2. Create a WhatsApp App
3. Get your:
   - **Access Token** (WhatsApp API token)
   - **Phone Number ID** (your WhatsApp phone number ID)
   - **Business Account ID**

### 4. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and add your credentials:

```env
WHATSAPP_API_TOKEN=your_access_token_here
PHONE_NUMBER_ID=your_phone_number_id_here
WEBHOOK_VERIFY_TOKEN=your_secure_random_token_here
PORT=3000
```

### 5. Run the Bot Locally

```bash
npm start
```

The server will start on `http://localhost:3000`

### 6. Expose Local Server (for testing)

Use **ngrok** to expose your local server:

```bash
ngrok http 3000
```

Copy the forwarded URL (e.g., `https://abc123.ngrok.io`)

### 7. Configure Webhook in WhatsApp Console

1. Go to **WhatsApp App Settings** → **Configuration**
2. Set **Webhook URL** to: `https://your-ngrok-url/webhook`
3. Set **Verify Token** to your `WEBHOOK_VERIFY_TOKEN`
4. Click **Verify and Save**
5. Subscribe to `messages` event

### 8. Test Your Bot

1. Send a message to your WhatsApp Business phone number
2. Your bot should receive and respond!

## Deployment

### Option 1: Heroku

```bash
# Install Heroku CLI and login
heroku login

# Create a new app
heroku create your-bot-name

# Set environment variables
heroku config:set WHATSAPP_API_TOKEN=your_token
heroku config:set PHONE_NUMBER_ID=your_id
heroku config:set WEBHOOK_VERIFY_TOKEN=your_token

# Deploy
git push heroku main
```

### Option 2: Render

1. Connect your GitHub repo to [Render](https://render.com)
2. Create a new Web Service
3. Set Environment Variables in the dashboard
4. Deploy automatically on push

### Option 3: Railway

1. Connect your GitHub repo to [Railway](https://railway.app)
2. Add Environment Variables
3. Deploy

### Option 4: Docker

```bash
# Build image
docker build -t whatsapp-bot .

# Run container
docker run -e WHATSAPP_API_TOKEN=xxx -e PHONE_NUMBER_ID=xxx -p 3000:3000 whatsapp-bot
```

## API Endpoints

### GET /webhook
Webhook verification endpoint for WhatsApp.

### POST /webhook
Receive incoming WhatsApp messages.

### GET /
Health check endpoint.

## Message Types Supported

- 📝 **Text** - Regular text messages
- 🖼️ **Image** - Image messages
- 📄 **Document** - File attachments
- 🎵 **Audio** - Audio messages
- 🎬 **Video** - Video messages
- 📍 **Location** - Location sharing
- ☑️ **Buttons** - Interactive buttons
- 📋 **Lists** - Interactive lists

## Customization

Edit `src/handlers.js` to customize bot responses:

```javascript
if (messageText.toLowerCase() === 'hello') {
  await sendMessage(from, 'Hi there! 👋');
} else if (messageText.toLowerCase() === 'help') {
  await sendMessage(from, 'I\'m a WhatsApp bot. How can I help?');
}
```

## File Structure

```
whatsapp-bot/
├── server.js          # Main Express server
├── src/
│   ├── config.js      # Configuration and API setup
│   └── handlers.js    # Message handling logic
├── package.json       # Dependencies
├── .env.example       # Environment variables template
├── .gitignore         # Git ignore rules
└── README.md          # This file
```

## Troubleshooting

### Webhook not connecting
- Check your firewall/networking rules
- Verify webhook URL is publicly accessible
- Make sure verify token matches exactly

### Messages not sending
- Verify your API token is correct
- Check phone number format (include country code)
- Ensure phone number is registered in WhatsApp Business

### 401 Unauthorized
- Check your `WHATSAPP_API_TOKEN`
- Regenerate token in Meta Console if needed

## Resources

- [WhatsApp Cloud API Docs](https://developers.facebook.com/docs/whatsapp/cloud-api/reference)
- [WhatsApp API Webhook Reference](https://developers.facebook.com/docs/whatsapp/webhooks/components)
- [Meta Developer Console](https://developers.facebook.com)

## License

MIT License - See LICENSE file for details

## Support

For issues or questions:
1. Check the [WhatsApp API Documentation](https://developers.facebook.com/docs/whatsapp)
2. Create an issue on GitHub
3. Check error logs for debugging

---

**Happy botting! 🚀**
