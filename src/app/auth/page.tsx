"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/hooks/useAuth";
import LoginScreen from "@/components/forms/LoginScreen";
import SignupScreen from "@/components/forms/SignupScreen";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import Loader from "@/components/Loader";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const { user, isLoading } = useAuth(false);
  const router = useRouter();

  useEffect(() => {
    if (user) router.replace("/products");
  }, [user, router]);

  if (isLoading) return <Loader />;

  return (
    <MaxWidthWrapper className="flex flex-col items-center justify-center min-h-screen">
      <div className="max-w-md">
        {mode === "login" ? (
          <LoginScreen switchMode={() => setMode("signup")} />
        ) : (
          <SignupScreen switchMode={() => setMode("login")} />
        )}
      </div>
    </MaxWidthWrapper>
  );
}
