import toast from "react-hot-toast";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { ApiError } from "@/lib/api/client";
import ErrorFeedback from "./ErrorFeedback";
import { AuthUser, login } from "@/lib/api/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginForm, LoginSchema } from "@/lib/zodSchemas";
import { EyeIcon, EyeSlashIcon } from "@phosphor-icons/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface LoginScreenProps {
  switchMode: () => void;
}

export default function LoginScreen({ switchMode }: LoginScreenProps) {
  const router = useRouter();
  const qc = useQueryClient();

  const [showPwd, setShowPwd] = useState(false);

  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors, isSubmitting: loginSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(LoginSchema) });

  const loginMutation = useMutation<AuthUser, ApiError, LoginForm>({
    mutationFn: (data: LoginForm) => login(data),
    onSuccess: async (user) => {
      toast.success(`Welcome ${user.name} !`);
      await qc.invalidateQueries({ queryKey: ["currentUser"] });
      router.push("/products");
    },
    onError: (err) => {
      if (err.status === 401) return toast.error("Invalid credentials");
      toast.error(err.message || "Login failed");
    },
  });

  return (
    <div className="flex min-h-full flex-1 flex-col justify-center">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="text-center text-2xl font-bold leading-9 tracking-tight">
          Sign in to your account
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form
          onSubmit={handleLoginSubmit((data) => loginMutation.mutate(data))}
          className="space-y-6"
          noValidate
        >
          {/* EMAIL INPUT */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium leading-6 text-neutral"
            >
              Email address
            </label>
            <div className="mt-1">
              <input
                {...registerLogin("email")}
                id="email"
                type="email"
                required
                autoComplete="email"
                aria-invalid={!!loginErrors.email}
                aria-describedby={
                  loginErrors.email ? "login-email-err" : undefined
                }
                className="block w-full rounded-md px-3 py-1.5 border border-neutral shadow-sm ring-0 placeholder:text-gray-400 sm:text-sm sm:leading-6"
              />
            </div>
            <ErrorFeedback errors={loginErrors.email} />
          </div>

          {/* PASSWORD INPUT */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium leading-6 text-neutral"
            >
              Password
            </label>
            <div className="mt-1 relative">
              <input
                {...registerLogin("password")}
                id="password"
                type={showPwd ? "text" : "password"}
                minLength={8}
                required
                autoComplete="current-password"
                aria-invalid={!!loginErrors.password}
                aria-describedby={
                  loginErrors.password ? "login-pwd-err" : undefined
                }
                className="block w-full rounded-md pl-3 pr-20 py-1.5 border border-neutral shadow-sm ring-0 placeholder:text-gray-400 sm:text-sm sm:leading-6"
              />
              <button
                type="button"
                onClick={() => setShowPwd(!showPwd)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-sm px-2 py-1 rounded cursor-pointer text-neutral"
              >
                {showPwd ? <EyeSlashIcon size={24} /> : <EyeIcon size={24} />}
              </button>
            </div>
            <ErrorFeedback errors={loginErrors.password} />
          </div>

          <div>
            <button
              type="submit"
              disabled={loginSubmitting || loginMutation.isPending}
              aria-disabled={loginSubmitting || loginMutation.isPending}
              aria-busy={loginMutation.isPending}
              className="flex w-full justify-center rounded-md bg-accent px-3 py-1.5 text-sm font-semibold leading-6 text-background shadow-sm hover:bg-accent/80 cursor-pointer"
            >
              {loginMutation.isPending ? "Loading..." : "Sign in"}
            </button>
          </div>
        </form>

        <p className="mt-10 text-center text-sm text-gray-500">
          Not a member?{" "}
          <span
            onClick={switchMode}
            className="font-semibold leading-6 text-accent hover:text-accent/80 cursor-pointer"
          >
            Create your account
          </span>
        </p>
      </div>
    </div>
  );
}
