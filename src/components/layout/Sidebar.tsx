import { navigation } from "../../config/navigation";
import SidebarItem from "./SidebarItem";
import { useAuth } from "../../context/AuthContext";

function Sidebar() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <aside className="flex h-screen w-72 flex-col border-r border-slate-800 bg-[#0F0A24]">
      {/* Logo */}
      <div className="border-b border-slate-800 px-6 py-6">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-r from-violet-600 to-fuchsia-600 text-xl font-bold text-white">
            T
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">Talent Flow</h2>

            <p className="text-sm text-slate-400">AI Recruitment Platform</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
          General
        </p>

        <div className="space-y-2">
          {navigation[user.role].map((item) => (
            <SidebarItem key={item.path} {...item} />
          ))}
        </div>
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-800 px-6 py-4">
        <p className="text-xs text-slate-500">TalentFlow v1.0</p>
      </div>
    </aside>
  );
}

export default Sidebar;
