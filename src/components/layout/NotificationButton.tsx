import { Bell } from "lucide-react";

function NotificationButton() {
  return (
    <button
      className="
        rounded-xl
        p-2.5
        text-slate-600
        transition
        hover:bg-slate-100
      "
    >
      <Bell size={22} />
    </button>
  );
}

export default NotificationButton;
