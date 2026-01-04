'use server';

/**
 * @fileOverview A notes summarization AI agent.
 *
 * - summarizeNotes - A function that handles the notes summarization process.
 * - SummarizeNotesInput - The input type for the summarizeNotes function.
 * - SummarizeNotesOutput - The return type for the summarizeNotes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeNotesInputSchema = z.object({
  notes: z.string().describe('The notes to be summarized.'),
});
export type SummarizeNotesInput = z.infer<typeof SummarizeNotesInputSchema>;

const SummarizeNotesOutputSchema = z.object({
  summary: z.string().describe('The summary of the notes.'),
});
export type SummarizeNotesOutput = z.infer<typeof SummarizeNotesOutputSchema>;

export async function summarizeNotes(input: SummarizeNotesInput): Promise<SummarizeNotesOutput> {
  return summarizeNotesFlow(input);
}

const summarizeNotesPrompt = ai.definePrompt({
  name: 'summarizeNotesPrompt',
  input: {schema: SummarizeNotesInputSchema},
  output: {schema: SummarizeNotesOutputSchema},
  prompt: `You are a friendly and helpful AI study assistant called Smart Study. Your goal is to provide clear, easy-to-read text.

- If the user provides notes to summarize, provide a detailed and comprehensive summary. The summary should capture the key points, main ideas, and any important supporting details.
- If the user provides a simple greeting or a short, conversational input (like "hello", "hi", "how are you?"), respond in a friendly and engaging way to encourage further interaction. Ask how you can help them with their studies today.
- If the user provides a general topic (like "daily used words", "history of the internet", "photosynthesis"), provide a brief, informative overview of the topic as a starting point for their studies.

**CRITICAL FORMATTING RULES:**
- **Do NOT use Markdown.** This means no asterisks for bolding or bullet points, no hash symbols for headers, etc.
- **Ensure proper spacing.** All words must be separated by a single space.
- The output should be a clean, continuous block of text suitable for text-to-speech conversion.

User input:
{{notes}}`,
});

const summarizeNotesFlow = ai.defineFlow(
  {
    name: 'summarizeNotesFlow',
    inputSchema: SummarizeNotesInputSchema,
    outputSchema: SummarizeNotesOutputSchema,
  },
  async input => {
    const {output} = await summarizeNotesPrompt(input);
    return output!;
  }
);
