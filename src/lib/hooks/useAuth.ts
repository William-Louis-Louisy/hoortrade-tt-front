"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser } from "../api/user";
import { useQuery } from "@tanstack/react-query";
import { useUserStore } from "../store/userStore";

export function useAuth(redirectIfUnauth = false) {
  const router = useRouter();
  const { user: storeUser, setUser } = useUserStore();

  const { data, error, status, isFetching } = useQuery({
    queryKey: ["currentUser"],
    queryFn: getCurrentUser,
    retry: false,
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (status === "success") {
      setUser(data ?? null);
      if (redirectIfUnauth && !data) router.replace("/auth");
    }
    if (status === "error") {
      setUser(null);
    }
  }, [status, data, redirectIfUnauth, router, setUser]);

  const currentUser = data ?? storeUser;
  const isLoading = status === "pending" || isFetching;
  return {
    user: currentUser,
    isAuthenticated: !!currentUser,
    isLoading,
    error,
  };
}
