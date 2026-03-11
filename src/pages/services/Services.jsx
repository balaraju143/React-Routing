import React from "react";
import { Link, Outlet } from "react-router-dom";

const Services = () => {
  return (

    <div>

      <h1>Our Services</h1>

      <ul>

        <li>
          <Link to="web-development">Web Development</Link>
        </li>

        <li>
          <Link to="app-development">App Development</Link>
        </li>

        <li>
          <Link to="ui-design">UI / UX Design</Link>
        </li>

      </ul>

      <Outlet />

    </div>

  );
};

export default Services;