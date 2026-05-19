"use server";

import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { registerSchema } from "@/lib/validations";
import { signIn, signOut } from "@/lib/auth";

export async function registerAction(formData: FormData) {
  const raw = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const result = registerSchema.safeParse(raw);
  if (!result.success) {
    return { error: result.error.errors[0].message };
  }

  const { name, email, password } = result.data;

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) {
    return { error: "이미 사용 중인 이메일입니다" };
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  await db.user.create({
    data: { name, email, hashedPassword },
  });

  redirect("/login");
}

export async function loginAction(formData: FormData) {
  try {
    await signIn("credentials", {
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      redirectTo: "/dashboard",
    });
  } catch {
    return { error: "이메일 또는 비밀번호가 올바르지 않습니다" };
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/" });
}
