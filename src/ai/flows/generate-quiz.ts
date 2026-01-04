'use server';
/**
 * @fileOverview A flow to generate a quiz on a given topic.
 *
 * - generateQuiz - A function that handles the quiz generation process.
 * - GenerateQuizInput - The input type for the generateQuiz function.
 * - GenerateQuizOutput - The return type for the generateQuiz function.
 */

import { ai } from '@/ai/genkit';
import { GenerateQuizInputSchema, GenerateQuizOutputSchema, type GenerateQuizInput, type GenerateQuizOutput } from '@/ai/schemas';

export async function generateQuiz(input: GenerateQuizInput): Promise<GenerateQuizOutput> {
  const generateQuizFlow = ai.defineFlow(
    {
      name: 'generateQuizFlow',
      inputSchema: GenerateQuizInputSchema,
      outputSchema: GenerateQuizOutputSchema,
    },
    async input => {
      const prompt = `You are an AI assistant that creates educational quizzes for board exam preparation. Generate a 10-question multiple-choice quiz based on previous year questions (PYQs) for the following topic.

Topic: ${input.topic}

**CRITICAL FORMATTING RULES:**
- You MUST output a valid JSON object that strictly adheres to the provided schema.
- Do NOT use any Markdown formatting (e.g., no asterisks for bolding or bullet points).
- Each question, option, and answer must be a clean string.
- Ensure all questions are distinct and clearly separated within the JSON structure.
`;

      const { output } = await ai.generate({
        prompt,
        model: 'googleai/gemini-2.5-flash',
        output: {
          schema: GenerateQuizOutputSchema,
        },
      });
      return output!;
    }
  );

  return generateQuizFlow(input);
}
