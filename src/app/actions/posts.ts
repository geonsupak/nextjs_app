"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { postSchema } from "@/lib/validations";
import { slugify } from "@/lib/utils";

export async function createPostAction(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "로그인이 필요합니다" };
  }

  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const excerpt = formData.get("excerpt") as string;
  const categoryId = formData.get("categoryId") as string;
  const published = formData.get("published") === "true";

  const slug = slugify(title) + "-" + Date.now();

  const result = postSchema.safeParse({ title, slug, content, excerpt, published, categoryId: categoryId ? Number(categoryId) : undefined });
  if (!result.success) {
    return { error: result.error.errors[0].message };
  }

  const post = await db.post.create({
    data: {
      title,
      slug,
      content,
      excerpt: excerpt || null,
      published,
      authorId: session.user.id as string,
      categoryId: categoryId ? Number(categoryId) : null,
    },
  });

  revalidatePath("/posts");
  revalidatePath("/dashboard");
  redirect(`/posts/${post.slug}`);
}

export async function updatePostAction(id: number, formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "로그인이 필요합니다" };
  }

  const post = await db.post.findUnique({ where: { id } });
  if (!post || post.authorId !== session.user.id) {
    return { error: "수정 권한이 없습니다" };
  }

  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const excerpt = formData.get("excerpt") as string;
  const published = formData.get("published") === "true";

  await db.post.update({
    where: { id },
    data: { title, content, excerpt: excerpt || null, published },
  });

  revalidatePath(`/posts/${post.slug}`);
  revalidatePath("/posts");
  revalidatePath("/dashboard");

  return { success: true };
}

export async function deletePostAction(id: number) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "로그인이 필요합니다" };
  }

  const post = await db.post.findUnique({ where: { id } });
  if (!post || post.authorId !== session.user.id) {
    return { error: "삭제 권한이 없습니다" };
  }

  await db.post.delete({ where: { id } });

  revalidatePath("/posts");
  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function togglePublishAction(id: number) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "로그인이 필요합니다" };
  }

  const post = await db.post.findUnique({ where: { id } });
  if (!post || post.authorId !== session.user.id) {
    return { error: "권한이 없습니다" };
  }

  await db.post.update({
    where: { id },
    data: { published: !post.published },
  });

  revalidatePath("/posts");
  revalidatePath("/dashboard");
  return { success: true, published: !post.published };
}
