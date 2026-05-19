import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/forms/LoginForm";

export const metadata: Metadata = { title: "로그인" };

export default function LoginPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">로그인</h2>
      <LoginForm />
      <p className="mt-4 text-center text-sm text-gray-600">
        계정이 없으신가요?{" "}
        <Link href="/register" className="text-blue-600 hover:underline font-medium">
          회원가입
        </Link>
      </p>
    </div>
  );
}
