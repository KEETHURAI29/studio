'use client';

import Image from 'next/image';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Heart, LogOut } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function Header() {
  const { user, logout } = useAuth();
  const avatarImage = PlaceHolderImages.find(img => img.id === 'user-avatar');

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
              <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="hidden sm:block">
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-muted-foreground capitalize">{user.role} View</p>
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
