import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/forms/RegisterForm";

export const metadata: Metadata = { title: "회원가입" };

export default function RegisterPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">회원가입</h2>
      <RegisterForm />
      <p className="mt-4 text-center text-sm text-gray-600">
        이미 계정이 있으신가요?{" "}
        <Link href="/login" className="text-blue-600 hover:underline font-medium">
          로그인
        </Link>
      </p>
    </div>
  );
}
