"use client";

import Link from "next/link";
import { AuthShell } from "@/components/auth/AuthShell";
import { AuthPageGuard } from "@/components/auth/AuthPageGuard";
import { FirebaseSetupNotice } from "@/components/auth/FirebaseSetupNotice";
import { LoginForm } from "@/components/auth/LoginForm";
import { routes } from "@/lib/navigation";

export default function LoginPage() {
  return (
    <AuthPageGuard>
      <AuthShell
        title="Welcome back"
        subtitle="Sign in with email or Google"
        footer={
          <>
            Don&apos;t have an account?{" "}
            <Link href={routes.signup} className="font-medium text-bond-400 hover:text-bond-300">
              Sign up
            </Link>
          </>
        }
      >
        <FirebaseSetupNotice />
        <LoginForm />
      </AuthShell>
    </AuthPageGuard>
  );
}
