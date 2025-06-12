// src/ai/flows/generate-personalized-learning-path.ts
'use server';

/**
 * @fileOverview Generates a personalized learning path for a student based on their progress and areas needing improvement.
 *
 * - generatePersonalizedLearningPath - A function that generates a personalized learning path.
 * - PersonalizedLearningPathInput - The input type for the generatePersonalizedLearningPath function.
 * - PersonalizedLearningPathOutput - The return type for the generatePersonalizedLearningPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedLearningPathInputSchema = z.object({
  studentId: z.string().describe('The unique identifier of the student.'),
  testScores: z
    .record(z.number())
    .describe(
      'A record of test scores for each lesson, where the key is the lesson name and the value is the score.'
    ),
  engagementLevels: z
    .record(z.number())
    .describe(
      'A record of engagement levels for each lesson, where the key is the lesson name and the value is the engagement level (e.g., time spent, completion rate).'
    ),
  learningGoals: z
    .array(z.string())
    .optional()
    .describe('Optional list of learning goals for the student.'),
});

export type PersonalizedLearningPathInput = z.infer<
  typeof PersonalizedLearningPathInputSchema
>;

const PersonalizedLearningPathOutputSchema = z.object({
  nextLessons: z
    .array(z.string())
    .describe(
      'A list of lesson names recommended for the student, in the order they should be taken.'
    ),
  focusAreas: z
    .array(z.string())
    .describe(
      'A list of areas where the student needs to focus, based on their performance.'
    ),
  suggestedActivities: z
    .array(z.string())
    .describe(
      'A list of suggested activities to improve the students understanding in areas of focus.'
    ),
});

export type PersonalizedLearningPathOutput = z.infer<
  typeof PersonalizedLearningPathOutputSchema
>;

export async function generatePersonalizedLearningPath(
  input: PersonalizedLearningPathInput
): Promise<PersonalizedLearningPathOutput> {
  return generatePersonalizedLearningPathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedLearningPathPrompt',
  input: {schema: PersonalizedLearningPathInputSchema},
  output: {schema: PersonalizedLearningPathOutputSchema},
  prompt: `Based on the student's test scores and engagement levels, generate a personalized learning path.

Student ID: {{{studentId}}}
Test Scores: {{JSONStringify testScores}}
Engagement Levels: {{JSONStringify engagementLevels}}
Learning Goals: {{#if learningGoals}}{{JSONStringify learningGoals}}{{else}}None{{/if}}

Consider the following:
- Lessons where the student scored low should be prioritized.
- Lessons where the student had low engagement should be reviewed.
- If learning goals are specified, ensure the learning path aligns with those goals.

Suggest the next lessons, focus areas and suggest activities to improve understanding.
`, // Added JSONStringify Handlebars helper
});

const generatePersonalizedLearningPathFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedLearningPathFlow',
    inputSchema: PersonalizedLearningPathInputSchema,
    outputSchema: PersonalizedLearningPathOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
