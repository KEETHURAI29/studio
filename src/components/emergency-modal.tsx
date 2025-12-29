'use client';

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from '@/components/ui/alert-dialog';
import { Progress } from '@/components/ui/progress';
import { useState, useEffect } from 'react';

const COUNTDOWN_SECONDS = 10;

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAlert: () => void;
}

export function EmergencyModal({ isOpen, onClose, onAlert }: EmergencyModalProps) {
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);

  useEffect(() => {
    if (!isOpen) {
      // Reset countdown when modal is closed
      setTimeout(() => setCountdown(COUNTDOWN_SECONDS), 300);
      return;
    }

    if (countdown === 0) {
      onAlert();
      return;
    }

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [isOpen, countdown, onAlert]);

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-center text-destructive font-headline text-3xl">
            Emergency Detected!
          </AlertDialogTitle>
          <AlertDialogDescription className="text-center text-lg text-muted-foreground">
            An alert will be sent to your caregiver in...
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="flex flex-col items-center justify-center gap-4 py-4">
          <div className="relative font-bold text-8xl font-mono text-destructive">
            {countdown}
          </div>
          <Progress value={(countdown / COUNTDOWN_SECONDS) * 100} className="w-full h-4" />
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onClose} className="w-full text-lg py-6 bg-primary text-primary-foreground hover:bg-primary/90">
            I'm OK - Cancel Alert
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
