import type { User, Post, Category, Tag, Role } from "@prisma/client";

// 공개 사용자 타입 (비밀번호 제외)
export type PublicUser = Omit<User, "hashedPassword">;

// 게시글 + 관계 포함
export type PostWithRelations = Post & {
  author: Pick<User, "id" | "name" | "email">;
  category: Pick<Category, "id" | "name" | "slug"> | null;
  tags: { tag: Pick<Tag, "id" | "name" | "slug"> }[];
};

// API 응답 타입
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  totalPages: number;
}

// 폼 상태 타입
export interface FormState {
  error?: string;
  success?: boolean;
  message?: string;
}

export { Role };
