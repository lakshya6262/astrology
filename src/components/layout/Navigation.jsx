import React from "react";
import { NavLink } from "react-router-dom";
import { links } from "../../data/site";

export default function Navigation() {
  return Object.entries(links).map(([to, title]) => (
    <NavLink key={to} to={to}>
      {title}
    </NavLink>
  ));
}
