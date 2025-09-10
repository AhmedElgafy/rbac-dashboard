import React, { useEffect } from "react";
import { loginDS, loginInputs, LoginSchema } from "../components/login/data";
import { Button } from "../UIs/button";
import Input from "../UIs/input";
import type { LoginPayload } from "../types/genrale";
import { useFormik } from "formik";
import { Navigate, useNavigate } from "react-router";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchUsers } from "../store/userSlice";
import { login } from "../store/authUserSlice";

function Login() {
  const navigator = useNavigate();
  const users = useAppSelector((state) => state.user.users);
  const dispatch = useAppDispatch();
  const formik = useFormik({
    initialValues: loginDS,
    validationSchema: LoginSchema,
    onSubmit: (values) => {
      const authUser = users.find(
        (ele) => ele.email == values.email && ele.password == values.password
      );
      if (authUser) {
        dispatch(login(authUser));
        navigator("/dashboard");
      } else {
        formik.setErrors({
          email: "this email is not found",
          password: "this password is not found",
        });
      }
    },
  });
  if (localStorage.getItem("token")) {
    return <Navigate to={"/dashboard"} />;
  }
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);
  return (
    <section className="h-screen max-w-[500px] mx-auto flex flex-col justify-center space-y-3">
      <h1 className="text-5xl text-center text-orange-500 font-semibold">
        Welcome back
      </h1>
      <p className="text-center text-sm text-gray-400">
        Sign in to continue to your dashboard
      </p>
      <section className="space-y-3">
        {loginInputs.map((input, index) => {
          return (
            <React.Fragment key={index}>
              <Input
                label={input.label}
                onChange={(e) => {
                  formik.setFieldValue(input.id, e);
                }}
                value={formik.values[input.id as keyof LoginPayload]}
                error={formik.errors[input.id as keyof LoginPayload]}
                type={input.type}
                id={input.id}
              />
            </React.Fragment>
          );
        })}

        <Button onClick={() => formik.submitForm()} className="w-full">
          Login
        </Button>
      </section>
    </section>
  );
}

export default Login;
