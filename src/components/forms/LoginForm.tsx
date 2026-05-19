"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/actions/auth";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(loginAction, null);

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && (
        <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg border border-red-200">
          {state.error}
        </div>
      )}

      <Input
        name="email"
        type="email"
        label="이메일"
        placeholder="admin@example.com"
        required
        disabled={isPending}
      />

      <Input
        name="password"
        type="password"
        label="비밀번호"
        placeholder="••••••••"
        required
        disabled={isPending}
      />

      <Button type="submit" isLoading={isPending} className="w-full" size="lg">
        로그인
      </Button>

      <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-500 space-y-1">
        <p className="font-medium text-gray-700">테스트 계정</p>
        <p>관리자: admin@example.com / Admin1234!</p>
        <p>사용자: kim@example.com / User1234!</p>
      </div>
    </form>
  );
}
