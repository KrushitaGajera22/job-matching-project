import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, User } from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { Role } from "../../types/auth";
import useClickOutside from "../../hooks/useClickOutside";
import { getRoleLabel } from "../../utils/roleLabel";
import { showSuccess } from "../../utils/notify";
import { useUserProfile } from "../../hooks/userUserProfile";

function UserMenu() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const { data: profile } = useUserProfile();

  const [open, setOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  useClickOutside(menuRef, () => setOpen(false));

  if (!user) return null;

  let profileRoute = "/";

  switch (user.role) {
    case Role.ADMIN:
      profileRoute = "/admin/profile";
      break;

    case Role.RECRUITER:
      profileRoute = "/recruiter/profile";
      break;

    case Role.CANDIDATE:
      profileRoute = "/candidate/profile";
      break;
  }

  const initials = `${profile?.firstName?.[0] ?? ""}${
    profile?.lastName?.[0] ?? ""
  }`.toUpperCase();

  const avatarText = initials || user.email.charAt(0).toUpperCase();

  const displayName =
    profile?.firstName || profile?.lastName
      ? `${profile.firstName ?? ""} ${profile.lastName ?? ""}`.trim()
      : user.email;

  function handleLogout() {
    logout();
    showSuccess("Logged out successfully.");
    navigate("/login", { replace: true });
  }

  return (
    <div ref={menuRef} className="relative">
      {/* Avatar */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-full
          bg-violet-600
          text-lg
          font-semibold
          text-white
          shadow-sm
          transition
          hover:bg-violet-700
        "
      >
        {avatarText}
      </button>

      {open && (
        <div
          className="
            absolute
            right-0
            top-14
            z-50
            w-72
            overflow-hidden
            rounded-2xl
            border
            border-slate-200
            bg-white
            shadow-2xl
          "
        >
          {/* User Info */}
          <div className="flex items-center gap-4 border-b border-slate-100 p-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-violet-600 text-lg font-semibold text-white">
              {avatarText}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-slate-900">
                {displayName}
              </p>

              <p className="truncate text-sm text-slate-500">{user.email}</p>

              <p className="mt-1 text-sm text-slate-500">
                {getRoleLabel(user.role)}
              </p>
            </div>
          </div>

          {/* Menu */}
          <div className="py-2">
            <Link
              to={profileRoute}
              onClick={() => setOpen(false)}
              className="
                mx-2
                flex
                items-center
                gap-3
                rounded-lg
                px-4
                py-3
                transition
                hover:bg-slate-100
              "
            >
              <User size={18} />
              My Profile
            </Link>

            <div className="my-2 border-t border-slate-100" />

            <button
              onClick={handleLogout}
              className="
                mx-2
                flex
                w-[calc(100%-1rem)]
                items-center
                gap-3
                rounded-lg
                px-4
                py-3
                text-red-600
                transition
                hover:bg-red-50
              "
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserMenu;
