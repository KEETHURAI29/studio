'use client';
import { doc, getDoc } from 'firebase/firestore';
import { create } from 'zustand';
import { useUser, useFirestore } from '@/firebase';
import { useEffect } from 'react';

export type UserRole = 'elderly' | 'caregiver';

interface AuthState {
  name: string | null;
  role: UserRole | null;
  setName: (name: string | null) => void;
  setRole: (role: UserRole | null) => void;
}

const useAuthStore = create<AuthState>((set) => ({
  name: null,
  role: null,
  setName: (name) => set({ name }),
  setRole: (role) => set({ role }),
}));

export const useAuth = () => {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { role, setRole, name, setName } = useAuthStore();

  useEffect(() => {
    const fetchUserRole = async () => {
      if (user && firestore) {
        const userDocRef = doc(firestore, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          const userData = userDoc.data();
          setRole(userData.role);
          setName(userData.name);
        }
      }
    };

    if (!isUserLoading) {
        fetchUserRole();
    }
  }, [user, firestore, setRole, setName, isUserLoading]);

  return { user, name, role, setRole, setName };
};

export default useAuthStore;
