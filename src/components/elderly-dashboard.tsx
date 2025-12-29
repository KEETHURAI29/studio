'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Siren, ShieldCheck, Activity, Bell } from 'lucide-react';
import { EmergencyModal } from '@/components/emergency-modal';
import { useUser } from '@/firebase';
import { useToast } from '@/hooks/use-toast';

export function ElderlyDashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lastCheckIn, setLastCheckIn] = useState<Date | null>(null);
  const { user } = useUser();
  const { toast } = useToast();

  const handleEmergency = () => {
    setIsModalOpen(true);
  };

  const handleAlertSent = () => {
    setIsModalOpen(false);
    toast({
      title: "🚨 Emergency Alert Sent!",
      description: "Your caregiver has been notified with your location.",
      variant: "destructive",
    });
  };

  const handleCheckIn = () => {
    const now = new Date();
    setLastCheckIn(now);
    toast({
      title: "✅ You've checked in!",
      description: `We've noted you are okay at ${now.toLocaleTimeString()}.`,
    });
  };

  return (
    <>
      <div className="space-y-4">
        <h2 className="text-3xl font-headline font-bold">Welcome, {user?.displayName}!</h2>
        <p className="text-muted-foreground">Your safety is our priority. Use these tools when you need help.</p>
      </div>
      <div className="grid gap-6 mt-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2 bg-accent/20 border-accent shadow-lg">
          <CardContent className="flex flex-col items-center justify-center p-6 text-center h-full">
            <Button
              variant="destructive"
              className="w-48 h-48 rounded-full shadow-2xl animate-pulse"
              onClick={handleEmergency}
            >
              <div className="flex flex-col items-center gap-2">
                <Siren className="w-16 h-16" />
                <span className="text-3xl font-bold font-headline">SOS</span>
              </div>
            </Button>
            <p className="mt-6 text-lg font-semibold text-accent-foreground">Press in case of an emergency</p>
            <p className="text-muted-foreground">This will immediately alert your caregiver.</p>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="text-primary" />
                Daily Check-in
              </CardTitle>
              <CardDescription>Let your caregiver know you're okay.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" onClick={handleCheckIn}>
                I'm OK
              </Button>
              {lastCheckIn && (
                <p className="text-sm text-muted-foreground mt-2 text-center">
                  Last check-in: {lastCheckIn.toLocaleTimeString()}
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="text-primary" />
                Fall Simulation
              </CardTitle>
              <CardDescription>Test the emergency alert system.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="secondary" className="w-full" onClick={handleEmergency}>
                <Bell className="mr-2 h-4 w-4" /> Simulate Fall
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
      <EmergencyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAlert={handleAlertSent}
      />
    </>
  );
}
