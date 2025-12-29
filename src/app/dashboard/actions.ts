'use server';

import { inactivityDetectionAndAlert, type InactivityDetectionAndAlertInput, type InactivityDetectionAndAlertOutput } from '@/ai/flows/inactivity-detection-and-alert';
import { z } from 'zod';

const FormSchema = z.object({
  sensorData: z.string().min(1, 'Sensor data is required.'),
  locationData: z.string().min(1, 'Location data is required.'),
  userActivityHistory: z.string().min(1, 'User activity history is required.'),
});

type State = {
  status: 'idle' | 'success' | 'error';
  data?: InactivityDetectionAndAlertOutput;
  message?: string;
}

export async function checkInactivity(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = FormSchema.safeParse({
    sensorData: formData.get('sensorData'),
    locationData: formData.get('locationData'),
    userActivityHistory: formData.get('userActivityHistory'),
  });

  if (!validatedFields.success) {
    return {
      status: 'error',
      message: 'All fields are required.',
    };
  }

  const input: InactivityDetectionAndAlertInput = validatedFields.data;

  try {
    const result = await inactivityDetectionAndAlert(input);
    return { status: 'success', data: result };
  } catch (error) {
    console.error(error);
    return { status: 'error', message: 'An unexpected error occurred while analyzing activity.' };
  }
}
