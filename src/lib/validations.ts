import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "이름은 2자 이상이어야 합니다").max(50),
  email: z.string().email("올바른 이메일 형식이 아닙니다"),
  password: z
    .string()
    .min(8, "비밀번호는 8자 이상이어야 합니다")
    .regex(/[A-Z]/, "대문자를 포함해야 합니다")
    .regex(/[0-9]/, "숫자를 포함해야 합니다"),
});

export const loginSchema = z.object({
  email: z.string().email("올바른 이메일 형식이 아닙니다"),
  password: z.string().min(1, "비밀번호를 입력해 주세요"),
});

export const postSchema = z.object({
  title: z.string().min(1, "제목을 입력해 주세요").max(200, "제목은 200자 이하여야 합니다"),
  slug: z.string().min(1),
  content: z.string().min(10, "내용은 10자 이상이어야 합니다"),
  excerpt: z.string().max(300).optional(),
  published: z.boolean().optional().default(false),
  categoryId: z.number().int().positive().optional(),
});

export const profileSchema = z.object({
  name: z.string().min(2, "이름은 2자 이상이어야 합니다").max(50),
  email: z.string().email("올바른 이메일 형식이 아닙니다"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type PostInput = z.infer<typeof postSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
