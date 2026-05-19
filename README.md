# My Production App

Next.js 15 + Prisma + MySQL (Docker) 실전 프로젝트

## 기술 스택

| 분류 | 기술 |
|------|------|
| 프레임워크 | Next.js 15 (App Router) |
| 언어 | TypeScript |
| 스타일 | Tailwind CSS |
| ORM | Prisma |
| 데이터베이스 | MySQL 8.0 (Docker) |
| 인증 | NextAuth.js |
| DB 관리 UI | Adminer |

---

## 프로젝트 구조

```
my-production-app/
├── src/
│   ├── app/
│   │   ├── (auth)/              # 인증 그룹 — URL에 포함되지 않음
│   │   │   ├── layout.tsx       # 인증 전용 레이아웃
│   │   │   ├── login/page.tsx
│   │   │   └── register/page.tsx
│   │   ├── (main)/              # 로그인 필요 그룹
│   │   │   ├── layout.tsx       # 사이드바 포함 레이아웃
│   │   │   ├── dashboard/       # page.tsx, loading.tsx, error.tsx
│   │   │   └── settings/page.tsx
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/route.ts
│   │   │   └── posts/[id]/route.ts
│   │   ├── actions/             # Server Actions
│   │   │   ├── auth.ts
│   │   │   └── posts.ts
│   │   └── posts/[slug]/page.tsx
│   ├── components/
│   │   ├── ui/                  # Button, Input, Card, PostCard, StatsCard
│   │   ├── forms/               # LoginForm, RegisterForm, ProfileForm
│   │   └── layouts/             # Header, Sidebar
│   ├── lib/
│   │   ├── db.ts                # Prisma 클라이언트 (싱글톤)
│   │   ├── auth.ts              # NextAuth 설정
│   │   ├── utils.ts             # 유틸리티 함수
│   │   └── validations.ts       # Zod 스키마
│   ├── hooks/
│   │   └── useDebounce.ts
│   └── types/
│       └── index.ts
├── prisma/
│   ├── schema.prisma            # MySQL 스키마 정의
│   ├── seed.ts                  # 샘플 데이터 (TypeScript)
│   ├── init.sql                 # Docker 초기화 SQL
│   └── sample-data.sql          # 순수 SQL 샘플 데이터
├── docker-compose.yml
├── .env                         # Prisma CLI 전용 (git 제외)
├── .env.local                   # Next.js 앱 전용 (git 제외)
└── .env.example                 # 팀 공유용 템플릿 (git 포함)
```

---

## 최초 실행 가이드

### 사전 요구사항

- Node.js 18 이상
- Docker Desktop 또는 Docker Engine + Compose

---

### Step 1 — 환경 변수 설정

`.env.example`을 참고하여 두 파일을 작성합니다.

```bash
cp .env.example .env.local
```

`.env.local` 내용 (본인 값으로 변경):

```env
MYSQL_ROOT_PASSWORD=루트_비밀번호
MYSQL_DATABASE=myapp_db
MYSQL_USER=사용자명
MYSQL_PASSWORD=앱_비밀번호

# 위 값을 직접 입력 (변수 참조 불가)
DATABASE_URL="mysql://사용자명:앱_비밀번호@localhost:3306/myapp_db"

NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET=시크릿값        # openssl rand -base64 32
```

`.env` 파일 (Prisma CLI 전용):

```env
DATABASE_URL="mysql://사용자명:앱_비밀번호@localhost:3306/myapp_db"
```

> **중요:** `.env`와 `.env.local`은 git에 커밋되지 않습니다.
> 비밀번호에 특수문자(`#`, `!` 등)가 있으면 DATABASE_URL에서 반드시 URL 인코딩해야 합니다.
> 예) `Str0ng!App#2024` → `Str0ng%21App%232024`
>
> | 문자 | 인코딩 |
> |------|--------|
> | `!`  | `%21`  |
> | `#`  | `%23`  |
> | `$`  | `%24`  |
> | `%`  | `%25`  |
> | `@`  | `%40`  |

---

### Step 2 — Docker MySQL 실행

```bash
docker compose up -d
```

상태 확인 (healthy 가 될 때까지 대기):

```bash
docker compose ps
```

---

### Step 3 — 패키지 설치

```bash
npm install
```

---

### Step 4 — Prisma 클라이언트 생성

```bash
npm run db:generate
```

`schema.prisma`를 읽어 TypeScript 타입이 포함된 클라이언트를 생성합니다.

---

### Step 5 — DB 스키마 적용 (테이블 생성)

```bash
npm run db:push
```

---

### Step 6 — 샘플 데이터 삽입

```bash
npm run db:seed
```

삽입되는 데이터:

| 종류 | 내용 |
|------|------|
| 카테고리 | 기술, 라이프스타일, 여행, 음식 |
| 태그 | Next.js, React, TypeScript, MySQL, Prisma, Tailwind CSS |
| 사용자 | 관리자 1명, 일반 사용자 3명 |
| 게시글 | 6개 (발행 5개, 임시저장 1개) |

---

### Step 7 — 개발 서버 실행

```bash
npm run dev
```

---

### 전체 명령어 한 번에

```bash
docker compose up -d
npm install && npm run db:generate && npm run db:push && npm run db:seed && npm run dev
```

---

## 접속 정보

| 서비스 | 주소 |
|--------|------|
| Next.js 앱 | http://localhost:3000 |
| Adminer (DB 관리) | http://localhost:8080 |

**Adminer 로그인:**

| 항목 | 값 |
|------|----|
| 서버 | `mysql` |
| 사용자 | `.env.local`의 `MYSQL_USER` |
| 비밀번호 | `.env.local`의 `MYSQL_PASSWORD` |
| 데이터베이스 | `myapp_db` |

**테스트 계정:**

| 역할 | 이메일 | 비밀번호 |
|------|--------|----------|
| 관리자 | admin@example.com | Admin1234! |
| 사용자 | kim@example.com | User1234! |
| 사용자 | lee@example.com | User1234! |
| 사용자 | park@example.com | User1234! |

---

## 자주 쓰는 명령어

```bash
# DB 관리
npm run db:push       # 스키마 변경 사항 반영
npm run db:seed       # 샘플 데이터 재삽입
npm run db:generate   # Prisma 클라이언트 재생성
npm run db:studio     # Prisma Studio 실행 (http://localhost:5555)

# Docker
docker compose up -d          # 백그라운드 실행
docker compose down           # 컨테이너 중지
docker compose down -v        # 컨테이너 + 데이터 완전 삭제
docker compose logs mysql     # MySQL 로그 확인
docker compose ps             # 컨테이너 상태 확인
```

---

## 환경 변수 파일 역할

| 파일 | git 커밋 | 읽는 주체 | 용도 |
|------|----------|-----------|------|
| `.env` | ❌ | Prisma CLI | `db:push`, `db:seed` 등 CLI 명령 |
| `.env.local` | ❌ | Next.js, Docker | 앱 실행, 컨테이너 환경변수 |
| `.env.example` | ✅ | 사람 | 어떤 변수가 필요한지 안내 |

> Next.js는 `.env.local`을 자동으로 읽지만 Prisma CLI는 `.env`만 읽습니다.
> 따라서 `DATABASE_URL`은 두 파일 모두에 작성해야 합니다.

---

## 트러블슈팅

### `Cannot find module 'autoprefixer'`

Tailwind CSS가 의존하는 `autoprefixer`가 없는 경우입니다.

```bash
npm install autoprefixer --save-dev
```

---

### `The "MYSQL_*" variable is not set` (docker compose 경고)

`docker-compose.yml`의 `${VAR}` 치환은 `.env` 파일만 읽습니다.
`env_file`로 `.env.local`을 직접 전달하도록 수정하면 해결됩니다.
현재 프로젝트는 이미 `env_file` 방식으로 설정되어 있습니다.

---

### `Environment variable not found: DATABASE_URL` (Prisma)

Prisma CLI는 `.env.local`을 읽지 못합니다. `.env` 파일에 `DATABASE_URL`을 추가합니다.

```env
# .env
DATABASE_URL="mysql://사용자명:비밀번호@localhost:3306/myapp_db"
```

---

### `invalid port number in database URL` (Prisma)

비밀번호에 `#`, `!` 등 URL 특수문자가 포함된 경우입니다.
`DATABASE_URL`에서 해당 문자를 URL 인코딩합니다.

```
# 잘못된 예
DATABASE_URL="mysql://user:Pass#1234@localhost:3306/db"
                              ↑ #이 URL fragment로 해석됨

# 올바른 예
DATABASE_URL="mysql://user:Pass%231234@localhost:3306/db"
```

---

### `dependency mysql failed to start` (docker compose)

healthcheck의 `["CMD", ...]` 형식은 shell을 거치지 않아 환경변수가 확장되지 않습니다.
`["CMD-SHELL", ...]` 형식으로 변경해야 합니다.

```yaml
# 잘못된 예
test: ["CMD", "mysqladmin", "ping", "--password=$$MYSQL_ROOT_PASSWORD"]

# 올바른 예
test: ["CMD-SHELL", "mysqladmin ping -h localhost -u root --password=$$MYSQL_ROOT_PASSWORD"]
```
