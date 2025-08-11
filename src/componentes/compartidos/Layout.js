import React from "react";
import { Outlet } from "react-router";
import Aside from "./Aside";
import Encabezado from "./Encabezado";
import Pie from "./Pie";

function Layout({ privado }) {

  return (
    <div className="min-h-screen flex flex-col">
      <Encabezado></Encabezado>
      <main className="flex-1 flex">
        <Aside />
        <section className="flex-1 overflow-y-auto p-4">
          <Outlet></Outlet>
        </section>
      </main>
      <Pie></Pie>
    </div>
  );
}

export default Layout;
