import type { Metadata } from "next";
import Link from "next/link";
import AuthModal from "../components/AuthModal";

export const metadata: Metadata = {
  title: "Sign in | BytNext",
  description: "Sign in or create your BytNext account.",
};

export default function SignInPage() {
  return (
    <main className="auth-route">
      <header className="auth-route-header">
        <Link href="/" className="auth-route-brand">BytNext</Link>
        <Link href="/" className="auth-route-home">Back to home</Link>
      </header>
      <AuthModal initialOpen showTrigger={false} closeToHome />
    </main>
  );
}
