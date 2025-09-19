'use client';

import React, { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireArtist?: boolean;
  requireUser?: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireAuth = true,
  requireArtist = false,
  requireUser = false
}) => {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    if (requireAuth && !user) {
      router.push('/auth');
      return;
    }

    if (user) {
      if (requireArtist && !user.isArtist) {
        router.push('/user-dashboard');
        return;
      }

      if (requireUser && user.isArtist) {
        router.push('/artist-dashboard');
        return;
      }
    }
  }, [user, isLoading, requireAuth, requireArtist, requireUser, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  if (requireAuth && !user) {
    return null;
  }

  if (user) {
    if (requireArtist && !user.isArtist) {
      return null;
    }

    if (requireUser && user.isArtist) {
      return null;
    }
  }

  return <>{children}</>;
};

export default ProtectedRoute;
