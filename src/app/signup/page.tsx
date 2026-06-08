"use client";

import Link from "next/link";
import { AuthShell } from "@/components/auth/AuthShell";
import { AuthPageGuard } from "@/components/auth/AuthPageGuard";
import { FirebaseSetupNotice } from "@/components/auth/FirebaseSetupNotice";
import { SignupForm } from "@/components/auth/SignupForm";
import { routes } from "@/lib/navigation";

export default function SignupPage() {
  return (
    <AuthPageGuard>
      <AuthShell
        title="Create your account"
        subtitle="Sign up with email or Google"
        footer={
          <>
            Already have an account?{" "}
            <Link href={routes.login} className="font-medium text-bond-400 hover:text-bond-300">
              Sign in
            </Link>
          </>
        }
      >
        <FirebaseSetupNotice />
        <SignupForm />
      </AuthShell>
    </AuthPageGuard>
  );
}
