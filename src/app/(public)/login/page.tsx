import type { Metadata } from "next";

import { LoginForm } from "@/features/auth/components/login-form";
import { PageContainer } from "@/shared/components/page-container";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function LoginPage() {
  return (
    <PageContainer className="flex min-h-[calc(100vh-8rem)] items-center justify-center py-12">
      <LoginForm />
    </PageContainer>
  );
}
