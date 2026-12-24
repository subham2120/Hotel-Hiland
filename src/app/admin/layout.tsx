
import type { ReactNode } from "react";
import AdminSidebar from "@/components/admin/layout/AdminSidebar";
import AdminHeader from "@/components/admin/layout/AdminHeader";

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">

      {/* Fixed Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="min-h-screen lg:ml-[260px]">

        {/* Header */}
        <AdminHeader />

        {/* Page Content */}
        <main className="p-6 lg:p-8">
          {children}
        </main>

      </div>
    </div>
  );
}
