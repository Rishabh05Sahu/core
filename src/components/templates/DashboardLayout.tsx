import { Sidebar } from "../organisms/Sidebar";

export const DashboardLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <div className="min-h-screen bg-[#101010] flex items-center justify-center p-6">
      <div className="flex w-full max-w-6xl bg-background rounded-[32px] shadow-lg overflow-hidden">
        <Sidebar />
        <main className="flex-1 px-8 py-6 bg-[#F7F7F7]">
          {children}
        </main>
      </div>
    </div>
  );
};