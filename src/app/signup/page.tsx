'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Heart } from 'lucide-react';
import type { UserRole } from '@/hooks/use-auth-store';
import { useAuth as useFirebaseAuth } from '@/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc } from 'firebase/firestore';
import { useFirestore, setDocumentNonBlocking } from '@/firebase';
import { useToast } from '@/hooks/use-toast';

export default function SignupPage() {
  const auth = useFirebaseAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!auth || !firestore) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Firebase not initialized. Please try again later.',
      });
      return;
    }

    const formData = new FormData(event.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const role = formData.get('role') as UserRole;
    const age = formData.get('age') as string;
    const emergencyPhoneNumber = formData.get('emergencyPhoneNumber') as string;
    const relationship = formData.get('relationship') as string;

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await updateProfile(user, { displayName: name });
      
      if (role === 'elderly') {
        const userDocRef = doc(firestore, 'elderly_user_profiles', user.uid);
        setDocumentNonBlocking(userDocRef, {
          id: user.uid,
          name,
          email,
          age: parseInt(age, 10),
          emergencyPhoneNumber,
        }, { merge: true });
      } else {
        // This assumes a logged-in elderly user is adding a caregiver.
        // For a standalone caregiver signup, a different flow to link to an elderly user would be needed.
        // For now, we will create a placeholder. The user ID to link to would come from auth state.
        // This part of the logic will need to be more robust in a real application.
        const caregiverDocRef = doc(firestore, 'caregiver_profiles', user.uid);
        setDocumentNonBlocking(caregiverDocRef, {
            id: user.uid,
            name,
            phoneNumber: user.phoneNumber || '', // Or a dedicated field from form
            relationship: relationship,
            elderlyUserId: 'unknown', // This needs to be assigned correctly
        }, { merge: true });
      }

      toast({
        title: 'Account Created',
        description: 'You have successfully signed up.',
      });

      router.push('/dashboard');
    } catch (error: any) {
      console.error('Signup Error:', error.code, error.message);
      let description = "An unexpected error occurred during signup. Please try again.";
      
      switch (error.code) {
        case 'auth/email-already-in-use':
          description = "This email is already registered. Please try logging in instead.";
          break;
        case 'auth/weak-password':
          description = "The password is too weak. Please choose a stronger password (at least 6 characters).";
          break;
        case 'auth/invalid-email':
          description = "The email address is not valid. Please enter a valid email.";
          break;
      }
      
      toast({
        variant: 'destructive',
        title: 'Signup Failed',
        description: description,
      });
    }
  };

  return (
    <main className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-md mx-4">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
            <Heart className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-headline font-bold">Guardian Angel</h1>
          </div>
          <CardTitle className="font-headline text-2xl">Create an Account</CardTitle>
          <CardDescription>Join our community to ensure safety and peace of mind.</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" name="name" placeholder="John Doe" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="name@example.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required />
            </div>
            <div className="space-y-2">
              <Label>I am a...</Label>
              <RadioGroup name="role" defaultValue="elderly" className="flex gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="elderly" id="r1" />
                  <Label htmlFor="r1">User (Elderly)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="caregiver" id="r2" />
                  <Label htmlFor="r2">Caregiver</Label>
                </div>
              </RadioGroup>
            </div>
             <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input id="age" name="age" type="number" placeholder="75" required />
            </div>
             <div className="space-y-2">
              <Label htmlFor="emergencyPhoneNumber">Emergency Phone Number</Label>
              <Input id="emergencyPhoneNumber" name="emergencyPhoneNumber" type="tel" placeholder="555-123-4567" required />
            </div>
             <div className="space-y-2">
              <Label htmlFor="relationship">Relationship to User (for Caregivers)</Label>
              <Input id="relationship" name="relationship" type="text" placeholder="Son, Daughter, Friend, etc." />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button type="submit" className="w-full">Sign Up</Button>
            <p className="text-center text-sm">
              Already have an account?{' '}
              <Link href="/" className="underline text-primary">
                Login
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </main>
  );
}
