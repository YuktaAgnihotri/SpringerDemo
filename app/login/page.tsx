'use client'

import dynamic from "next/dynamic";

// Lazy load the component
const LoginForm = dynamic(() => import("./LoginForm"), {
  loading: () => <p className="text-center p-4">Loading…</p>,
  ssr: false,
});

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <LoginForm />
    </div>
  );
}
