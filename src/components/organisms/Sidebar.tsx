
import {
  Home,
  User,
  Users,
  Users2,
  BriefcaseBusiness,
  FileBarChart2,
  Settings,
} from "lucide-react";

const NavItem = ({
  icon: Icon,
  label,
  active = false,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active?: boolean;
}) => {
  return (
    <button
      className={[
        "flex items-center gap-3 w-full text-sm font-medium rounded-xl px-4 py-2 transition-colors",
        active
          ? "bg-white text-black shadow-sm"
          : "text-white/70 hover:bg-white/5 hover:text-white",
      ].join(" ")}
    >
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </button>
  );
};

export const Sidebar = () => {
  return (
    <aside className="bg-[#262626] text-white w-64 min-h-[640px] py-6 px-5 flex flex-col justify-between rounded-3xl">
      <div>
        <div className="flex items-center justify-between mb-10">
          <span className="text-2xl font-extrabold tracking-[0.3em]">
            CORE
          </span>
        </div>

        <nav className="space-y-2">
          <NavItem icon={Home} label="Home" />
          <NavItem icon={User} label="My Info" />
          <NavItem icon={Users} label="People" active />
          <NavItem icon={Users2} label="Team Management" />
          <NavItem icon={BriefcaseBusiness} label="Project Setup" />
          <NavItem icon={Users} label="Hiring" />
          <NavItem icon={FileBarChart2} label="Report" />
        </nav>
      </div>

      <button className="flex items-center gap-3 mt-8 text-sm text-white/80 border border-white/20 rounded-xl px-4 py-2 hover:bg-white/5 transition-colors">
        <Settings className="w-4 h-4" />
        <span>Settings</span>
      </button>
    </aside>
  );
};