import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // 카테고리 생성
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "technology" },
      update: {},
      create: { name: "기술", slug: "technology" },
    }),
    prisma.category.upsert({
      where: { slug: "lifestyle" },
      update: {},
      create: { name: "라이프스타일", slug: "lifestyle" },
    }),
    prisma.category.upsert({
      where: { slug: "travel" },
      update: {},
      create: { name: "여행", slug: "travel" },
    }),
    prisma.category.upsert({
      where: { slug: "food" },
      update: {},
      create: { name: "음식", slug: "food" },
    }),
  ]);
  console.log(`✅ Created ${categories.length} categories`);

  // 태그 생성
  const tags = await Promise.all([
    prisma.tag.upsert({ where: { slug: "nextjs" }, update: {}, create: { name: "Next.js", slug: "nextjs" } }),
    prisma.tag.upsert({ where: { slug: "react" }, update: {}, create: { name: "React", slug: "react" } }),
    prisma.tag.upsert({ where: { slug: "typescript" }, update: {}, create: { name: "TypeScript", slug: "typescript" } }),
    prisma.tag.upsert({ where: { slug: "mysql" }, update: {}, create: { name: "MySQL", slug: "mysql" } }),
    prisma.tag.upsert({ where: { slug: "prisma" }, update: {}, create: { name: "Prisma", slug: "prisma" } }),
    prisma.tag.upsert({ where: { slug: "tailwind" }, update: {}, create: { name: "Tailwind CSS", slug: "tailwind" } }),
  ]);
  console.log(`✅ Created ${tags.length} tags`);

  // 관리자 계정 생성
  const adminPassword = await bcrypt.hash("Admin1234!", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      name: "관리자",
      email: "admin@example.com",
      hashedPassword: adminPassword,
      role: Role.ADMIN,
    },
  });
  console.log(`✅ Created admin: ${admin.email}`);

  // 일반 사용자 생성
  const userPassword = await bcrypt.hash("User1234!", 12);
  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: "kim@example.com" },
      update: {},
      create: {
        name: "김민준",
        email: "kim@example.com",
        hashedPassword: userPassword,
        role: Role.USER,
      },
    }),
    prisma.user.upsert({
      where: { email: "lee@example.com" },
      update: {},
      create: {
        name: "이서연",
        email: "lee@example.com",
        hashedPassword: userPassword,
        role: Role.USER,
      },
    }),
    prisma.user.upsert({
      where: { email: "park@example.com" },
      update: {},
      create: {
        name: "박지호",
        email: "park@example.com",
        hashedPassword: userPassword,
        role: Role.USER,
      },
    }),
  ]);
  console.log(`✅ Created ${users.length} users`);

  // 게시글 샘플 데이터
  const postsData = [
    {
      title: "Next.js 15 App Router 완전 정복",
      slug: "nextjs-15-app-router-guide",
      content: `# Next.js 15 App Router 완전 정복

Next.js 15는 App Router를 기본으로 채택하여 서버 컴포넌트와 클라이언트 컴포넌트의 명확한 구분을 제공합니다.

## Server Component (기본)

모든 컴포넌트는 기본적으로 Server Component입니다. 서버에서만 실행되며 번들 크기를 줄여줍니다.

\`\`\`tsx
// 서버에서 직접 DB 조회
import { db } from "@/lib/db";

export default async function PostsPage() {
  const posts = await db.post.findMany();
  return <div>{posts.map(p => <div key={p.id}>{p.title}</div>)}</div>;
}
\`\`\`

## Client Component

인터랙션이 필요한 경우 "use client" 선언을 추가합니다.

\`\`\`tsx
"use client";
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}
\`\`\`

## 결론

App Router를 활용하면 더 빠르고 SEO 친화적인 웹 앱을 만들 수 있습니다.`,
      excerpt: "Next.js 15의 App Router 개념과 Server/Client Component 패턴을 실전 예제와 함께 학습합니다.",
      published: true,
      viewCount: 1234,
      authorId: admin.id,
      categoryId: categories[0].id,
      tagIds: [tags[0].id, tags[1].id, tags[2].id],
    },
    {
      title: "Prisma + MySQL 실전 가이드",
      slug: "prisma-mysql-guide",
      content: `# Prisma + MySQL 실전 가이드

Prisma는 타입 안전한 ORM으로 MySQL과 완벽하게 호환됩니다.

## 스키마 정의

\`\`\`prisma
model Post {
  id        Int      @id @default(autoincrement())
  title     String
  content   String   @db.LongText
  createdAt DateTime @default(now())
  author    User     @relation(fields: [authorId], references: [id])
  authorId  String
}
\`\`\`

## CRUD 예제

\`\`\`typescript
// 생성
const post = await prisma.post.create({
  data: { title: "새 글", content: "내용", authorId: userId },
});

// 조회
const posts = await prisma.post.findMany({
  include: { author: true },
  orderBy: { createdAt: "desc" },
});

// 수정
await prisma.post.update({
  where: { id: post.id },
  data: { title: "수정된 제목" },
});

// 삭제
await prisma.post.delete({ where: { id: post.id } });
\`\`\``,
      excerpt: "Prisma ORM과 MySQL을 함께 사용하는 실전 패턴을 알아봅니다.",
      published: true,
      viewCount: 856,
      authorId: users[0].id,
      categoryId: categories[0].id,
      tagIds: [tags[3].id, tags[4].id],
    },
    {
      title: "Tailwind CSS로 모던 UI 만들기",
      slug: "tailwind-css-modern-ui",
      content: `# Tailwind CSS로 모던 UI 만들기

Tailwind CSS는 유틸리티 퍼스트 CSS 프레임워크입니다.

## 기본 버튼 컴포넌트

\`\`\`tsx
export function Button({ children, variant = "primary" }) {
  const styles = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800",
    danger: "bg-red-600 hover:bg-red-700 text-white",
  };

  return (
    <button className={\`px-4 py-2 rounded-lg font-medium transition-colors \${styles[variant]}\`}>
      {children}
    </button>
  );
}
\`\`\`

## 반응형 레이아웃

\`\`\`tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {items.map(item => (
    <div key={item.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
      <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
      <p className="mt-2 text-gray-600 text-sm">{item.excerpt}</p>
    </div>
  ))}
</div>
\`\`\``,
      excerpt: "Tailwind CSS의 유틸리티 클래스를 활용하여 아름다운 반응형 UI를 빠르게 만드는 방법을 소개합니다.",
      published: true,
      viewCount: 642,
      authorId: users[1].id,
      categoryId: categories[0].id,
      tagIds: [tags[5].id, tags[1].id],
    },
    {
      title: "서울 카페 투어 Best 10",
      slug: "seoul-cafe-tour-best-10",
      content: `# 서울 카페 투어 Best 10

서울에는 독특하고 아름다운 카페들이 많습니다. 이번에는 꼭 가봐야 할 카페 10곳을 소개합니다.

## 1. 성수동 카페거리

성수동은 서울에서 가장 트렌디한 카페 거리입니다. 공장을 개조한 독특한 인테리어의 카페들이 즐비합니다.

## 2. 익선동 한옥 카페

전통 한옥을 개조한 카페들이 모여있는 익선동은 고즈넉한 분위기를 즐길 수 있는 곳입니다.

## 3. 연남동 경의선 숲길 카페

경의선 숲길을 따라 늘어선 카페들은 봄에는 벚꽃, 가을에는 단풍과 함께 즐길 수 있습니다.`,
      excerpt: "서울 구석구석 숨겨진 특색있는 카페들을 소개합니다. 혼자서도, 데이트로도 완벽한 공간들입니다.",
      published: true,
      viewCount: 3421,
      authorId: users[2].id,
      categoryId: categories[1].id,
      tagIds: [],
    },
    {
      title: "제주도 3박 4일 여행 완벽 코스",
      slug: "jeju-travel-3nights-4days",
      content: `# 제주도 3박 4일 여행 완벽 코스

## 1일차: 제주 동쪽 탐방

- 오전: 성산일출봉 (일출 명소, 세계자연유산)
- 점심: 성산 근처 해산물 식당
- 오후: 섭지코지 & 유채꽃밭
- 저녁: 서귀포 시장 야시장

## 2일차: 서귀포 & 한라산

- 오전: 정방폭포 & 천지연폭포
- 점심: 흑돼지 구이
- 오후: 한림공원 & 협재해수욕장
- 저녁: 애월 카페거리

## 3일차: 제주 서쪽

- 오전: 오설록 티 뮤지엄
- 점심: 제주 국수
- 오후: 산방산 & 용머리 해안
- 저녁: 제주 돔베고기

## 4일차: 제주시 & 귀환

- 오전: 제주 동문시장
- 점심: 고기국수
- 오후: 공항 출발`,
      excerpt: "제주도를 알차게 즐길 수 있는 3박 4일 완벽 여행 코스를 소개합니다.",
      published: true,
      viewCount: 5678,
      authorId: users[0].id,
      categoryId: categories[2].id,
      tagIds: [],
    },
    {
      title: "TypeScript 제네릭 마스터하기",
      slug: "typescript-generics-master",
      content: `# TypeScript 제네릭 마스터하기

제네릭은 TypeScript에서 가장 강력한 기능 중 하나입니다.

## 기본 제네릭

\`\`\`typescript
function identity<T>(arg: T): T {
  return arg;
}

const result = identity<string>("hello"); // string
const num = identity<number>(42);         // number
\`\`\`

## 제약 조건

\`\`\`typescript
interface HasLength {
  length: number;
}

function logLength<T extends HasLength>(arg: T): T {
  console.log(arg.length);
  return arg;
}

logLength("hello");    // ✅
logLength([1, 2, 3]);  // ✅
logLength(42);         // ❌ number에는 length 없음
\`\`\`

## 유틸리티 타입

\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

type PublicUser = Omit<User, "password">;
type PartialUser = Partial<User>;
type RequiredUser = Required<User>;
type ReadonlyUser = Readonly<User>;
\`\`\``,
      excerpt: "TypeScript 제네릭의 기초부터 고급 패턴까지 실용적인 예제와 함께 알아봅니다.",
      published: false,
      viewCount: 0,
      authorId: admin.id,
      categoryId: categories[0].id,
      tagIds: [tags[2].id],
    },
  ];

  for (const postData of postsData) {
    const { tagIds, ...data } = postData;
    const post = await prisma.post.upsert({
      where: { slug: data.slug },
      update: {},
      create: {
        ...data,
        tags: {
          create: tagIds.map((tagId) => ({ tagId })),
        },
      },
    });
    console.log(`✅ Created post: "${post.title}"`);
  }

  console.log("\n🎉 Seeding completed!");
  console.log("\n📋 테스트 계정:");
  console.log("  관리자 - admin@example.com / Admin1234!");
  console.log("  사용자 - kim@example.com / User1234!");
  console.log("  사용자 - lee@example.com / User1234!");
  console.log("  사용자 - park@example.com / User1234!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
