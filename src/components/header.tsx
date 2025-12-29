'use client';

import Image from 'next/image';
import { useUser, useAuth as useFirebaseAuth } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Heart, LogOut } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/use-auth-store';

export function Header() {
  const { user } = useUser();
  const { role } = useAuth();
  const auth = useFirebaseAuth();
  const avatarImage = PlaceHolderImages.find(img => img.id === 'user-avatar');
  
  const logout = () => {
    auth?.signOut();
  };

  return (
    <header className="flex items-center justify-between p-4 border-b bg-card">
      <div className="flex items-center gap-3">
        <Heart className="w-7 h-7 text-primary" />
        <h1 className="text-2xl font-headline font-bold">Guardian Angel</h1>
      </div>
      <div className="flex items-center gap-4">
        {user && (
          <div className="flex items-center gap-3">
            <Avatar>
               {avatarImage && (
                <AvatarImage 
                  src={avatarImage.imageUrl} 
                  alt="User Avatar" 
                  data-ai-hint={avatarImage.imageHint}
                />
               )}
              <AvatarFallback>{user.displayName?.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="hidden sm:block">
              <p className="font-semibold">{user.displayName}</p>
              <p className="text-sm text-muted-foreground capitalize">{role} View</p>
            </div>
          </div>
        )}
        <Button variant="ghost" size="icon" onClick={logout} aria-label="Logout">
          <LogOut className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
