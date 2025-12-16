import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex items-center justify-center">
      <SignIn
        forceRedirectUrl="/dashboard"
        fallbackRedirectUrl="/"
      />
    </div>
  );
}
