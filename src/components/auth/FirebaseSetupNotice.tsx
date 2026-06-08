"use client";

import { useAuth } from "@/context/AuthContext";

export function FirebaseSetupNotice() {
  const { isConfigured } = useAuth();

  if (isConfigured) return null;

  return (
    <div className="mb-4 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-3 text-xs leading-relaxed text-indigo-200">
      <p className="font-semibold text-indigo-300">✨ Mock Auth Mode Active</p>
      <p className="mt-1 text-indigo-200/90">
        Firebase is not configured. Google Sign-In and Email Forms will run in **mock mode** so you can log in and test the app with any values.
      </p>
    </div>
  );
}

