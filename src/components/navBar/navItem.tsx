import { Link } from "react-router";
import cn from "../../lib/cn";
interface navItem {
  label: string;
  href: string;
  isActive: boolean;
}
function NavItem({ href, label, isActive }: navItem) {
  return (
    <Link
      to={href}
      className={cn(
        isActive && "bg-orange-500 text-white",
        !isActive && "hover:bg-orange-300 hover:border-[.5] border-amber-500",
        "w-full block p-3 rounded-lg "
      )}
    >
      {label}
    </Link>
  );
}

export default NavItem;
