'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { checkInactivity } from '@/app/dashboard/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';

const initialState = {
  status: 'idle' as const,
  data: undefined,
  message: undefined,
};

const mockSensorData = `Accelerometer: x=0.1, y=0.2, z=9.8 (repeated for 30 mins)
Gyroscope: x=0.0, y=0.0, z=0.0 (repeated for 30 mins)`;

const mockLocationData = `Latitude: 34.0522, Longitude: -118.2437 (stationary for 30 mins)`;

const mockActivityHistory = `8:00 AM: Woke up, moved around the house.
9:00 AM: Had breakfast in the kitchen.
9:30 AM: Sat in the living room, reading.
10:00 AM - 10:30 AM: No significant movement detected. User is usually more active at this time.`;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Analyze Activity
    </Button>
  );
}

export function InactivityDetector() {
  const [state, formAction] = useFormState(checkInactivity, initialState);

  return (
    <div className="space-y-4">
      <form action={formAction} className="space-y-4">
        <div className="space-y-2 hidden">
          <Label htmlFor="sensorData">Sensor Data</Label>
          <Textarea id="sensorData" name="sensorData" rows={3} defaultValue={mockSensorData} />
        </div>
        <div className="space-y-2 hidden">
          <Label htmlFor="locationData">Location Data</Label>
          <Textarea id="locationData" name="locationData" rows={2} defaultValue={mockLocationData} />
        </div>
        <div className="space-y-2 hidden">
          <Label htmlFor="userActivityHistory">User Activity History</Label>
          <Textarea id="userActivityHistory" name="userActivityHistory" rows={4} defaultValue={mockActivityHistory} />
        </div>
        <SubmitButton />
      </form>

      {state.status !== 'idle' && (
        <Alert variant={state.status === 'error' || (state.data?.isInactive) ? 'destructive' : 'default'} className="mt-4">
           {state.status === 'success' && state.data?.isInactive && <XCircle className="h-4 w-4" />}
           {state.status === 'success' && !state.data?.isInactive && <CheckCircle className="h-4 w-4" />}
          <AlertTitle className="font-bold">
            {state.status === 'error' ? 'Analysis Failed' : 'Analysis Complete'}
          </AlertTitle>
          <AlertDescription>
            {state.status === 'error' && state.message}
            {state.status === 'success' && state.data?.isInactive && `Warning: ${state.data.alertMessage}`}
            {state.status === 'success' && !state.data?.isInactive && 'User activity appears normal.'}
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
