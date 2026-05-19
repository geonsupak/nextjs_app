"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface ProfileFormProps {
  defaultValues: { name: string; email: string };
}

export function ProfileForm({ defaultValues }: ProfileFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    await new Promise((r) => setTimeout(r, 800));
    setIsLoading(false);
    setMessage({ type: "success", text: "프로필이 업데이트되었습니다." });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {message && (
        <div
          className={`px-4 py-3 rounded-lg text-sm border ${
            message.type === "success"
              ? "bg-green-50 text-green-700 border-green-200"
              : "bg-red-50 text-red-700 border-red-200"
          }`}
        >
          {message.text}
        </div>
      )}

      <Input
        name="name"
        label="이름"
        defaultValue={defaultValues.name}
        required
        disabled={isLoading}
      />

      <Input
        name="email"
        type="email"
        label="이메일"
        defaultValue={defaultValues.email}
        required
        disabled={isLoading}
      />

      <Button type="submit" isLoading={isLoading}>
        저장하기
      </Button>
    </form>
  );
}
