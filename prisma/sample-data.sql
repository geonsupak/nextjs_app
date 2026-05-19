-- ============================================================
-- My Production App - MySQL 샘플 데이터
-- ============================================================
-- 사용법:
--   mysql -u root -p myapp_db < prisma/sample-data.sql
--
-- 주의: prisma db push 또는 prisma migrate dev 실행 후 사용
-- ============================================================

-- 카테고리
INSERT INTO `categories` (`name`, `slug`, `createdAt`) VALUES
  ('기술',          'technology', NOW()),
  ('라이프스타일',  'lifestyle',  NOW()),
  ('여행',          'travel',     NOW()),
  ('음식',          'food',       NOW())
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

-- 태그
INSERT INTO `tags` (`name`, `slug`) VALUES
  ('Next.js',      'nextjs'),
  ('React',        'react'),
  ('TypeScript',   'typescript'),
  ('MySQL',        'mysql'),
  ('Prisma',       'prisma'),
  ('Tailwind CSS', 'tailwind')
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

-- 사용자 (비밀번호: Admin1234! / User1234! - bcrypt 해시)
-- 실제 사용 시 prisma/seed.ts 를 실행하면 자동으로 올바른 해시로 생성됩니다
-- 아래는 참조용 레코드입니다
INSERT INTO `users` (`id`, `name`, `email`, `hashedPassword`, `role`, `createdAt`, `updatedAt`) VALUES
  ('admin001', '관리자',  'admin@example.com', '$2b$12$PLACEHOLDER_HASH_admin', 'ADMIN', NOW(), NOW()),
  ('user001',  '김민준',  'kim@example.com',   '$2b$12$PLACEHOLDER_HASH_user1', 'USER',  NOW(), NOW()),
  ('user002',  '이서연',  'lee@example.com',   '$2b$12$PLACEHOLDER_HASH_user2', 'USER',  NOW(), NOW()),
  ('user003',  '박지호',  'park@example.com',  '$2b$12$PLACEHOLDER_HASH_user3', 'USER',  NOW(), NOW())
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

-- 게시글
INSERT INTO `posts`
  (`title`, `slug`, `content`, `excerpt`, `published`, `viewCount`, `authorId`, `categoryId`, `createdAt`, `updatedAt`)
SELECT
  'Next.js 15 App Router 완전 정복',
  'nextjs-15-app-router-guide',
  '# Next.js 15 App Router 완전 정복\n\nNext.js 15는 App Router를 기본으로 채택하여 서버 컴포넌트와 클라이언트 컴포넌트의 명확한 구분을 제공합니다.\n\n## Server Component (기본)\n\n모든 컴포넌트는 기본적으로 Server Component입니다. 서버에서만 실행되며 번들 크기를 줄여줍니다.\n\n## Client Component\n\n인터랙션이 필요한 경우 "use client" 선언을 추가합니다.',
  'Next.js 15의 App Router 개념과 Server/Client Component 패턴을 실전 예제와 함께 학습합니다.',
  1, 1234, 'admin001', c.id, NOW(), NOW()
FROM `categories` c WHERE c.slug = 'technology'
ON DUPLICATE KEY UPDATE `viewCount` = `viewCount`;

INSERT INTO `posts`
  (`title`, `slug`, `content`, `excerpt`, `published`, `viewCount`, `authorId`, `categoryId`, `createdAt`, `updatedAt`)
SELECT
  'Prisma + MySQL 실전 가이드',
  'prisma-mysql-guide',
  '# Prisma + MySQL 실전 가이드\n\nPrisma는 타입 안전한 ORM으로 MySQL과 완벽하게 호환됩니다.\n\n## 스키마 정의\n\nmodel Post {\n  id        Int      @id @default(autoincrement())\n  title     String\n  content   String   @db.LongText\n}\n\n## CRUD 예제\n\nprisma.post.create(), findMany(), update(), delete() 등을 활용합니다.',
  'Prisma ORM과 MySQL을 함께 사용하는 실전 패턴을 알아봅니다.',
  1, 856, 'user001', c.id, NOW(), NOW()
FROM `categories` c WHERE c.slug = 'technology'
ON DUPLICATE KEY UPDATE `viewCount` = `viewCount`;

INSERT INTO `posts`
  (`title`, `slug`, `content`, `excerpt`, `published`, `viewCount`, `authorId`, `categoryId`, `createdAt`, `updatedAt`)
SELECT
  'Tailwind CSS로 모던 UI 만들기',
  'tailwind-css-modern-ui',
  '# Tailwind CSS로 모던 UI 만들기\n\nTailwind CSS는 유틸리티 퍼스트 CSS 프레임워크입니다.\n\n## 기본 버튼 컴포넌트\n\nbg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg\n\n## 반응형 레이아웃\n\ngrid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
  'Tailwind CSS의 유틸리티 클래스를 활용하여 아름다운 반응형 UI를 빠르게 만드는 방법을 소개합니다.',
  1, 642, 'user002', c.id, NOW(), NOW()
FROM `categories` c WHERE c.slug = 'technology'
ON DUPLICATE KEY UPDATE `viewCount` = `viewCount`;

INSERT INTO `posts`
  (`title`, `slug`, `content`, `excerpt`, `published`, `viewCount`, `authorId`, `categoryId`, `createdAt`, `updatedAt`)
SELECT
  '서울 카페 투어 Best 10',
  'seoul-cafe-tour-best-10',
  '# 서울 카페 투어 Best 10\n\n서울에는 독특하고 아름다운 카페들이 많습니다.\n\n## 1. 성수동 카페거리\n\n성수동은 서울에서 가장 트렌디한 카페 거리입니다.\n\n## 2. 익선동 한옥 카페\n\n전통 한옥을 개조한 카페들이 모여있는 익선동입니다.\n\n## 3. 연남동 경의선 숲길 카페\n\n경의선 숲길을 따라 늘어선 카페들입니다.',
  '서울 구석구석 숨겨진 특색있는 카페들을 소개합니다.',
  1, 3421, 'user003', c.id, NOW(), NOW()
FROM `categories` c WHERE c.slug = 'lifestyle'
ON DUPLICATE KEY UPDATE `viewCount` = `viewCount`;

INSERT INTO `posts`
  (`title`, `slug`, `content`, `excerpt`, `published`, `viewCount`, `authorId`, `categoryId`, `createdAt`, `updatedAt`)
SELECT
  '제주도 3박 4일 여행 완벽 코스',
  'jeju-travel-3nights-4days',
  '# 제주도 3박 4일 여행 완벽 코스\n\n## 1일차: 제주 동쪽 탐방\n\n성산일출봉, 섭지코지, 서귀포 야시장\n\n## 2일차: 서귀포 & 한라산\n\n정방폭포, 협재해수욕장, 애월 카페거리\n\n## 3일차: 제주 서쪽\n\n오설록, 산방산, 용머리 해안\n\n## 4일차: 제주시 & 귀환\n\n동문시장, 고기국수, 공항 출발',
  '제주도를 알차게 즐길 수 있는 3박 4일 완벽 여행 코스를 소개합니다.',
  1, 5678, 'user001', c.id, NOW(), NOW()
FROM `categories` c WHERE c.slug = 'travel'
ON DUPLICATE KEY UPDATE `viewCount` = `viewCount`;

INSERT INTO `posts`
  (`title`, `slug`, `content`, `excerpt`, `published`, `viewCount`, `authorId`, `categoryId`, `createdAt`, `updatedAt`)
SELECT
  'TypeScript 제네릭 마스터하기',
  'typescript-generics-master',
  '# TypeScript 제네릭 마스터하기\n\n제네릭은 TypeScript에서 가장 강력한 기능 중 하나입니다.\n\n## 기본 제네릭\n\nfunction identity<T>(arg: T): T { return arg; }\n\n## 제약 조건\n\ninterface HasLength { length: number; }\nfunction logLength<T extends HasLength>(arg: T): T { ... }\n\n## 유틸리티 타입\n\nOmit, Partial, Required, Readonly',
  'TypeScript 제네릭의 기초부터 고급 패턴까지 실용적인 예제와 함께 알아봅니다.',
  0, 0, 'admin001', c.id, NOW(), NOW()
FROM `categories` c WHERE c.slug = 'technology'
ON DUPLICATE KEY UPDATE `viewCount` = `viewCount`;

-- 게시글-태그 연결
INSERT IGNORE INTO `post_tags` (`postId`, `tagId`)
SELECT p.id, t.id FROM `posts` p, `tags` t
WHERE p.slug = 'nextjs-15-app-router-guide' AND t.slug IN ('nextjs', 'react', 'typescript');

INSERT IGNORE INTO `post_tags` (`postId`, `tagId`)
SELECT p.id, t.id FROM `posts` p, `tags` t
WHERE p.slug = 'prisma-mysql-guide' AND t.slug IN ('mysql', 'prisma');

INSERT IGNORE INTO `post_tags` (`postId`, `tagId`)
SELECT p.id, t.id FROM `posts` p, `tags` t
WHERE p.slug = 'tailwind-css-modern-ui' AND t.slug IN ('tailwind', 'react');

INSERT IGNORE INTO `post_tags` (`postId`, `tagId`)
SELECT p.id, t.id FROM `posts` p, `tags` t
WHERE p.slug = 'typescript-generics-master' AND t.slug IN ('typescript');

SELECT '✅ 샘플 데이터 삽입 완료!' AS message;
SELECT COUNT(*) AS 카테고리수 FROM `categories`;
SELECT COUNT(*) AS 태그수      FROM `tags`;
SELECT COUNT(*) AS 게시글수    FROM `posts`;
