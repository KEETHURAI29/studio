'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { Header } from '@/components/header';
import { ElderlyDashboard } from '@/components/elderly-dashboard';
import { CaregiverDashboard } from '@/components/caregiver-dashboard';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/hooks/use-auth-store';

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const { role } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // If not authenticated, redirect to login page after a brief delay
    // to allow auth state to populate.
    const timer = setTimeout(() => {
      if (!isUserLoading && !user) {
        router.push('/');
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="min-h-screen bg-background">
        <div className="p-4 border-b">
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="p-8">
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        {role === 'elderly' ? <ElderlyDashboard /> : <CaregiverDashboard />}
      </main>
    </div>
  );
}
