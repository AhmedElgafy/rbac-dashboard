import { type ReactNode } from "react";
import type { Role } from "../../types/user";
import { useAppSelector } from "../../store/hooks";
interface AuthorizationI {
  allowedFor: Role[];
  children: ReactNode;
}
function Authorization({ allowedFor, children }: AuthorizationI) {
  const user = useAppSelector((state) => state.authUser.user);
  if (user)
    if (!allowedFor.includes(user?.role))
      return (
        <div className="h-[50vh] flex items-center text-center text-5xl font-semibold text-red-700 w-fit mx-auto">
          Not Authorized
        </div>
      );
  return <div>{children}</div>;
}

export default Authorization;
