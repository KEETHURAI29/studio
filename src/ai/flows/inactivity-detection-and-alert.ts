'use server';
/**
 * @fileOverview Detects prolonged user inactivity and alerts the caregiver.
 *
 * - inactivityDetectionAndAlert - A function that handles the inactivity detection and alert process.
 * - InactivityDetectionAndAlertInput - The input type for the inactivityDetectionAndAlert function.
 * - InactivityDetectionAndAlertOutput - The return type for the inactivityDetectionAndAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InactivityDetectionAndAlertInputSchema = z.object({
  sensorData: z.string().describe('Sensor data from the device, including accelerometer and gyroscope data.'),
  locationData: z.string().describe('Location data from the device, including latitude and longitude.'),
  userActivityHistory: z.string().describe('A history of the user activity patterns.'),
});
export type InactivityDetectionAndAlertInput = z.infer<typeof InactivityDetectionAndAlertInputSchema>;

const InactivityDetectionAndAlertOutputSchema = z.object({
  isInactive: z.boolean().describe('Whether the user is considered inactive based on the provided data.'),
  alertMessage: z.string().optional().describe('A message to send to the caregiver if inactivity is detected.'),
});
export type InactivityDetectionAndAlertOutput = z.infer<typeof InactivityDetectionAndAlertOutputSchema>;

export async function inactivityDetectionAndAlert(input: InactivityDetectionAndAlertInput): Promise<InactivityDetectionAndAlertOutput> {
  return inactivityDetectionAndAlertFlow(input);
}

const prompt = ai.definePrompt({
  name: 'inactivityDetectionAndAlertPrompt',
  input: {schema: InactivityDetectionAndAlertInputSchema},
  output: {schema: InactivityDetectionAndAlertOutputSchema},
  prompt: `You are an AI assistant specialized in detecting inactivity in elderly users.

You will receive sensor data, location data, and user activity history.
Analyze this information to determine if the user is inactive, meaning their behavior deviates from the learned behavior.

Sensor Data: {{{sensorData}}}
Location Data: {{{locationData}}}
User Activity History: {{{userActivityHistory}}}

Based on your analysis, determine if the user is inactive and generate an alert message for the caregiver if needed. If the user is exhibiting normal behavior, isInactive should be false and alertMessage should be null.
If the user is not exhibiting normal behavior, isInactive should be true and alertMessage should contain the reason.
`,
});

const inactivityDetectionAndAlertFlow = ai.defineFlow(
  {
    name: 'inactivityDetectionAndAlertFlow',
    inputSchema: InactivityDetectionAndAlertInputSchema,
    outputSchema: InactivityDetectionAndAlertOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
