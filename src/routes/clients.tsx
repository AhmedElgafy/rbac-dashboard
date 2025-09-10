import React from "react";
import { useAppSelector } from "../store/hooks";
import Table from "../UIs/table";
import { Button } from "../UIs/button";
import { useNavigate } from "react-router";

function Clients() {
  const clients = useAppSelector((state) => state.clients.clients);
  const navigator = useNavigate();
  const header: string[] = ["Name", "Email", "Phone", "Company"];
  return (
    <section>
      <div className="mb-3 flex justify-between">
        <h1 className="text-3xl font-bold">Clients</h1>
        <Button onClick={() => navigator("create")}>Create Client</Button>
      </div>
      <Table header={header}>
        {clients.map((client) => {
          return (
            <React.Fragment key={client.id}>
              <h1>{client.name}</h1>
              <h1>{client.email}</h1>
              <h1>{client.phone}</h1>
              <h1>{client.company}</h1>
            </React.Fragment>
          );
        })}
      </Table>
    </section>
  );
}

export default Clients;
