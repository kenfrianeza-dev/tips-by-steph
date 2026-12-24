"use client";

import { useActionState } from "react";
import Link from "next/link";
import { cn } from "@/app/utils";
import { AlertCircleIcon } from "lucide-react";
import { Button } from "@/app/_components/ui/button";
import { Spinner } from "@/app/_components/ui/spinner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import { Input } from "@/app/_components/ui/input";
import { Label } from "@/app/_components/ui/label";
import { login } from "@/app/auth-actions/actions";
import { Alert, AlertTitle } from "@/app/_components/ui/alert";

function LoginForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [state, action, isPending] = useActionState(login, undefined);

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="bg-white dark:bg-secondary/25 dark:backdrop-blur-2xl text-card-foreground">
        <CardHeader className="space-y-2">
          <CardTitle className="text-3xl font-bold">Staff sign in</CardTitle>
          <CardDescription className="text-base">
            Use your shop account to manage visits and loyalty.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={action} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Your email"
                className="h-10 bg-white dark:bg-secondary/50"
                required
              />
              {state?.errors?.email && (
                <p className="text-sm text-destructive">{state.errors.email}</p>
              )}
            </div>

            <div className="">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-sm font-medium">
                  Password
                </Label>
                <Link
                  href="#"
                  className="text-xs text-primary hover:text-primary/90 font-medium transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                className="h-10 bg-white dark:bg-secondary/50"
                required
              />
              {state?.errors?.password && (
                <p className="text-sm text-destructive">{state.errors.password}</p>
              )}
            </div>

            {state?.message && (
              <Alert variant="destructive" className="bg-destructive/15 border-0 text-red-400">
                <AlertCircleIcon />
                <AlertTitle>
                  {state.message}
                </AlertTitle>
              </Alert>
            )}

            <Button
              type="submit"
              disabled={isPending}
              className="w-full h-10 font-medium rounded-lg transition-colors"
            >
              {isPending ? <Spinner data-icon="inline-start" /> : null}
              {isPending ? "Signing In..." : "Sign In"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="text-center space-y-4">
        <p className="text-xs text-muted-foreground leading-relaxed">
          By signing in, you agree to our{" "}
          <Link
            href="#"
            className="text-primary hover:text-primary/90 underline"
          >
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link
            href="#"
            className="text-primary hover:text-primary/90 underline"
          >
            Privacy Policy
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginForm;