import { Outlet } from "react-router-dom";

const NonAuth = () => {
  return (
    <div>
      <h1>Non authenticated users</h1>
      <Outlet />
    </div>
  );
};

export default NonAuth;
