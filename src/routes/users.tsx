import React from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import Table from "../UIs/table";
import { deleteUser } from "../store/userSlice";
import cn from "../lib/cn";

function Users() {
  const users = useAppSelector((state) => state.user.users);
  const authUser = useAppSelector((state) => state.authUser.user);
  const dispatch = useAppDispatch();
  const header: string[] = ["Name", "Email", "Phone", "Role", "Actions"];
  const canDelete = (id: number) =>
    authUser?.role == "HR" && authUser?.id != id;
  return (
    <section>
      <h1 className="text-3xl font-bold mb-5">Users</h1>
      <Table header={header}>
        {users.map((user) => {
          return (
            <React.Fragment key={user.id}>
              <h1>{user.name}</h1>
              <h1>{user.email}</h1>
              <h1>{user.phone}</h1>
              <h1>{user.role}</h1>
              <h1
                onClick={() => {
                  if (authUser && canDelete(user.id))
                    dispatch(deleteUser({ id: user.id, role: authUser.role }));
                }}
                className={cn(
                  "font-bold text-gray-400",
                  canDelete(user.id) &&
                    "text-red-600 hover:text-red-400 cursor-pointer"
                )}
              >
                Delete
              </h1>
            </React.Fragment>
          );
        })}
      </Table>
    </section>
  );
}

export default Users;
