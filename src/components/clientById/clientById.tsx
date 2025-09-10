import { useFormik } from "formik";
import React from "react";
import type { Client } from "../../types/client";
import { clientDS, clientInputs, ClientSchema } from "./data";
import Input from "../../UIs/input";
import { Button } from "../../UIs/button";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addClient } from "../../store/clientSlice";
import { useNavigate } from "react-router";

function ClientById() {
  const user = useAppSelector((state) => state.authUser.user);
  const dispatch = useAppDispatch();
  const navigator = useNavigate();
  const formik = useFormik<Client>({
    initialValues: {
      ...clientDS,
      dateAdded: new Date().toISOString().split("T")[0],
    },
    validationSchema: ClientSchema,
    onSubmit: (valus) => {
      dispatch(addClient(valus));
      navigator("/clients");
    },
  });
  return (
    <section className="space-y-3">
      {clientInputs.map((input, index) => {
        return (
          <React.Fragment key={index}>
            <Input
              label={input.label}
              onChange={(e) => {
                formik.setFieldValue(input.id, e);
              }}
              value={formik.values[input.id as keyof Client]}
              error={formik.errors[input.id as keyof Client]}
              type={input.type}
              id={input.id}
            />
          </React.Fragment>
        );
      })}
      <div className="flex justify-end gap-3">
        <Button onClick={() => navigator("/clients")} variant="secondary">
          Back
        </Button>
        <Button onClick={() => formik.submitForm()} className="">
          Save
        </Button>
      </div>
    </section>
  );
}

export default ClientById;
