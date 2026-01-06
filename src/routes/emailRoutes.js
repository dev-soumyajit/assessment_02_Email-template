// this files define the routes for the email templates generation

import express from 'express';
import { generateTemplate } from '../controllers/emailController.js';

const router = express.Router();

router.post('/generate', generateTemplate);

export default router;
