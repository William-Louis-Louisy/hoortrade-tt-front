"use client";
import React from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { logout } from "@/lib/api/user";
import { useAuth } from "@/lib/hooks/useAuth";
import { useUserStore } from "@/lib/store/userStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SignInIcon, SignOutIcon, SpinnerGapIcon } from "@phosphor-icons/react";

export default function SidebarFooter() {
  const qc = useQueryClient();
  const { user, isLoading } = useAuth();

  // LOGOUT MUTATION
  const logoutMutation = useMutation({
    mutationFn: logout,
    onSuccess: async () => {
      useUserStore.getState().setUser(null);
      await qc.setQueryData(["currentUser"], null);
      qc.removeQueries({ queryKey: ["currentUser"], exact: true });

      toast.success("Logout successful.");
      await qc.invalidateQueries({ queryKey: ["currentUser"] });
    },
    onError: (err: unknown) => {
      const msg = err instanceof Error ? err.message : "Logout failed";
      toast.error(msg);
    },
  });

  if (isLoading)
    return (
      <div className="flex items-center justify-center w-full gap-x-3 rounded-lg p-2 bg-gray-50">
        <SpinnerGapIcon size={24} className="animate-spin" />
      </div>
    );

  return (
    <div className="border-t">
      {user ? (
        <div className="flex items-center gap-x-3 rounded-lg p-2 hover:bg-gray-50">
          <span className="flex items-center justify-center bg-accent rounded-full size-8 text-center aspect-square">
            <p className="text-2xl font-bold uppercase text-background">
              {user?.name.slice(0, 1)}
            </p>
          </span>

          <button
            type="button"
            onClick={() => logoutMutation.mutate()}
            disabled={logoutMutation.isPending}
            className="w-full text-sm px-3 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 cursor-pointer"
            aria-busy={logoutMutation.isPending}
          >
            {logoutMutation.isPending ? (
              <SpinnerGapIcon size={20} className="animate-spin" />
            ) : (
              <span className="flex justify-center items-center gap-x-2">
                Logout
                <SignOutIcon size={20} />
              </span>
            )}
          </button>
        </div>
      ) : (
        <Link
          href="/auth"
          className="flex items-center justify-center gap-x-2 w-full rounded-lg text-sm px-3 py-1 mt-2 bg-gray-100 hover:bg-gray-200"
        >
          <SignInIcon size={20} />
          Login
        </Link>
      )}
    </div>
  );
}
