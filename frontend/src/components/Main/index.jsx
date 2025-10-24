import React from "react";
import LayoutRouter from "../../layouts/LayoutRouter";
import Dashboard from "../../pages/admin/Dashboard";
import UserHome from "../../pages/user/UserHome";
import { getUserLevel } from "../../utils/auth";

const Main = () => {
  const level = getUserLevel();

  return (
    <LayoutRouter>
      {level === "admin" || level === "staff" ? (
        <Dashboard />
      ) : (
        <UserHome />
      )}
    </LayoutRouter>
  );
};

export default Main;
