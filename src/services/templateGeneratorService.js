import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});
// template generator function 
const generateEmailTemplate = async ({ purpose, recipient_name, tone }) => {
  const startTime = Date.now();

  try {
    const prompt = buildPrompt(purpose, recipient_name, tone);

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are an expert email writer. Always respond with valid JSON only, no additional text."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 1024,
      top_p: 1,
      stream: false
    });

    const endTime = Date.now();
    const responseTimeMs = endTime - startTime;

    const responseText = chatCompletion.choices[0]?.message?.content || '';
    const emailTemplate = parseAIResponse(responseText);

    return {
      subject: emailTemplate.subject,
      body: emailTemplate.body,
      purpose,
      recipient_name,
      tone,
      generated_at: new Date().toISOString(),
      ai_response_time_ms: responseTimeMs
    };
  } catch (error) {
    const endTime = Date.now();
    const responseTimeMs = endTime - startTime;

    if (error.status === 401) {
      throw new Error('Invalid API key configuration');
    }

    console.error(`AI call failed after ${responseTimeMs}ms:`, error.message);
    throw new Error('Email generation service is currently unavailable');
  }
};
// prompt builder function
const buildPrompt = (purpose, recipientName, tone) => {
  const toneDescriptions = {
    formal: 'formal and business-appropriate, using respectful language and traditional email structure',
    friendly: 'warm and approachable, conversational yet professional',
    professional: 'polished and competent, straightforward and clear',
    casual: 'relaxed and informal, easygoing and personable'
  };

  const toneDesc = toneDescriptions[tone] || toneDescriptions.professional;

  return `Generate a customer-friendly email template with the following specifications:

Purpose: ${purpose}
Recipient Name: ${recipientName}
Tone: ${tone} (${toneDesc})

Requirements:
1. Create a clear, engaging subject line
2. Write an email body of 100-150 words
3. Personalize with the recipient's name
4. Use appropriate greeting and closing for the specified tone
5. Include relevant information based on the purpose
6. Make it natural and human-like
7. Add a call-to-action if appropriate for the purpose

Respond ONLY with a JSON object in this exact format, no additional text:
{
  "subject": "email subject line",
  "body": "email body text"
}`;
};

//checking and parsing AI response

const parseAIResponse = (responseText) => {
  try {
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      throw new Error('No JSON found in AI response');
    }

    const parsed = JSON.parse(jsonMatch[0]);

    if (!parsed.subject || !parsed.body) {
      throw new Error('Invalid email template structure');
    }

    return {
      subject: parsed.subject.trim(),
      body: parsed.body.trim()
    };
  } catch (error) {
    console.error('Failed to parse AI response:', error.message);
    throw new Error('Failed to generate email template');
  }
};

export { generateEmailTemplate };
