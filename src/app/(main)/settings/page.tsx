import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { ProfileForm } from "@/components/forms/ProfileForm";

export const metadata: Metadata = { title: "설정" };

export default async function SettingsPage() {
  const session = await auth();

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">계정 설정</h1>
        <p className="text-gray-500 mt-1">프로필 정보를 수정할 수 있습니다.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4">프로필 정보</h2>
        <ProfileForm
          defaultValues={{
            name: session?.user?.name ?? "",
            email: session?.user?.email ?? "",
          }}
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-1">계정 정보</h2>
        <p className="text-sm text-gray-500 mb-4">계정에 대한 기본 정보입니다.</p>
        <dl className="space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-gray-500">이메일</dt>
            <dd className="font-medium">{session?.user?.email}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-gray-500">역할</dt>
            <dd className="font-medium">{session?.user?.email === "admin@example.com" ? "관리자" : "사용자"}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
