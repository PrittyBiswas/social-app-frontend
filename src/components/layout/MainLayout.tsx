import { TopNav } from "@/components/layout/TopNav";
import { LeftSidebar } from "@/components/layout/LeftSidebar";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { BottomNav } from "@/components/layout/BottomNav";
import { PostComposerProvider } from "@/context/PostComposerContext";

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <PostComposerProvider>
      <div className="min-h-screen bg-slate-950 pb-20 lg:pb-0">
        <TopNav />
        <main className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[240px_1fr_300px]">
          <LeftSidebar />
          <div className="min-w-0">{children}</div>
          <RightSidebar />
        </main>
        <BottomNav />
      </div>
    </PostComposerProvider>
  );
}
