import Link from "next/link";
import type { Session } from "next-auth";
import { logoutAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/Button";

interface HeaderProps {
  session?: Session | null;
}

export function Header({ session }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
          My App
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
          <Link href="/posts" className="hover:text-gray-900 transition-colors">게시글</Link>
          {session && (
            <>
              <Link href="/dashboard" className="hover:text-gray-900 transition-colors">대시보드</Link>
              <Link href="/settings" className="hover:text-gray-900 transition-colors">설정</Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {session ? (
            <>
              <span className="text-sm text-gray-600 hidden md:block">{session.user?.name}</span>
              <form action={logoutAction}>
                <Button variant="secondary" size="sm" type="submit">로그아웃</Button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">로그인</Button>
              </Link>
              <Link href="/register">
                <Button size="sm">회원가입</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
