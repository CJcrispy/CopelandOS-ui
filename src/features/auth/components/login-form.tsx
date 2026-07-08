"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getApiErrorMessage } from "@/shared/api/errors";
import { useAuth } from "@/features/auth/context/auth-context";
import { LoadingSpinner } from "@/shared/components/loading-spinner";
import { APP_NAME } from "@/shared/constants/navigation";
import { ROUTES } from "@/shared/constants/routes";
import { resolvePostLoginPath } from "@/shared/lib/auth-session";

const loginSchema = z.object({
  username: z.string().trim().min(1, "Username is required.").max(50),
  password: z.string().min(1, "Password is required."),
});

type LoginFormValues = z.infer<typeof loginSchema>;

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isAuthenticated, profileError, clearProfileError, user } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const returnUrl = searchParams.get("returnUrl");

  useEffect(() => {
    if (isAuthenticated && user) {
      router.replace(
        resolvePostLoginPath(returnUrl, { mustChangePassword: user.mustChangePassword }),
      );
    }
  }, [isAuthenticated, returnUrl, router, user]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setError(null);
    clearProfileError();

    try {
      const signedInUser = await login(values);
      router.push(
        resolvePostLoginPath(returnUrl, {
          mustChangePassword: signedInUser.mustChangePassword,
        }),
      );
    } catch (submitError) {
      setError(getApiErrorMessage(submitError, "Unable to sign in. Please try again."));
    }
  };

  return (
    <Card className="w-full max-w-md border-border/60 shadow-lg">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-semibold tracking-tight">
          Sign in to {APP_NAME}
        </CardTitle>
        <CardDescription>
          Sign in with your family username and password.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              autoComplete="username"
              {...register("username")}
            />
            {errors.username ? (
              <p className="text-sm text-destructive">{errors.username.message}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              {...register("password")}
            />
            {errors.password ? (
              <p className="text-sm text-destructive">{errors.password.message}</p>
            ) : null}
          </div>

          {profileError ? (
            <p className="text-sm text-amber-600 dark:text-amber-400">{profileError}</p>
          ) : null}

          {error ? <p className="text-sm text-destructive">{error}</p> : null}

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? <LoadingSpinner size="sm" /> : "Sign in"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          <Link href={ROUTES.home} className="text-primary underline-offset-4 hover:underline">
            Back to home
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}

export function LoginForm() {
  return (
    <Suspense
      fallback={
        <Card className="w-full max-w-md border-border/60 p-8">
          <div className="flex justify-center">
            <LoadingSpinner size="lg" />
          </div>
        </Card>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
