'use server';

/**
 * @fileOverview A flow to generate downloadable PDF notes based on summarized text.
 *
 * - generatePdfNotes - A function that handles the PDF notes generation process.
 * - GeneratePdfNotesInput - The input type for the generatePdfNotes function.
 * - GeneratePdfNotesOutput - The return type for the generatePdfNotes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePdfNotesInputSchema = z.object({
  summarizedText: z
    .string()
    .describe('The summarized text to be converted into PDF notes.'),
});
export type GeneratePdfNotesInput = z.infer<typeof GeneratePdfNotesInputSchema>;

const GeneratePdfNotesOutputSchema = z.object({
  pdfDataUri: z
    .string()
    .describe(
      'The PDF notes as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type GeneratePdfNotesOutput = z.infer<typeof GeneratePdfNotesOutputSchema>;

export async function generatePdfNotes(input: GeneratePdfNotesInput): Promise<GeneratePdfNotesOutput> {
  return generatePdfNotesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePdfNotesPrompt',
  input: {schema: GeneratePdfNotesInputSchema},
  output: {schema: GeneratePdfNotesOutputSchema},
  prompt: `You are an AI assistant that converts summarized text into downloadable PDF notes.  Take the following summarized text and convert it into a PDF file (that is base64 encoded into a data URI, ready for download):

Summarized Text: {{{summarizedText}}}`, 
});

const generatePdfNotesFlow = ai.defineFlow(
  {
    name: 'generatePdfNotesFlow',
    inputSchema: GeneratePdfNotesInputSchema,
    outputSchema: GeneratePdfNotesOutputSchema,
  },
  async input => {
    // Here, the implementation would ideally call a service that generates a PDF from the summarized text
    // and returns it as a data URI.
    // Since direct PDF generation is beyond the scope of Genkit, we will return a placeholder.
    const placeholderPdfDataUri = 'data:application/pdf;base64,JVBERi0xLjQK...'; // A placeholder PDF data URI.
    
    // In a real implementation, this would be replaced with actual PDF generation logic.
    return {pdfDataUri: placeholderPdfDataUri};
  }
);
