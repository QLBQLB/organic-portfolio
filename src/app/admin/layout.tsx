"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [authed, setAuthed] = useState<boolean | null>(null);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) {
      setAuthed(false);
      return;
    }

    fetch("/api/auth/verify")
      .then((res) => {
        if (res.ok) {
          setAuthed(true);
        } else {
          router.replace("/admin/login");
        }
      })
      .catch(() => {
        router.replace("/admin/login");
      });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoginPage, router]);

  // Login page: render without sidebar
  if (isLoginPage) {
    return <>{children}</>;
  }

  // Loading state
  if (authed === null) {
    return (
      <div className="min-h-screen organic-bg flex items-center justify-center">
        <div className="text-[var(--color-text-muted)]">加载中...</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[var(--color-cream)]">
      <AdminSidebar />
      <main className="flex-1 p-8 overflow-auto">{children}</main>
    </div>
  );
}
