import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <NavLink to="/">Dashboard</NavLink> |{" "}
      <NavLink to="/profile">Profile</NavLink> |{" "}
      <NavLink to="/settings">Settings</NavLink>
    </nav>
  );
}

export default Navbar;