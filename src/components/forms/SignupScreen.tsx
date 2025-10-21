import toast from "react-hot-toast";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { ApiError } from "@/lib/api/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthUser, login, signup } from "@/lib/api/user";
import { EyeIcon, EyeSlashIcon } from "@phosphor-icons/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LoginForm, SignupForm, SignupSchema } from "@/lib/zodSchemas";
import ErrorFeedback from "./ErrorFeedback";

interface SignupScreenProps {
  switchMode: () => void;
}

export default function SignupScreen({ switchMode }: SignupScreenProps) {
  const router = useRouter();
  const qc = useQueryClient();

  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);

  const {
    register: registerSignup,
    handleSubmit: handleSignupSubmit,
    formState: { errors: signupErrors, isSubmitting: signupSubmitting },
    reset: resetSignup,
  } = useForm<SignupForm>({ resolver: zodResolver(SignupSchema) });

  // Mutations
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

  const signupMutation = useMutation<{ user: string }, ApiError, SignupForm>({
    mutationFn: (data: SignupForm) =>
      signup({ name: data.name, email: data.email, password: data.password }),
    onSuccess: async (_created, variables) => {
      toast.success("Account created.");
      await loginMutation.mutateAsync({
        email: variables.email,
        password: variables.password,
      });
      resetSignup();
    },
    onError: (err) => {
      if (err.status === 409) return toast.error("User already exists");
      toast.error(err.message || "Signup failed");
    },
  });

  return (
    <div className="flex min-h-full flex-1 flex-col justify-center">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="text-center text-2xl font-bold leading-9 tracking-tight">
          Create your account
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form
          onSubmit={handleSignupSubmit((data) => signupMutation.mutate(data))}
          className="grid gap-2"
          noValidate
        >
          {/* NAME INPUT */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium leading-6 text-neutral"
            >
              Name
            </label>
            <div className="mt-1">
              <input
                {...registerSignup("name")}
                id="name"
                type="text"
                required
                minLength={2}
                autoComplete="name"
                aria-invalid={!!signupErrors.name}
                aria-describedby={
                  signupErrors.name ? "signup-name-err" : undefined
                }
                className="block w-full rounded-md px-3 py-1.5 border border-neutral shadow-sm ring-0 placeholder:text-gray-400 sm:text-sm sm:leading-6"
              />
            </div>
            <ErrorFeedback errors={signupErrors.name} />
          </div>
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
                {...registerSignup("email")}
                id="email"
                type="email"
                required
                autoComplete="email"
                aria-invalid={!!signupErrors.email}
                aria-describedby={
                  signupErrors.email ? "signup-email-err" : undefined
                }
                className="block w-full rounded-md px-3 py-1.5 border border-neutral shadow-sm ring-0 placeholder:text-gray-400 sm:text-sm sm:leading-6"
              />
            </div>
            <ErrorFeedback errors={signupErrors.email} />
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
                {...registerSignup("password")}
                id="password"
                type={showPwd ? "text" : "password"}
                minLength={8}
                required
                autoComplete="new-password"
                aria-invalid={!!signupErrors.password}
                aria-describedby={
                  signupErrors.password ? "signup-pwd-err" : undefined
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
            <ErrorFeedback errors={signupErrors.password} />
          </div>
          {/* CONFIRM PASSWORD INPUT */}
          <div>
            <label
              htmlFor="confirm"
              className="block text-sm font-medium leading-6 text-neutral"
            >
              Confirm password
            </label>
            <div className="mt-1 relative">
              <input
                {...registerSignup("confirm")}
                id="confirm"
                type={showConfirmPwd ? "text" : "password"}
                minLength={8}
                required
                autoComplete="new-password"
                aria-invalid={!!signupErrors.confirm}
                aria-describedby={
                  signupErrors.confirm ? "signup-confirm-err" : undefined
                }
                className="block w-full rounded-md pl-3 pr-20 py-1.5 border border-neutral shadow-sm ring-0 placeholder:text-gray-400 sm:text-sm sm:leading-6"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPwd(!showConfirmPwd)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-sm px-2 py-1 rounded cursor-pointer text-neutral"
              >
                {showConfirmPwd ? (
                  <EyeSlashIcon size={24} />
                ) : (
                  <EyeIcon size={24} />
                )}
              </button>
            </div>
            <ErrorFeedback errors={signupErrors.confirm} />
          </div>

          <div>
            <button
              type="submit"
              disabled={signupSubmitting || signupMutation.isPending}
              aria-busy={signupSubmitting || signupMutation.isPending}
              aria-disabled={signupMutation.isPending}
              className="flex w-full justify-center rounded-md bg-accent px-3 py-1.5 text-sm font-semibold leading-6 text-background shadow-sm hover:bg-accent/80 cursor-pointer"
            >
              {signupMutation.isPending ? "Loading..." : "Sign up"}
            </button>
          </div>
        </form>

        <p className="mt-10 text-center text-sm text-gray-500">
          Already registered?{" "}
          <span
            onClick={switchMode}
            className="font-semibold leading-6 text-accent hover:text-accent/80 cursor-pointer"
          >
            Sign in to your account
          </span>
        </p>
      </div>
    </div>
  );
}
