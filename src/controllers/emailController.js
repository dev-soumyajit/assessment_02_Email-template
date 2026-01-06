import { generateEmailTemplate } from '../services/templateGeneratorService.js';
import logger from '../utils/logger.js';

// this is the fuction which handles the request to generate email templates

const generateTemplate = async (req, res, next) => {
  try {
    const { purpose, recipient_name, tone } = req.body;

    if (!purpose || !recipient_name || !tone) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: purpose, recipient_name, and tone are required'
      });
    }

    if (typeof purpose !== 'string' || typeof recipient_name !== 'string' || typeof tone !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'All fields must be strings'
      });
    }

    if (recipient_name.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Recipient name cannot be empty'
      });
    }

    const validTones = ['formal', 'friendly', 'professional', 'casual'];
    if (!validTones.includes(tone.toLowerCase())) {
      return res.status(400).json({
        success: false,
        error: `Invalid tone. Must be one of: ${validTones.join(', ')}`
      });
    }

    logger.log('Email generation request received', { purpose, recipient_name, tone });

    const result = await generateEmailTemplate({
      purpose: purpose.trim(),
      recipient_name: recipient_name.trim(),
      tone: tone.toLowerCase()
    });

    logger.log(`AI response received in ${result.ai_response_time_ms}ms`);

    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

export { generateTemplate };
