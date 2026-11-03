'use client';

import { useActionState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { authAction } from '@/features/auth/action';
import { AUTH_INTENT } from '@/features/auth/constants';
import { registerSchema } from '@/features/auth/client.schema';
import { BrandLogo } from '@/components/brand-logo';

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(authAction, {});

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { email: '', password: '', name: '' },
  });

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#151515] px-4 py-12 font-sans selection:bg-[#faff69] selection:text-[#151515]">
      <Link href="/" className="flex items-center gap-2 mb-8 group">
        <BrandLogo size={32} withWordmark wordmarkClassName="text-2xl" />
      </Link>

      <Card className="w-full max-w-md border border-[#3a3a3a] bg-[#1f1f1c] text-[#ffffff] rounded-[8px] shadow-none">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-[#ffffff]">Create Developer Account</CardTitle>
          <CardDescription className="text-sm text-[#a0a0a0]">Start provisioning serverless PostgreSQL projects with zero setup fees</CardDescription>
        </CardHeader>
        <CardContent>
          {state.error && (
            <div className="bg-destructive/10 text-destructive text-sm rounded-lg px-4 py-3 mb-4">
              {state.error}
            </div>
          )}

          <form
            action={formAction}
            noValidate
            onSubmitCapture={async (e) => {
              const ok = await form.trigger(undefined, { shouldFocus: true });
              if (!ok) e.preventDefault();
            }}
            className="space-y-4"
          >
            <FieldGroup>
              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid} className="space-y-1.5">
                    <FieldLabel htmlFor="register-name" className="text-xs font-mono tracking-wider text-[#a0a0a0] uppercase">Name</FieldLabel>
                    <Input
                      {...field}
                      id="register-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Jane Developer"
                      aria-invalid={fieldState.invalid}
                      className="h-10 rounded-[4px] border border-[#414141] bg-[#151515] px-3 font-mono text-sm text-[#ffffff] placeholder:text-[#a0a0a0]/60 focus-visible:border-[#faff69] focus-visible:ring-0"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid} className="space-y-1.5">
                    <FieldLabel htmlFor="register-email" className="text-xs font-mono tracking-wider text-[#a0a0a0] uppercase">Email</FieldLabel>
                    <Input
                      {...field}
                      id="register-email"
                      type="email"
                      autoComplete="email"
                      placeholder="developer@example.com"
                      aria-invalid={fieldState.invalid}
                      className="h-10 rounded-[4px] border border-[#414141] bg-[#151515] px-3 font-mono text-sm text-[#ffffff] placeholder:text-[#a0a0a0]/60 focus-visible:border-[#faff69] focus-visible:ring-0"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid} className="space-y-1.5">
                    <FieldLabel htmlFor="register-password" className="text-xs font-mono tracking-wider text-[#a0a0a0] uppercase">Password</FieldLabel>
                    <Input
                      {...field}
                      id="register-password"
                      type="password"
                      autoComplete="new-password"
                      placeholder="••••••••••••"
                      aria-invalid={fieldState.invalid}
                      className="h-10 rounded-[4px] border border-[#414141] bg-[#151515] px-3 font-mono text-sm text-[#ffffff] placeholder:text-[#a0a0a0]/60 focus-visible:border-[#faff69] focus-visible:ring-0"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>

            <Button
              type="submit"
              name="intent"
              value={AUTH_INTENT.REGISTER}
              disabled={isPending}
              size="lg"
              className="h-10 w-full rounded-[8px] bg-[#faff69] font-semibold text-[#151515] hover:bg-[#fbff46] transition-colors"
            >
              {isPending ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#3a3a3a]" />
            </div>
            <div className="relative flex justify-center text-xs font-mono uppercase tracking-wider text-[#a0a0a0] bg-[#1f1f1c] px-3">
              or continue with
            </div>
          </div>

          <div className="space-y-3">
            <Button variant="outline" size="lg" className="h-10 w-full rounded-[8px] border border-[#3a3a3a] bg-[#151515] text-[#e5e7eb] hover:bg-[#282828] hover:text-[#ffffff] transition-colors" asChild>
              <a
                href={`${process.env.NEXT_PUBLIC_API_URL}/auth/google`}
                className="inline-flex items-center justify-center gap-2 text-sm"
              >
                <svg className="size-4 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Continue with Google
              </a>
            </Button>

            <Button variant="outline" size="lg" className="h-10 w-full rounded-[8px] border border-[#3a3a3a] bg-[#151515] text-[#e5e7eb] hover:bg-[#282828] hover:text-[#ffffff] transition-colors" asChild>
              <a
                href={`${process.env.NEXT_PUBLIC_API_URL}/auth/github`}
                className="inline-flex items-center justify-center gap-2 text-sm"
              >
                <svg
                  className="size-4 shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                Continue with GitHub
              </a>
            </Button>
          </div>

          <p className="text-center text-xs font-mono text-[#a0a0a0] mt-6">
            Already have an account?{' '}
            <Link
              href="/login"
              className="text-[#faff69] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
