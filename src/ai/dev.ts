import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-notes.ts';
import '@/ai/flows/generate-pdf-notes.ts';
import '@/ai/flows/solve-science-problem.ts';
import '@/ai/flows/generate-quiz.ts';
import '@/ai/flows/text-to-speech.ts';
