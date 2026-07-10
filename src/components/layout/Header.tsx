import NotificationButton from "./NotificationButton";
import UserMenu from "./UserMenu";

function Header() {
  return (
    <header
      className="
        sticky
        top-0
        z-20
        flex
        h-16
        items-center
        justify-end
        border-b
        border-slate-200
        bg-slate-50
        px-8
      "
    >
      <div className="flex items-center gap-4">
        <NotificationButton />
        <UserMenu />
      </div>
    </header>
  );
}

export default Header;
