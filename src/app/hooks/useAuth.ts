"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { tokenStorage } from "../lib/token";
import { UserProfile, UseAuthReturn } from "../auth/types";

export function useAuth(): UseAuthReturn {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = tokenStorage.get();

    if (!token) {
      // No token — redirect to login immediately
      router.replace("/");
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await fetch("/api/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          // Token is invalid or expired — clear it and redirect
          tokenStorage.remove();
          router.replace("/");
          return;
        }

        const data = await res.json();
        setUser(data.user);
      } catch {
        setError("Failed to load profile. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  const logout = () => {
    tokenStorage.remove();
    router.replace("/");
  };

  return { user, loading, error, logout };
}