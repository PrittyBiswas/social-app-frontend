export function getAuthErrorMessage(code: string): string {
  const messages: Record<string, string> = {
    AuthNotReadyError:
      "Firebase is not set up. Add .env.local with your Firebase keys and restart npm run dev.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/user-disabled": "This account has been disabled.",
    "auth/user-not-found": "No account found with this email.",
    "auth/wrong-password": "Incorrect password.",
    "auth/email-already-in-use": "An account already exists with this email.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/invalid-credential": "Invalid email or password.",
    "auth/too-many-requests": "Too many attempts. Please try again later.",
    "auth/popup-closed-by-user": "Sign-in was cancelled.",
    "auth/account-exists-with-different-credential":
      "An account already exists with a different sign-in method.",
    "auth/operation-not-allowed": "This sign-in method is not enabled in Firebase.",
    "auth/network-request-failed": "Network error. Check your connection.",
  };

  return messages[code] ?? "Something went wrong. Please try again.";
}
