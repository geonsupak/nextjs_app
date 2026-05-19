"use client";

import { useActionState } from "react";
import { registerAction } from "@/app/actions/auth";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function RegisterForm() {
  const [state, formAction, isPending] = useActionState(registerAction, null);

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && (
        <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg border border-red-200">
          {state.error}
        </div>
      )}

      <Input
        name="name"
        type="text"
        label="이름"
        placeholder="홍길동"
        required
        disabled={isPending}
      />

      <Input
        name="email"
        type="email"
        label="이메일"
        placeholder="hong@example.com"
        required
        disabled={isPending}
      />

      <Input
        name="password"
        type="password"
        label="비밀번호"
        placeholder="8자 이상 입력"
        required
        disabled={isPending}
      />

      <Button type="submit" isLoading={isPending} className="w-full" size="lg">
        회원가입
      </Button>
    </form>
  );
}
