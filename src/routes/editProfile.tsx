import React from "react";
import { userDS, userInputs } from "../components/editProfile/data";
import Input from "../UIs/input";
import { Button } from "../UIs/button";
import { useFormik } from "formik";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import type { User } from "../types/user";
import { updateProfile } from "../store/authUserSlice";
import { updateUser } from "../store/userSlice";
import { useNavigate } from "react-router";

function EditProfile() {
  const dispatch = useAppDispatch();
  const navigator = useNavigate();
  const user = useAppSelector((state) => state.authUser.user);

  const formik = useFormik<User>({
    initialValues: user ? user : userDS,
    onSubmit: (values) => {
      dispatch(updateProfile(values));
      dispatch(updateUser(values));
      navigator("/dashboard");
    },
  });
  return (
    <section className="space-y-3">
      {userInputs.map((input, index) => {
        return (
          <React.Fragment key={index}>
            <Input
              label={input.label}
              onChange={(e) => {
                formik.setFieldValue(input.id, e);
              }}
              value={formik.values[input.id as keyof User]}
              error={formik.errors[input.id as keyof User]}
              type={input.type}
              id={input.id}
            />
          </React.Fragment>
        );
      })}
      <div className="flex justify-end gap-3">
        <Button onClick={() => navigator("/dashboard")} variant="secondary">
          Back
        </Button>
        <Button onClick={() => formik.submitForm()} className="">
          Save
        </Button>
      </div>
    </section>
  );
}

export default EditProfile;
