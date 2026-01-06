# AI-Powered Email Template Generator Microservice

A backend microservice that generates professional, customer-friendly email templates using AI based on purpose, recipient, and tone preferences.

## Features

- REST API for email template generation
- Customizable tone (formal, friendly, professional, casual)
- Multiple email purposes supported
- Response time logging
- Modular architecture with clean separation of concerns
- Environment variable configuration

## Tech Stack

- Node.js with Express.js
- Groq AI API for template generation
- dotenv for environment management


## Installation

1. Clone the repository
```bash
git clone
cd (to the directory)
```

2. Install dependencies
```bash
npm install
```

3. Configure environment variables
```bash
cp .env.example .env
```

Edit `.env` and add your configuration:
```
PORT=3000
GROQ_API_KEY=groq_api_key
NODE_ENV=development
```
4. Start the server
```bash
npm start
```


## API Documentation

### Generate Email Template

**Endpoint:** `POST /api/email/generate`

**Request Body:**
```json
{
  "purpose": "order_confirmation",
  "recipient_name": "Soumyajit Khan",
  "tone": "friendly"
}
```

**Parameters:**
- `purpose` (required): Purpose of the email (e.g., order_confirmation, welcome, follow_up, apology, thank_you, reminder)
- `recipient_name` (required): Name of the email recipient
- `tone` (required): Tone of the email (formal, friendly, professional, casual)

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "subject": "Your Order Has Been Confirmed!",
    "body": "Hi Soumyajit Khan,\n\nGreat news! We've received your order and it's being processed right now. You'll receive a shipping confirmation email as soon as your items are on their way.\n\nIf you have any questions about your order, feel free to reach out to our support team anytime. We're here to help!\n\nThanks for choosing us!\n\nBest regards,\nThe Team",
    "purpose": "order_confirmation",
    "recipient_name": "Soumyajit Khan",
    "tone": "friendly",
    "generated_at": "2026-01-05T10:30:00.000Z",
    "ai_response_time_ms": 1245
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "Missing required fields: purpose, recipient_name, and tone are required"
}
```

**Error Response (500):**
```json
{
  "success": false,
  "error": "Email generation service is currently unavailable"
}
```

## How AI Prompts Were Designed

### Prompt Engineering Strategy

1. **Clear Instructions**: The AI prompt explicitly defines the task - generate a customer-friendly email template with specific constraints

2. **Structured Output**: The prompt requests a JSON format with separate subject and body fields for easy parsing and integration

3. **Context Provision**: Three key parameters are passed to the AI:
   - **Purpose**: Defines the email's objective (order confirmation, welcome, etc.)
   - **Recipient Name**: Personalizes the email with the customer's name
   - **Tone**: Controls the communication style (formal, friendly, professional, casual)

4. **Guidelines and Constraints**:
   - Keep emails concise (100-150 words)
   - Use appropriate greeting based on tone
   - Include clear call-to-action when relevant
   - Professional closing signature
   - Natural, human-like language

5. **Tone Mapping**:
   - **Formal**: Business-appropriate, respectful, traditional
   - **Friendly**: Warm, approachable, conversational
   - **Professional**: Polished, competent, straightforward
   - **Casual**: Relaxed, informal, easygoing

6. **Error Handling**: The prompt design ensures the AI returns consistent JSON format, making parsing reliable

7. **Model Configuration**:
   - Using llama-3.3-70b-versatile for high-quality generation
   - Temperature: 0.7 for creative yet consistent outputs
   - Non-streaming response for reliable JSON parsing

### Example Prompt Structure
```
Generate a customer-friendly email template with these specifications:
- Purpose: [order_confirmation]
- Recipient: [Soumyajit Khan]
- Tone: [friendly]
- Length: 100-150 words
- Format: JSON with subject and body
- Requirements: Personalized, clear, actionable
```

## Response Time Logging

The service logs AI response times for performance monitoring:
- Timestamp captured before AI API call
- Timestamp captured after response received
- Difference calculated in milliseconds
- Included in API response as `ai_response_time_ms`

Example log output:
```
[2026-01-05T10:30:00.000Z] Email generation request received { purpose: 'welcome', recipient_name: 'Soumyajit', tone: 'friendly' }
[2026-01-05T10:30:01.245Z] AI response received in 1245ms
```

## Getting Your Groq API Key

1. Visit https://console.groq.com
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key and add it to your `.env` file

## Supported Email Purposes

- `welcome` - New user welcome emails
- `order_confirmation` - Order confirmation notifications
- `follow_up` - Follow-up communications
- `apology` - Apology or service recovery emails
- `thank_you` - Thank you messages
- `reminder` - Payment or action reminders
- `announcement` - Product or service announcements
- Custom purposes - The AI adapts to any purpose you specify

## Notes

- Ensure your Groq API key is valid
- Response times typically range from 500ms to 2000ms
- All inputs are validated and sanitized
- The service is stateless and can handle concurrent requests
- Error handling ensures graceful degradation
- Using llama-3.3-70b-versatile model for high-quality email generation
