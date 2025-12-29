'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AlertTriangle, MapPin, User, Clock } from 'lucide-react';
import { LocationMap } from '@/components/location-map';
import { InactivityDetector } from '@/components/inactivity-detector';
import { useUser } from '@/firebase';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

export function CaregiverDashboard() {
  const { user } = useUser();
  const elderlyUserName = "Jane Doe"; // Mock data

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-headline font-bold">Welcome, {user?.displayName}!</h2>
        <p className="text-muted-foreground">
          You are monitoring <span className="font-semibold">{elderlyUserName}</span>.
        </p>
      </div>
      
      <Alert variant="destructive" className="shadow-lg">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle className="font-bold">Simulated Emergency Active</AlertTitle>
        <AlertDescription>
          {elderlyUserName} has triggered an SOS. Their location is being tracked. This is a simulation.
        </AlertDescription>
      </Alert>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="text-primary" />
              Last Known Location
            </CardTitle>
            <CardDescription>
              Real-time location of {elderlyUserName} during an emergency.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-96 p-0">
            <LocationMap />
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="text-primary" />
                User Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Check-in:</span>
                <span className="font-semibold">15 mins ago</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Device Battery:</span>
                <span className="font-semibold text-green-600">87%</span>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="text-primary" />
                  Inactivity Detection
                </CardTitle>
                <CardDescription>
                   AI-powered check for unusual inactivity.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <InactivityDetector />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
