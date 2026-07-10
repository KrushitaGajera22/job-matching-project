import { NavLink } from "react-router-dom";

type Props = {
  label: string;
  path: string;
  icon: React.ElementType;
};

function SidebarItem({ label, path, icon: Icon }: Props) {
  return (
    <NavLink
      to={path}
      end
      className={({ isActive }) =>
        `
        flex items-center gap-3
        rounded-xl
        px-4
        py-3
        transition-all
        duration-200

        ${
          isActive
            ? "bg-linear-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg"
            : "text-slate-300 hover:bg-slate-800 hover:text-white"
        }
      `
      }
    >
      <Icon size={20} />

      <span className="font-medium">{label}</span>
    </NavLink>
  );
}

export default SidebarItem;
