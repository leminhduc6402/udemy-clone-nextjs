import "@/app/globals.css";
import Sidebar, { MenuItem } from "@/components/layout/Sidebar";
import { menuItems } from "@/constants";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="wrapper block h-screen w-full pb-20 lg:grid lg:grid-cols-[270px_1fr] lg:pb-0">
      <Sidebar />
      <ul className="fixed bottom-0 left-0 z-10 flex w-full justify-center gap-5 border-t p-3 lg:hidden">
        {" "}
        {menuItems.map((item, index) => (
          <MenuItem key={index} {...item} onlyIcon />
        ))}
      </ul>
      <main className="min-w-0 p-5">{children}</main>
    </div>
  );
}
