import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchUsers } from "../../store/userSlice";
import { login } from "../../store/authUserSlice";
import { fetchClients } from "../../store/clientSlice";

function Header() {
  const users = useAppSelector((state) => state.user.users);
  const user = useAppSelector((state) => state.authUser.user);
  const dispatch = useAppDispatch();
  const userId = localStorage.getItem("token");
  useEffect(() => {
    console.log("header Updated");
    dispatch(fetchUsers());
    dispatch(fetchClients());
  }, [dispatch]);

  useEffect(() => {
    if (users.length && userId) {
      const authUser = users.find((ele) => ele.id === Number(userId));
      if (authUser) {
        dispatch(login(authUser));
      }
    }
  }, [users, userId, dispatch]);
  return (
    <section className=" h-full flex px-4 rounded-lg">
      <div className="ml-auto w-fit flex items-center gap-4">
        <div className="w-[3rem]">
          <img
            className=" object-contain rounded-full"
            src={user?.photo}
            alt=""
          />
        </div>
        <div>
          <h1>{user?.name}</h1>
          <p>{user?.role}</p>
        </div>
      </div>
    </section>
  );
}

export default Header;
