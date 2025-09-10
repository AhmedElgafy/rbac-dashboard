import React from "react";
import { Button } from "../UIs/button";
import { useNavigate } from "react-router";

function NotFound() {
  const navigator = useNavigate();
  return (
    <section className="h-screen flex items-center">
      <div className="max-w-[600px] text-center mx-auto space-y-5">
        <h1 className="text-5xl text-gray-400 uppercase">
          Sorry this page is not found 404
        </h1>
        <Button onClick={() => navigator("/dashboard")}>
          {" "}
          back to home page{" "}
        </Button>
      </div>
    </section>
  );
}

export default NotFound;
