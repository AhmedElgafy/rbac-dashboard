import { logout } from "../../store/authUserSlice";
import { useAppDispatch } from "../../store/hooks";
import { Button } from "../../UIs/button";
import NavItem from "./navItem";
import { Routes } from "./routes";
import { useLocation, useNavigate } from "react-router";

function NavBar() {
  const location = useLocation();
  const navigator = useNavigate();
  const dispatch = useAppDispatch();
  return (
    <div className="p-3 h-full flex flex-col justify-between">
      <div className="">
        <div className="w-full mb-3">
          <img
            src="logo.svg"
            className="object-contain w-[30%] mx-auto "
            alt=""
          />
        </div>
        <div className=" space-y-5">
          {Routes.map(({ href, label }, index) => {
            return (
              <div key={index}>
                <NavItem
                  isActive={location.pathname.includes(href)}
                  href={href}
                  label={label}
                />
              </div>
            );
          })}
        </div>
      </div>

      <Button
        onClick={() => {
          dispatch(logout());
          navigator("login");
        }}
        className="w-full mt-auto block h-fit bg-orange-700"
      >
        Logout
      </Button>
    </div>
  );
}

export default NavBar;
