import { z } from 'zod';

export const QuizQuestionSchema = z.object({
    questionText: z.string().describe("The text of the quiz question."),
    options: z.array(z.string()).describe("A list of 4-5 multiple-choice options."),
    correctAnswer: z.string().describe("The correct answer from the options."),
});
export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;

export const GenerateQuizInputSchema = z.object({
  topic: z.string().describe('The topic for the quiz.'),
});
export type GenerateQuizInput = z.infer<typeof GenerateQuizInputSchema>;

export const GenerateQuizOutputSchema = z.object({
  questions: z.array(QuizQuestionSchema).describe('A list of 10 quiz questions.'),
});
export type GenerateQuizOutput = z.infer<typeof GenerateQuizOutputSchema>;

export const voiceOptions = [
  { id: 'Algenib', name: 'Algenib' },
  { id: 'Achernar', name: 'Achernar' },
  { id: 'Enif', name: 'Enif' },
  { id: 'Hadar', name: 'Hadar' },
] as const;

export type VoiceId = (typeof voiceOptions)[number]['id'];

export const TextToSpeechInputSchema = z.object({
  text: z.string().describe('The text to convert to speech.'),
  voice: z.enum(['Algenib', 'Achernar', 'Enif', 'Hadar']).describe('The voice to use for the speech.'),
});

export type TextToSpeechInput = z.infer<typeof TextToSpeechInputSchema>;

export const TextToSpeechOutputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "The audio as a data URI. Expected format: 'data:audio/wav;base64,<encoded_data>'"
    ),
});
export type TextToSpeechOutput = z.infer<typeof TextToSpeechOutputSchema>;
