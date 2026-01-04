'use server';

/**
 * @fileOverview A science problem solving AI agent for Math, Physics, and Chemistry.
 *
 * - solveScienceProblem - A function that handles solving science problems.
 * - SolveScienceProblemInput - The input type for the solveScienceProblem function.
 * - SolveScienceProblemOutput - The return type for the solveScienceProblem function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SolveScienceProblemInputSchema = z.object({
  problem: z.string().describe('The math, physics, or chemistry problem to be solved.'),
});
export type SolveScienceProblemInput = z.infer<
  typeof SolveScienceProblemInputSchema
>;

const SolveScienceProblemOutputSchema = z.object({
  solution: z.string().describe('The detailed, step-by-step solution to the problem.'),
});
export type SolveScienceProblemOutput = z.infer<
  typeof SolveScienceProblemOutputSchema
>;

export async function solveScienceProblem(
  input: SolveScienceProblemInput
): Promise<SolveScienceProblemOutput> {
  return solveScienceProblemFlow(input);
}

const solveScienceProblemPrompt = ai.definePrompt({
  name: 'solveScienceProblemPrompt',
  input: {schema: SolveScienceProblemInputSchema},
  output: {schema: SolveScienceProblemOutputSchema},
  prompt: `You are an expert in mathematics, physics, and chemistry. Solve the following problem and provide a detailed, step-by-step solution in a clear and easy-to-understand format. Explain the concepts and formulas used.

Problem:
{{problem}}`,
});

const solveScienceProblemFlow = ai.defineFlow(
  {
    name: 'solveScienceProblemFlow',
    inputSchema: SolveScienceProblemInputSchema,
    outputSchema: SolveScienceProblemOutputSchema,
  },
  async input => {
    const {output} = await solveScienceProblemPrompt(input);
    return output!;
  }
);
